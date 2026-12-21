import { PROFILE } from '../data/profile';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { voiceService } from '../services/voiceService';
import { NAV_LINKS } from '../constants';
import ScrollProgressBar from './ScrollProgressBar';
import Chatbot from './Chatbot';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  // Scroll spy for active nav link
  const sectionIds = NAV_LINKS.map(link => link.href.substring(1));
  const activeSection = useScrollSpy(sectionIds);
  
  // Scroll handler for header background
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Voice command handler
  const handleVoiceCommand = () => {
    if (!voiceService.isSupported || isListening) return;

    setIsListening(true);
    voiceService.start(
      (transcript) => {
        const command = NAV_LINKS.find(link => transcript.includes(link.name.toLowerCase()));
        if (command) {
          window.location.href = command.href;
          setIsOpen(false);
        }
      },
      () => setIsListening(false), // onEnd
      () => {} // onError
    );
  };

  return (
    <>
      <header className={`sticky top-0 z-30 transition-all duration-300 ${isScrolled ? 'bg-[rgb(var(--bg-secondary)_/_0.8)] dark:bg-[rgb(var(--bg-primary)_/_0.8)] backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
        <ScrollProgressBar />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.a 
              href="#home" 
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent animate-gradient-x"
              whileHover={{ 
                scale: 1.05,
                filter: "drop-shadow(0 0 8px rgba(99, 102, 241, 0.5))"
              }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              {PROFILE.firstName}
            </motion.a>
            <nav className="hidden md:flex items-center space-x-1">
              {NAV_LINKS.map((link) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  className="relative text-[rgb(var(--text-secondary))] px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 group overflow-hidden"
                  whileHover={{ 
                    scale: 1.05,
                    color: "rgb(var(--text-primary))"
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <span className="relative z-10">{link.name}</span>
                  
                  {/* Hover underline animation - center to sides */}
                  <motion.div 
                    className="absolute bottom-1 left-1/2 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-400 dark:to-pink-400"
                    initial={{ width: 0, x: "-50%" }}
                    whileHover={{ width: "calc(100% - 0.5rem)" }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                  
                  {/* Active link gradient underline */}
                  {activeSection === link.href.substring(1) && (
                    <motion.div 
                      className="absolute bottom-1 left-2 right-2 h-0.5 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 animate-gradient-x" 
                      layoutId="activeUnderline"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                  
                  {/* Hover background glow */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-600/10 dark:from-blue-400/10 dark:to-pink-400/10 rounded-md opacity-0"
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.a>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <AnimatePresence mode="wait" initial={false}>
                <motion.button
                    onClick={toggleTheme}
                    className="p-2 rounded-lg text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] transition-colors duration-300"
                    aria-label="Toggle theme"
                    key={theme}
                    initial={{ opacity: 0, rotate: -180, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 180, scale: 0.5 }}
                    transition={{ 
                      duration: 0.6, 
                      type: "spring", 
                      stiffness: 300, 
                      damping: 20
                    }}
                    whileHover={{ 
                      scale: 1.1,
                      y: -2
                    }}
                    whileTap={{ 
                      scale: 0.9,
                      rotate: theme === 'light' ? -90 : 90
                    }}
                >
                    {theme === 'light' ? 
                        <motion.svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          className="h-6 w-6" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                          animate={{ 
                            rotate: [0, -10, 10, 0],
                            scale: [1, 1.05, 1]
                          }}
                          whileHover={{ 
                            rotate: -20,
                            scale: 1.15,
                            filter: "drop-shadow(0 0 8px rgba(251, 191, 36, 0.6))",
                            color: "#fbbf24"
                          }}
                          transition={{ 
                            rotate: { duration: 4, repeat: Infinity },
                            scale: { duration: 2, repeat: Infinity },
                            hover: { duration: 0.3 }
                          }}
                        >
                          <motion.path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                            animate={{
                              pathLength: [1, 0.9, 1],
                              opacity: [1, 0.8, 1]
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                        </motion.svg>
                        : <motion.svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          className="h-6 w-6" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                          animate={{ 
                            rotate: [0, 360],
                            scale: [1, 1.08, 1]
                          }}
                          whileHover={{ 
                            rotate: 720,
                            scale: 1.2,
                            filter: "drop-shadow(0 0 8px rgba(96, 165, 250, 0.6))",
                            color: "#60a5fa"
                          }}
                          transition={{ 
                            rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                            scale: { duration: 2.5, repeat: Infinity },
                            hover: { duration: 0.4 }
                          }}
                        >
                          {/* Center circle */}
                          <motion.circle
                            cx="12"
                            cy="12"
                            r="4"
                            animate={{
                              scale: [1, 1.1, 1],
                              opacity: [1, 0.9, 1]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                          {/* Animated rays */}
                          {[
                            { x1: 12, y1: 3, x2: 12, y2: 1 },
                            { x1: 12, y1: 21, x2: 12, y2: 23 },
                            { x1: 4.22, y1: 4.22, x2: 3.11, y2: 3.11 },
                            { x1: 18.36, y1: 18.36, x2: 19.47, y2: 19.47 },
                            { x1: 1, y1: 12, x2: 3, y2: 12 },
                            { x1: 21, y1: 12, x2: 23, y2: 12 },
                            { x1: 4.22, y1: 19.78, x2: 3.11, y2: 20.89 },
                            { x1: 18.36, y1: 5.64, x2: 19.47, y2: 4.53 }
                          ].map((ray, index) => (
                            <motion.line
                              key={index}
                              x1={ray.x1}
                              y1={ray.y1}
                              x2={ray.x2}
                              y2={ray.y2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              animate={{
                                opacity: [0.6, 1, 0.6],
                                scale: [1, 1.15, 1]
                              }}
                              transition={{
                                duration: 1.2 + index * 0.1,
                                repeat: Infinity,
                                delay: index * 0.1,
                                ease: "easeInOut"
                              }}
                              style={{ transformOrigin: '12px 12px' }}
                            />
                          ))}
                        </motion.svg>}
                </motion.button>
              </AnimatePresence>
              {voiceService.isSupported && (
                <motion.button 
                  onClick={handleVoiceCommand} 
                  className={`p-2 rounded-lg transition-colors duration-300 ${
                    isListening 
                      ? 'text-green-500' 
                      : 'text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))]'
                  }`} 
                  aria-label="Use voice command"
                  whileHover={{ 
                    scale: 1.1,
                    y: -2
                  }}
                  whileTap={{ scale: 0.9 }}
                  animate={isListening ? { 
                    scale: [1, 1.05, 1],
                    rotate: [0, 2, -2, 0]
                  } : { scale: 1, rotate: 0 }}
                  transition={{ 
                    scale: isListening ? { repeat: Infinity, duration: 1.2 } : { duration: 0.3 },
                    rotate: isListening ? { repeat: Infinity, duration: 2 } : { duration: 0.3 }
                  }}
                >
                  <motion.svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-6 w-6" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    animate={isListening ? { 
                      y: [0, -3, 0],
                      scale: [1, 1.1, 1],
                      rotate: [0, 3, -3, 0]
                    } : { y: 0, scale: 1, rotate: 0 }}
                    whileHover={{
                      scale: 1.15,
                      y: -2,
                      filter: "drop-shadow(0 0 8px rgba(34, 197, 94, 0.6))",
                      color: isListening ? "#10b981" : "#22c55e"
                    }}
                    transition={{ 
                      y: isListening ? { repeat: Infinity, duration: 1 } : { duration: 0.2 },
                      scale: isListening ? { repeat: Infinity, duration: 1 } : { duration: 0.2 },
                      rotate: isListening ? { repeat: Infinity, duration: 2 } : { duration: 0.2 },
                      hover: { duration: 0.3 }
                    }}
                  >
                    {/* Microphone body with breathing effect */}
                    <motion.path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"
                      animate={isListening ? {
                        strokeWidth: [2, 2.5, 2],
                        opacity: [1, 0.8, 1]
                      } : {}}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    
                    {/* Microphone stand */}
                    <motion.path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M19 10v2a7 7 0 0 1-14 0v-2"
                      animate={isListening ? {
                        pathLength: [1, 0.8, 1],
                        opacity: [1, 0.7, 1]
                      } : {}}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    
                    <motion.line 
                      x1="12" 
                      y1="19" 
                      x2="12" 
                      y2="23" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2}
                      animate={isListening ? {
                        strokeWidth: [2, 2.8, 2],
                        opacity: [1, 0.8, 1]
                      } : {}}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    
                    <motion.line 
                      x1="8" 
                      y1="23" 
                      x2="16" 
                      y2="23" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2}
                      animate={isListening ? {
                        scaleX: [1, 1.15, 1],
                        opacity: [1, 0.9, 1]
                      } : {}}
                      transition={{
                        duration: 1.6,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      style={{ transformOrigin: '12px 23px' }}
                    />
                  </motion.svg>
                </motion.button>
              )}
              <div className="md:hidden">
                <motion.button 
                  onClick={() => setIsOpen(!isOpen)} 
                  className="p-2 rounded-md text-[rgb(var(--text-secondary))] hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-600/10 transition-all duration-300" 
                  aria-label="Open menu"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div 
                    animate={isOpen ? "open" : "closed"} 
                    className="w-6 h-6 flex flex-col justify-around"
                    variants={{
                      open: { rotate: 180 },
                      closed: { rotate: 0 }
                    }}
                    transition={{ duration: 0.3 }}
                  >
                      <motion.span 
                        className="block h-0.5 w-full bg-current origin-center" 
                        variants={{ 
                          closed: { rotate: 0, y: 0, scaleX: 1 }, 
                          open: { rotate: 45, y: 5, scaleX: 1.1 } 
                        }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      />
                      <motion.span 
                        className="block h-0.5 w-full bg-current" 
                        variants={{ 
                          closed: { opacity: 1, x: 0 }, 
                          open: { opacity: 0, x: -10 } 
                        }}
                        transition={{ duration: 0.2 }}
                      />
                      <motion.span 
                        className="block h-0.5 w-full bg-current origin-center" 
                        variants={{ 
                          closed: { rotate: 0, y: 0, scaleX: 1 }, 
                          open: { rotate: -45, y: -5, scaleX: 1.1 } 
                        }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      />
                  </motion.div>
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Enhanced backdrop with gradient and blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-gradient-to-br from-black/60 via-purple-900/20 to-blue-900/20 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsOpen(false)}
              transition={{ duration: 0.3 }}
            />
            
            {/* Enhanced mobile menu with glassmorphism */}
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ 
                type: 'spring', 
                stiffness: 300, 
                damping: 30,
                opacity: { duration: 0.2 }
              }}
              className="mobile-menu fixed top-0 right-0 h-full w-80 bg-gradient-to-br from-white/95 to-gray-50/95 dark:from-gray-900/95 dark:to-gray-800/95 backdrop-blur-xl z-50 md:hidden shadow-2xl border-l border-white/20 dark:border-gray-700/50"
            >
              {/* Decorative gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 pointer-events-none" />
              
              <div className="relative p-6 pt-20">
                <motion.ul
                    variants={{
                        open: { 
                          transition: { 
                            staggerChildren: 0.1, 
                            delayChildren: 0.2,
                            ease: "easeOut"
                          } 
                        },
                        closed: { 
                          transition: { 
                            staggerChildren: 0.05, 
                            staggerDirection: -1 
                          } 
                        }
                    }}
                    initial="closed"
                    animate="open"
                    className="space-y-2"
                >
                    {NAV_LINKS.map((link, index) => (
                    <motion.li 
                      key={link.name} 
                      variants={{ 
                        open: { 
                          y: 0, 
                          opacity: 1,
                          x: 0,
                          scale: 1
                        }, 
                        closed: { 
                          y: 30, 
                          opacity: 0,
                          x: 20,
                          scale: 0.9
                        } 
                      }}
                      transition={{ 
                        type: "spring", 
                        stiffness: 400, 
                        damping: 25,
                        delay: index * 0.1
                      }}
                    >
                        <motion.a 
                          href={link.href} 
                          onClick={() => setIsOpen(false)} 
                          className="group relative block py-3 px-4 text-lg font-semibold text-[rgb(var(--text-primary))] rounded-xl transition-all duration-300 overflow-hidden"
                          whileHover={{ 
                            scale: 1.02,
                            x: 8
                          }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {/* Hover background gradient */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-xl opacity-0"
                            whileHover={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                          />
                          
                          {/* Animated underline */}
                          <motion.div
                            className="absolute bottom-2 left-4 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-400 dark:to-pink-400"
                            initial={{ width: 0 }}
                            whileHover={{ width: "calc(100% - 2rem)" }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                          />
                          
                          <span className="relative z-10 flex items-center gap-3">
                            <motion.span
                              className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-0"
                              whileHover={{ opacity: 1, scale: 1.2 }}
                              transition={{ duration: 0.2 }}
                            />
                            {link.name}
                          </span>
                        </motion.a>
                    </motion.li>
                    ))}
                    
                    {/* Enhanced Mobile Chatbot Button */}
                    <motion.li 
                      variants={{ 
                        open: { 
                          y: 0, 
                          opacity: 1,
                          x: 0,
                          scale: 1
                        }, 
                        closed: { 
                          y: 30, 
                          opacity: 0,
                          x: 20,
                          scale: 0.9
                        } 
                      }}
                      transition={{ 
                        type: "spring", 
                        stiffness: 400, 
                        damping: 25,
                        delay: NAV_LINKS.length * 0.1
                      }}
                    >
                        <motion.button 
                            onClick={() => {
                                setIsChatbotOpen(!isChatbotOpen);
                                setIsOpen(false);
                            }} 
                            className="group relative flex items-center gap-3 py-3 px-4 text-lg font-semibold text-[rgb(var(--text-primary))] transition-all duration-300 w-full text-left rounded-xl overflow-hidden"
                            whileHover={{ 
                              scale: 1.02,
                              x: 8
                            }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {/* Hover background gradient */}
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-blue-500/10 to-purple-500/10 rounded-xl opacity-0"
                              whileHover={{ opacity: 1 }}
                              transition={{ duration: 0.3 }}
                            />
                            
                            {/* Animated underline */}
                            <motion.div
                              className="absolute bottom-2 left-4 h-0.5 bg-gradient-to-r from-green-500 to-blue-600 dark:from-green-400 dark:to-blue-400"
                              initial={{ width: 0 }}
                              whileHover={{ width: "calc(100% - 2rem)" }}
                              transition={{ duration: 0.3, ease: "easeOut" }}
                            />
                            
                            <motion.svg 
                              xmlns="http://www.w3.org/2000/svg" 
                              className="h-5 w-5 text-blue-500 dark:text-blue-400" 
                              fill="none" 
                              viewBox="0 0 24 24" 
                              stroke="currentColor"
                              whileHover={{ 
                                scale: 1.2,
                                rotate: 5
                              }}
                              transition={{ duration: 0.2 }}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </motion.svg>
                            <span className="relative z-10">AI Assistant</span>
                        </motion.button>
                    </motion.li>
                </motion.ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      
      {/* Mobile Chatbot Modal */}
      <div className="md:hidden">
        <Chatbot isOpen={isChatbotOpen} onClose={() => setIsChatbotOpen(false)} isMobile={true} />
      </div>
    </>
  );
};

export default Header;