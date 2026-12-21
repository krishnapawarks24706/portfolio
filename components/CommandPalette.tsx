

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCommandPalette } from '../hooks/useCommandPalette';
import { useTheme } from '../hooks/useTheme';
import { NAV_LINKS, SOCIAL_LINKS } from '../constants';
import { PROFILE, isPlaceholder } from '../data/profile';

interface Command {
  name: string;
  action: () => void;
  icon: React.ReactNode;
  category: 'Navigation' | 'Actions' | 'Social';
}

const CommandPalette: React.FC = () => {
  const { isOpen, closePalette } = useCommandPalette();
  const { toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: Command[] = useMemo(() => [
    ...NAV_LINKS.map(link => ({
      name: `Go to ${link.name}`,
      action: () => {
        document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
        closePalette();
      },
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>,
      category: 'Navigation' as const,
    })),
    {
      name: 'Toggle Theme',
      action: () => {
        toggleTheme();
        closePalette();
      },
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
      category: 'Actions' as const,
    },
    {
      name: 'View Resume',
      action: () => {
        window.open(PROFILE.resumeUrl, '_blank');
        closePalette();
      },
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.022 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" /></svg>,
      category: 'Actions' as const,
    },
    ...SOCIAL_LINKS.filter(link => !isPlaceholder(link.href)).map(link => ({
      name: `Open ${link.name}`,
      action: () => {
        window.open(link.href, '_blank');
        closePalette();
      },
      icon: React.cloneElement(link.icon, { className: 'w-5 h-5' }),
      category: 'Social' as const,
    }))
  ], [closePalette, toggleTheme]);

  const filteredCommands = query === ''
    ? commands
    : commands.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    } else {
      setQuery('');
    }
    setActiveIndex(0);
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        closePalette();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter' && filteredCommands[activeIndex]) {
        e.preventDefault();
        filteredCommands[activeIndex].action();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closePalette, filteredCommands, activeIndex]);
  
  const groupedCommands = filteredCommands.reduce((acc, command) => {
    (acc[command.category] = acc[command.category] || []).push(command);
    return acc;
  }, {} as Record<Command['category'], Command[]>);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={closePalette} />
          <motion.div
            role="dialog"
            aria-modal="true"
            className="relative z-10 w-full max-w-lg bg-[rgb(var(--bg-secondary)_/_0.8)] backdrop-blur-xl rounded-xl shadow-2xl"
            initial={{ scale: 0.95, y: -20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: -20, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="p-2 border-b border-[rgb(var(--border-primary))]">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[rgb(var(--text-muted))]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={e => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  placeholder="Type a command or search..."
                  className="w-full bg-transparent pl-10 pr-4 py-2 text-[rgb(var(--text-primary))] placeholder-[rgb(var(--text-muted))] focus:outline-none"
                />
              </div>
            </div>
            <div className="p-2 max-h-[40vh] overflow-y-auto">
              {filteredCommands.length > 0 ? (
                Object.entries(groupedCommands).map(([category, commands]) => (
                    <div key={category}>
                        <h3 className="px-2 pt-2 pb-1 text-xs font-semibold text-[rgb(var(--text-muted))]">{category}</h3>
                        <ul>
                            {commands.map((command, index) => {
                                // Find global index for active state
                                const globalIndex = filteredCommands.findIndex(c => c.name === command.name);
                                return (
                                <li key={command.name}>
                                    <button
                                    onClick={command.action}
                                    className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                                        activeIndex === globalIndex ? 'bg-[rgb(var(--bg-accent))] text-[rgb(var(--text-on-accent))]' : 'hover:bg-[rgb(var(--bg-muted))]'
                                    }`}
                                    >
                                    <span className={activeIndex === globalIndex ? 'text-[rgb(var(--text-on-accent))]' : 'text-[rgb(var(--text-muted))]'}>
                                        {command.icon}
                                    </span>
                                    <span>{command.name}</span>
                                    </button>
                                </li>
                                )
                            })}
                        </ul>
                    </div>
                ))
              ) : (
                <p className="p-4 text-center text-[rgb(var(--text-muted))]">No results found.</p>
              )}
            </div>
            <div className="p-2 border-t border-[rgb(var(--border-primary))] text-xs text-[rgb(var(--text-muted))] flex justify-end items-center gap-4">
                <span>Navigate <kbd className="font-sans px-1.5 py-0.5 border border-[rgb(var(--border-secondary))] rounded">↑</kbd> <kbd className="font-sans px-1.5 py-0.5 border border-[rgb(var(--border-secondary))] rounded">↓</kbd></span>
                <span>Select <kbd className="font-sans px-1.5 py-0.5 border border-[rgb(var(--border-secondary))] rounded">↵</kbd></span>
                <span>Close <kbd className="font-sans px-1.5 py-0.5 border border-[rgb(var(--border-secondary))] rounded">esc</kbd></span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;