import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Chatbot from './Chatbot';

const BackToTopButton: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.pageYOffset > 300);
        };
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    onClick={scrollToTop}
                    className="bg-[rgb(var(--bg-accent)_/_0.8)] backdrop-blur-sm text-[rgb(var(--text-on-accent))] p-3 rounded-full shadow-lg hover:bg-[rgb(var(--bg-accent-hover))] transition-colors"
                    aria-label="Go to top"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                </motion.button>
            )}
        </AnimatePresence>
    );
};


const FABContainer: React.FC = () => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
            {/* Back to Top Button - Always visible when scrolled */}
            <motion.div
                className="mb-3"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
            >
                <BackToTopButton />
            </motion.div>
            
            {/* Chatbot - Only visible on desktop */}
            <motion.div
                className="hidden md:block"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
            >
                <Chatbot />
            </motion.div>
        </div>
    );
};

export default FABContainer;