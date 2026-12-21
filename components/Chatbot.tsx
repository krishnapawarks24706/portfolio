import React, { useState, useRef, useEffect } from "react";
import { sendMessageToGemini } from "../services/geminiService";
import { speak } from "../services/voiceService";
import type { Message } from "../types";

interface ChatbotProps {
  isOpen?: boolean;
  onClose?: () => void;
  isMobile?: boolean;
}

interface QuickAction {
  id: string;
  text: string;
  question: string;
  icon: string;
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    id: "skills",
    text: "Skills & Tech Stack",
    question: "What are Krishna's technical skills?",
    icon: "⚡"
  },
  {
    id: "projects",
    text: "Recent Projects",
    question: "Tell me about Krishna's projects.",
    icon: "🚀"
  },
  {
    id: "certifications",
    text: "Certifications",
    question: "What certifications and job simulations has Krishna completed?",
    icon: "📜"
  },
  {
    id: "contact",
    text: "Contact Info",
    question: "How can I get in touch with Krishna?",
    icon: "📧"
  }
];

const Chatbot: React.FC<ChatbotProps> = ({
  isOpen: externalIsOpen,
  onClose,
  isMobile = false,
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = isMobile ? externalIsOpen || false : internalIsOpen;
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "👋 Hi! I'm Krishna's AI assistant. I can help you learn about his skills, projects, and certifications. What would you like to know?",
    },
  ]);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    // Speak initial message if not muted
    if (!isMuted && messages.length === 1) {
      speak(messages[0].text);
    }
  }, [isMuted]);

  const handleSendMessage = async (messageText?: string) => {
    const textToSend = messageText || input.trim();
    if (textToSend === "" || isLoading) return;

    const userMessage: Message = { sender: "user", text: textToSend };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);
    setShowQuickActions(false);

    // Add typing delay for better UX
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsTyping(false);

    try {
      const botResponseText = await sendMessageToGemini(newMessages);
      if (!isMuted) {
        speak(botResponseText);
      }
      const botMessage: Message = { sender: "bot", text: botResponseText };
      setMessages((prev: Message[]) => [...prev, botMessage]);
    } catch (error) {
      const errorMessageText = "Sorry, something went wrong. Please try again.";
      if (!isMuted) {
        speak(errorMessageText);
      }
      const errorMessage: Message = { sender: "bot", text: errorMessageText };
      setMessages((prev: Message[]) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (action: QuickAction) => {
    handleSendMessage(action.question);
  };

  const clearChat = () => {
    setMessages([
      {
        sender: "bot",
        text: "👋 Hi! I'm Krishna's AI assistant. I can help you learn about his skills, projects, and certifications. What would you like to know?",
      },
    ]);
    setShowQuickActions(true);
    setInput("");
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const toggleMute = () => {
    setIsMuted((prev: boolean) => {
      const newState = !prev;
      if (newState) {
        window.speechSynthesis.cancel();
      } else if (messages.length > 0) {
        // If unmuting, speak the last message
        const lastMessage = messages[messages.length - 1];
        if (lastMessage.sender === "bot") {
          speak(lastMessage.text);
        }
      }
      return newState;
    });
  };

  return (
    <>
      {!isMobile && (
        <button
          onClick={() => setInternalIsOpen(!internalIsOpen)}
          className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 focus:outline-none z-40 relative overflow-hidden"
          aria-label="Toggle chatbot"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            )}
          </div>
          {!isOpen && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          )}
        </button>
      )}

      {isOpen && (
        <div
          className={`fixed ${
            isMobile
              ? "mobile-chatbot-modal inset-4 top-20"
              : "bottom-24 right-6 w-full max-w-sm"
          } h-[70vh] max-h-[600px] bg-[rgb(var(--bg-secondary))] backdrop-blur-xl border border-[rgb(var(--border-primary))]/20 rounded-2xl shadow-2xl flex flex-col z-50 transition-all duration-300 origin-bottom-right transform scale-100 animate-in slide-in-from-bottom-4`}
        >
          {/* Header */}
          <div className="p-4 border-b border-[rgb(var(--border-primary))]/10 flex justify-between items-center bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">R</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[rgb(var(--text-primary))]">
                  Portfolio Assistant
                </h3>
                <p className="text-xs text-[rgb(var(--text-muted))]">
                  Ask me about Krishna
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={clearChat}
                className="p-2 rounded-full text-[rgb(var(--text-muted))] hover:bg-[rgb(var(--bg-subtle))] dark:hover:bg-[rgb(var(--bg-muted))] transition-colors"
                aria-label="Clear chat"
                title="Clear chat"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </button>
              <button
                onClick={toggleMute}
                className="p-2 rounded-full text-[rgb(var(--text-muted))] hover:bg-[rgb(var(--bg-subtle))] dark:hover:bg-[rgb(var(--bg-muted))] transition-colors"
                aria-label={isMuted ? "Unmute" : "Mute"}
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                    <path d="M16.5 10a5.98 5.98 0 00-1.757-4.243 1 1 0 00-1.414 1.414A3.98 3.98 0 0115 10c0 1.105-.448 2.105-1.172 2.828a1 1 0 001.414 1.414A5.98 5.98 0 0016.5 10z" />
                  </svg>
                )}
              </button>
              {isMobile && onClose && (
                <button
                  onClick={onClose}
                  className="p-2 rounded-full text-[rgb(var(--text-muted))] hover:bg-[rgb(var(--bg-subtle))] dark:hover:bg-[rgb(var(--bg-muted))] transition-colors"
                  aria-label="Close chatbot"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>
          </div>
          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg: Message, index: number) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                } animate-in slide-in-from-bottom-2 duration-300`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`rounded-2xl px-4 py-3 max-w-xs lg:max-w-md shadow-sm ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white ml-4"
                      : "bg-[rgb(var(--bg-subtle))] dark:bg-[rgb(var(--bg-muted))] text-[rgb(var(--text-primary))] mr-4 border border-[rgb(var(--border-primary))]/10"
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {msg.text}
                  </p>
                </div>
              </div>
            ))}

            {/* Quick Actions */}
            {showQuickActions && messages.length === 1 && (
              <div className="space-y-3 animate-in slide-in-from-bottom-4 duration-500">
                <p className="text-xs text-[rgb(var(--text-muted))] text-center">
                  Quick questions to get started:
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {QUICK_ACTIONS.map((action) => (
                    <button
                      key={action.id}
                      onClick={() => handleQuickAction(action)}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[rgb(var(--bg-subtle))]/50 hover:bg-[rgb(var(--bg-subtle))] dark:bg-[rgb(var(--bg-muted))]/50 dark:hover:bg-[rgb(var(--bg-muted))] border border-[rgb(var(--border-primary))]/10 hover:border-[rgb(var(--border-primary))]/20 transition-all duration-200 text-left group"
                    >
                      <span className="text-lg group-hover:scale-110 transition-transform duration-200">
                        {action.icon}
                      </span>
                      <span className="text-sm text-[rgb(var(--text-primary))] font-medium">
                        {action.text}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {/* Loading Indicator */}
            {(isLoading || isTyping) && (
              <div className="flex justify-start animate-in slide-in-from-bottom-2 duration-300">
                <div className="rounded-2xl px-4 py-3 max-w-xs lg:max-w-md bg-[rgb(var(--bg-subtle))] dark:bg-[rgb(var(--bg-muted))] text-[rgb(var(--text-primary))] mr-4 border border-[rgb(var(--border-primary))]/10">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-bounce"></div>
                    </div>
                    <span className="text-xs text-[rgb(var(--text-muted))]">
                      {isTyping ? "Typing..." : "Thinking..."}
                    </span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          {/* Input Area */}
          <div className="p-4 border-t border-[rgb(var(--border-primary))]/10 bg-[rgb(var(--bg-secondary))]/50 rounded-b-2xl">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setInput(e.target.value)
                }
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about Krishna..."
                className="flex-1 px-4 py-3 rounded-xl bg-[rgb(var(--bg-muted))] dark:bg-[rgb(var(--bg-primary))] border border-[rgb(var(--border-primary))]/10 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/30 transition-all duration-200 text-sm placeholder:text-[rgb(var(--text-muted))]"
                disabled={isLoading}
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={isLoading || input.trim() === ""}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-3 rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center min-w-[48px] group"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
