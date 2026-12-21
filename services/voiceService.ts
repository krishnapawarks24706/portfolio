// A simple wrapper around the Web Speech API for voice commands and speech synthesis.

// FIX: Add type definitions for the Web Speech API to resolve TypeScript errors.
// The Web Speech API is not yet a web standard, so its types are not included in TypeScript's default library.
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  grammars: any;
  interimResults: boolean;
  lang: string;
  maxAlternatives: number;
  onaudiostart: (() => void) | null;
  onaudioend: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onnomatch: ((event: SpeechRecognitionEvent) => void) | null;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onsoundstart: (() => void) | null;
  onsoundend: (() => void) | null;
  onspeechstart: (() => void) | null;
  onspeechend: (() => void) | null;
  onstart: (() => void) | null;
  abort(): void;
  start(): void;
  stop(): void;
}

interface SpeechRecognitionEvent extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  readonly confidence: number;
  readonly transcript: string;
}

interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string;
  readonly message: string;
}

declare global {
  interface Window {
    SpeechRecognition: { new (): SpeechRecognition };
    webkitSpeechRecognition: { new (): SpeechRecognition };
  }
}


const getSpeechRecognition = () => {
  if (typeof window !== 'undefined') {
    return window.SpeechRecognition || window.webkitSpeechRecognition;
  }
  return null;
};

const SpeechRecognition = getSpeechRecognition();
const recognition: SpeechRecognition | null = SpeechRecognition ? new SpeechRecognition() : null;

if (recognition) {
  recognition.continuous = false; // Listen for a single utterance
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
}

export const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        // Cancel any previous speech
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        // Optional: configure voice, pitch, rate
        // const voices = window.speechSynthesis.getVoices();
        // utterance.voice = voices[0]; // Example: Set a specific voice
        utterance.pitch = 1;
        utterance.rate = 1;
        window.speechSynthesis.speak(utterance);
    }
};


export const voiceService = {
  isSupported: !!recognition,
  
  start: (
    onResult: (transcript: string) => void, 
    onEnd: () => void,
    onError: (event: SpeechRecognitionErrorEvent) => void
  ) => {
    if (!recognition) {
      return;
    }
    
    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript.toLowerCase().trim();
      onResult(transcript);
    };
    
    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      onError(event);
    };

    recognition.onend = () => {
      onEnd();
    };
    
    recognition.start();
  },
  
  stop: () => {
    if (recognition) {
      recognition.stop();
    }
  },
};