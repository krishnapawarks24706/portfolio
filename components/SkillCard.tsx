import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Skill } from '../types';

const categoryStops: Record<string, [string, string]> = {
  Languages: ['#3B82F6', '#06B6D4'],
  'Web & Backend': ['#10B981', '#059669'],
  'AI & Data': ['#9333EA', '#EC4899'],
  'Core CS': ['#F97316', '#FB923C'],
  'Soft Skills': ['#EF4444', '#F87171'],
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => {
  const radius = 28;
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    updateTooltipPosition();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const updateTooltipPosition = () => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    let x = rect.left + rect.width / 2;
    let y = rect.top - 20;
    
    // Adjust horizontal position if tooltip would go off-screen
    const tooltipWidth = 320; // Approximate tooltip width
    if (x + tooltipWidth / 2 > viewportWidth - 20) {
      x = viewportWidth - tooltipWidth / 2 - 20;
    } else if (x - tooltipWidth / 2 < 20) {
      x = tooltipWidth / 2 + 20;
    }
    
    // Adjust vertical position if tooltip would go off-screen
    if (y < 20) {
      y = rect.bottom + 20; // Show below the card instead
    }
    
    setTooltipPosition({ x, y });
  };

  // Get gradient colors based on skill category
  const getGradientColors = () => {
    switch (skill.category) {
      case 'Languages':
        return { primary: 'rgba(59, 130, 246, 0.15)', secondary: 'rgba(6, 182, 212, 0.1)', border: 'rgba(59, 130, 246, 0.3)' };
      case 'Web & Backend':
        return { primary: 'rgba(16, 185, 129, 0.15)', secondary: 'rgba(5, 150, 105, 0.1)', border: 'rgba(16, 185, 129, 0.3)' };
      case 'AI & Data':
        return { primary: 'rgba(147, 51, 234, 0.15)', secondary: 'rgba(236, 72, 153, 0.1)', border: 'rgba(147, 51, 234, 0.3)' };
      case 'Core CS':
        return { primary: 'rgba(249, 115, 22, 0.15)', secondary: 'rgba(251, 146, 60, 0.1)', border: 'rgba(249, 115, 22, 0.3)' };
      case 'Soft Skills':
        return { primary: 'rgba(239, 68, 68, 0.15)', secondary: 'rgba(248, 113, 113, 0.1)', border: 'rgba(239, 68, 68, 0.3)' };
      default:
        return { primary: 'rgba(99, 102, 241, 0.15)', secondary: 'rgba(129, 140, 248, 0.1)', border: 'rgba(99, 102, 241, 0.3)' };
    }
  };

  const colors = getGradientColors();

  useEffect(() => {
    const handleResize = () => {
      if (isHovered) {
        updateTooltipPosition();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isHovered]);

  return (
    <>
      <motion.div
        ref={cardRef}
        className="group relative flex flex-col items-center justify-center p-3 sm:p-4 text-center overflow-visible cursor-pointer"
        variants={cardVariants}
        whileHover={{ 
          scale: 1.05,
          y: -4,
          transition: { type: 'spring', stiffness: 300, damping: 20 }
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          background: `
            radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
              ${colors.primary} 0%, 
              transparent 50%),
            linear-gradient(135deg, 
              rgb(var(--bg-secondary) / 0.95), 
              rgb(var(--bg-muted) / 0.8))
          `,
        }}
      >
      {/* Animated Glow Effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
            ${colors.secondary} 0%, 
            transparent 70%)`,
        }}
      />
      
      {/* Enhanced Card Background with Border */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--bg-secondary)_/_0.95)] to-[rgb(var(--bg-muted)_/_0.8)] backdrop-blur-sm border border-[rgb(var(--border-secondary)_/_0.3)] rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300" 
           style={{
             borderColor: isHovered ? colors.border : undefined
           }} />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: colors.primary.replace('0.15', '0.8'),
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -15, 0],
              x: [0, Math.random() * 10 - 5, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.2, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 1,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="relative w-12 h-12 sm:w-16 sm:h-16 mb-2 sm:mb-3 flex items-center justify-center">
          {/* Decorative ring */}
          <svg className="absolute w-full h-full" viewBox="0 0 64 64" style={{ transform: 'rotate(-90deg)' }}>
            <circle 
              cx="32" 
              cy="32" 
              r={radius} 
              stroke="rgba(var(--border-primary))" 
              strokeWidth="3" 
              fill="transparent" 
              className="opacity-30"
            />
            <circle
              cx="32"
              cy="32"
              r={radius}
              stroke={`url(#skillGradient-${skill.name.replace(/[^a-zA-Z0-9]/g, '')})`}
              strokeWidth="2"
              fill="transparent"
              className="opacity-60"
            />
            <defs>
              <linearGradient id={`skillGradient-${skill.name.replace(/[^a-zA-Z0-9]/g, '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={categoryStops[skill.category]?.[0] ?? '#6366F1'} />
                <stop offset="100%" stopColor={categoryStops[skill.category]?.[1] ?? '#818CF8'} />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Icon with enhanced styling */}
          <div className="relative">
            <div 
              className="absolute inset-0 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
              style={{
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`
              }}
            />
            <div className="relative transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
              {skill.icon}
            </div>
          </div>
        </div>

      <div className="flex items-center justify-center gap-1 mb-1">
        <h3 className="text-xs sm:text-sm font-semibold text-[rgb(var(--text-primary))] text-center leading-tight">{skill.name}</h3>
        {skill.isCore && (
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[rgb(var(--bg-accent))] rounded-full flex-shrink-0"></div>
        )}
      </div>
      
        {/* Subtle Border Highlight */}
        <div
          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, 
              ${colors.primary} 0%, 
              transparent 50%, 
              ${colors.secondary} 100%)`,
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "xor",
            padding: "1px",
          }}
        />
        </div>
      </motion.div>

      {/* Enhanced External Tooltip with Advanced Animations */}
      <motion.div
        className="fixed pointer-events-none z-50"
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.8,
          y: isHovered ? 0 : 10,
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 25,
          duration: 0.3
        }}
        style={{
          left: tooltipPosition.x,
          top: tooltipPosition.y,
          transform: 'translateX(-50%) translateY(-100%)',
        }}
      >
        <div className="relative">
          {/* Tooltip Background with Cursor Following Effect */}
          <div
            className="relative px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md border max-w-xs"
            style={{
              background: `
                radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
                  ${colors.primary.replace('0.15', '0.95')}, 
                  rgb(var(--bg-primary) / 0.98))
              `,
              borderColor: colors.border,
              boxShadow: `
                0 20px 25px -5px rgba(0, 0, 0, 0.1),
                0 10px 10px -5px rgba(0, 0, 0, 0.04),
                0 0 20px ${colors.border}
              `
            }}
          >
            {/* Animated Glow Ring */}
            <div
              className="absolute inset-0 rounded-xl opacity-60"
              style={{
                background: `linear-gradient(135deg, ${colors.border}, transparent, ${colors.border})`,
                mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                maskComposite: "xor",
                padding: "1px",
              }}
            />

            {/* Floating Particles in Tooltip */}
            <div className="absolute inset-0 overflow-hidden rounded-xl">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full opacity-60"
                  style={{
                    background: colors.border,
                    left: `${20 + Math.random() * 60}%`,
                    top: `${20 + Math.random() * 60}%`,
                  }}
                  animate={{
                    y: [0, -8, 0],
                    x: [0, Math.random() * 6 - 3, 0],
                    opacity: [0.6, 1, 0.6],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 1,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>

            {/* Tooltip Content */}
            <div className="relative z-10 space-y-2 text-[rgb(var(--text-primary))]">
              {/* Header with Icon and Name */}
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 flex items-center justify-center">
                  {skill.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm">{skill.name}</h3>
                  <div className="flex items-center gap-2 text-xs opacity-80">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium"
                          style={{ 
                            backgroundColor: colors.primary.replace('0.15', '0.3'),
                            color: colors.border.replace('0.3', '1')
                          }}>
                      {skill.category}
                    </span>
                    {skill.isCore && (
                      <span className="flex items-center gap-1 text-yellow-400">
                        <span>⭐</span>
                        <span className="text-xs font-medium">Core</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Description */}
              {skill.description && (
                <p className="text-xs leading-relaxed opacity-90 border-l-2 pl-3"
                   style={{ borderColor: colors.border }}>
                  {skill.description}
                </p>
              )}

            </div>
          </div>

          {/* Tooltip Arrow */}
          <div
            className="absolute top-full left-1/2 -translate-x-1/2 -mt-px"
          >
            <div
              className="w-3 h-3 rotate-45 border-r border-b"
              style={{
                backgroundColor: `rgb(var(--bg-primary) / 0.98)`,
                borderColor: colors.border,
              }}
            />
          </div>

          {/* Pulsing Ring Effect */}
          <motion.div
            className="absolute inset-0 rounded-xl border-2 pointer-events-none"
            style={{ borderColor: colors.border }}
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>
    </>
  );
};

export default SkillCard;
