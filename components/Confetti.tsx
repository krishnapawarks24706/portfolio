import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const colors = ["#0ea5e9", "#22d3ee", "#a5f3fc", "#f0f9ff"];
const numPieces = 50;

const ConfettiPiece: React.FC<{ index: number }> = ({ index }) => {
    const x = (Math.random() - 0.5) * 800;
    const y = (Math.random() - 0.5) * 800;
    const rotate = Math.random() * 360;
    const scale = Math.random() * 0.5 + 0.5;
    const color = colors[index % colors.length];

    return (
        <motion.div
            style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 10,
                height: 10,
                backgroundColor: color,
                borderRadius: '50%',
            }}
            initial={{
                x: 0,
                y: 0,
                scale: 0.5,
                opacity: 1,
            }}
            animate={{
                x: x,
                y: y,
                scale: scale,
                rotate: rotate,
                opacity: 0,
            }}
            transition={{
                duration: 2 + Math.random(),
                ease: 'easeOut',
            }}
        />
    );
};

const Confetti: React.FC<{ isFiring: boolean }> = ({ isFiring }) => {
    return (
        <div className="fixed inset-0 pointer-events-none z-50">
            <AnimatePresence>
                {isFiring &&
                    Array.from({ length: numPieces }).map((_, index) => (
                        <ConfettiPiece key={index} index={index} />
                    ))}
            </AnimatePresence>
        </div>
    );
};

export default Confetti;
