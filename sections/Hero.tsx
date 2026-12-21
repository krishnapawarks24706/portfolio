import React, { useState, useEffect } from "react";
// FIX: Import Variants type to fix type inference issue with framer-motion animations.
import { motion, Variants, useScroll, useTransform } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Confetti from "../components/Confetti";
import { PROFILE, HERO_ROLES, HERO_SUMMARY } from "../data/profile";

// Enhanced button component with cursor-following gradient effect
const GradientButton: React.FC<{
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "tertiary";
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  target?: string;
  rel?: string;
}> = ({ href, children, variant = "secondary", onClick, target, rel }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return "bg-gradient-to-r from-emerald-500/15 to-teal-500/15 backdrop-blur-md text-[rgb(var(--text-primary))] hover:from-emerald-500/30 hover:to-teal-500/30 border border-emerald-500/40 hover:border-emerald-400/70";
      case "secondary":
        return "bg-[rgb(var(--bg-secondary)_/_0.8)] backdrop-blur-md text-[rgb(var(--text-primary))] hover:bg-[rgb(var(--bg-muted))] border border-[rgb(var(--border-secondary))] hover:border-[rgb(var(--text-accent))]";
      case "tertiary":
        return "bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-md text-[rgb(var(--text-primary))] hover:from-blue-500/30 hover:to-purple-500/30 border border-blue-500/30 hover:border-blue-400/60";
      default:
        return "bg-[rgb(var(--bg-secondary)_/_0.8)] backdrop-blur-md text-[rgb(var(--text-primary))]";
    }
  };

  return (
    <motion.a
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      onMouseMove={handleMouseMove}
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.95 }}
      className={`hero-button relative overflow-hidden w-full sm:w-auto px-6 py-3 rounded-full font-semibold text-base shadow-lg hover:shadow-2xl transition-all duration-300 ${getVariantStyles()}`}
    >
      <div
        className="absolute inset-0 opacity-0 hover:opacity-20 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle 100px at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.3), transparent 70%)`,
        }}
      />
      <span className="relative z-10">{children}</span>
    </motion.a>
  );
};

// Main Hero Section Component
const Hero: React.FC = () => {
  const [greeting, setGreeting] = useState("");

  const [fireConfetti, setFireConfetti] = useState(false);

  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 500], [0, 150]);

  // Sets a greeting based on the time of day.
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  // Framer Motion variants for staggered animations.
  // FIX: Explicitly type variants with the Variants type to fix type errors.
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  // FIX: Explicitly type variants with the Variants type to fix type errors.
  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  // Enhanced variants for gradient animations
  const nameVariants: Variants = {
    hidden: { y: 30, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.2,
      },
    },
  };

  const buttonVariants: Variants = {
    hidden: { y: 20, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.8,
      },
    },
  };

  const handleHireClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault(); // Prevent navigation for demo
    setFireConfetti(true);
    setTimeout(() => setFireConfetti(false), 3000); // Reset after animation
    // Programmatically navigate after a delay
    setTimeout(() => {
      const contactSection = document.querySelector("#contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 500);
  };

  return (
    <section
      id="home"
      className="hero-container relative h-screen flex items-center justify-center text-center overflow-hidden px-4 py-4 sm:py-6"
    >
      <Confetti isFiring={fireConfetti} />

      {/* Enhanced Animated Gradient Background */}
      <motion.div className="absolute inset-0 -z-10" style={{ y: backgroundY }}>
        <div className="absolute inset-0 bg-gradient-to-br from-violet-100 via-sky-50 via-rose-50 to-amber-100 dark:from-slate-900 dark:via-purple-900/20 dark:via-blue-900/20 dark:to-slate-900 animate-[gradient-shift_20s_ease_infinite]" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-100/30 via-purple-100/30 to-transparent dark:via-blue-900/10 dark:via-purple-900/10 animate-[gradient-shift_25s_ease_infinite_reverse]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(120,119,198,0.1),transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(120,119,198,0.05),transparent_50%)]" />
      </motion.div>

      <style>{`
        @keyframes gradient-shift {
          0%, 100% { 
            background-position: 0% 50%;
            transform: rotate(0deg) scale(1);
          }
          25% { 
            background-position: 100% 0%;
            transform: rotate(1deg) scale(1.02);
          }
          50% { 
            background-position: 100% 100%;
            transform: rotate(0deg) scale(1);
          }
          75% { 
            background-position: 0% 100%;
            transform: rotate(-1deg) scale(1.02);
          }
        }
        div[class*="animate-[gradient-shift"] { 
          background-size: 400% 400%; 
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradient-text-shift 4s ease-in-out infinite;
        }
        
        .dark .gradient-text {
          background: linear-gradient(135deg, #a78bfa 0%, #c084fc 25%, #f472b6 50%, #fb7185 75%, #60a5fa 100%);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        @keyframes gradient-text-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .glow-text {
          text-shadow: 0 0 20px rgba(102, 126, 234, 0.5), 0 0 40px rgba(118, 75, 162, 0.3), 0 0 60px rgba(240, 147, 251, 0.2);
          animation: glow-pulse 3s ease-in-out infinite;
        }
        
        .dark .glow-text {
          text-shadow: 0 0 20px rgba(167, 139, 250, 0.6), 0 0 40px rgba(192, 132, 252, 0.4), 0 0 60px rgba(244, 114, 182, 0.3);
        }
        
        @keyframes glow-pulse {
          0%, 100% { 
            text-shadow: 0 0 20px rgba(102, 126, 234, 0.5), 0 0 40px rgba(118, 75, 162, 0.3), 0 0 60px rgba(240, 147, 251, 0.2);
          }
          50% { 
            text-shadow: 0 0 30px rgba(102, 126, 234, 0.8), 0 0 60px rgba(118, 75, 162, 0.5), 0 0 90px rgba(240, 147, 251, 0.4);
          }
        }
        
        .dark .glow-pulse {
          0%, 100% { 
            text-shadow: 0 0 20px rgba(167, 139, 250, 0.6), 0 0 40px rgba(192, 132, 252, 0.4), 0 0 60px rgba(244, 114, 182, 0.3);
          }
          50% { 
            text-shadow: 0 0 30px rgba(167, 139, 250, 0.9), 0 0 60px rgba(192, 132, 252, 0.6), 0 0 90px rgba(244, 114, 182, 0.5);
          }
        }
        
        .gradient-border {
          position: relative;
          background: linear-gradient(135deg, #667eea, #764ba2, #f093fb, #f5576c, #4facfe);
          background-size: 300% 300%;
          animation: gradient-border-shift 3s ease infinite;
          border-radius: 9999px;
          padding: 2px;
        }
        
        .dark .gradient-border {
          background: linear-gradient(135deg, #a78bfa, #c084fc, #f472b6, #fb7185, #60a5fa);
          background-size: 300% 300%;
        }
        
        @keyframes gradient-border-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .gradient-border-inner {
          border-radius: 9999px;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        
        .gradient-border-inner::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgb(var(--bg-primary));
          border-radius: 9999px;
          z-index: -1;
        }
        
        /* Enhanced button hover transitions with cursor following effect */
        .hero-button {
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .hero-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.6s ease;
        }
        
        .hero-button:hover::before {
          left: 100%;
        }
        
        .hero-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        
        /* Profile Image Smooth Hover Effects */
        .profile-hover-container {
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .profile-image {
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          will-change: transform, filter;
        }
        
        .profile-hover-container:hover .profile-image {
          transform: scale(1.1);
          filter: brightness(1.1) contrast(1.1) saturate(1.2);
        }
        
        /* Enhanced gradient border hover */
        .gradient-border {
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          will-change: transform, box-shadow;
        }
        
        .profile-hover-container:hover .gradient-border {
          transform: scale(1.05);
          filter: drop-shadow(0 0 30px rgba(59, 130, 246, 0.4));
        }
        

      `}</style>

      <motion.div
        className="relative z-10 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Enhanced Profile Image with Smooth Hover Effects */}
        <motion.div
          variants={itemVariants}
          className="relative w-32 h-32 sm:w-36 sm:h-36 md:w-52 md:h-52 mx-auto mb-6 profile-hover-container"
        >
          {/* Hover Glow Effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 via-purple-500/20 to-pink-500/20 blur-xl opacity-0"
            whileHover={{
              opacity: 1,
              scale: 1.2,
            }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
          />

          {/* Main Profile Container with Enhanced Hover */}
          <motion.div
            className="relative z-10"
            whileHover={{
              y: -8,
              transition: {
                type: "spring",
                stiffness: 400,
                damping: 25,
              },
            }}
          >
            <motion.div
              className="gradient-border"
              whileHover={{
                scale: 1.05,
                rotate: [0, -2, 2, 0],
                transition: {
                  scale: { duration: 0.3, ease: "easeOut" },
                  rotate: { duration: 0.8, ease: "easeInOut" },
                },
              }}
            >
              <div className="gradient-border-inner p-1">
                <motion.div
                  className="relative w-full h-full rounded-full overflow-hidden"
                  whileHover={{
                    boxShadow: [
                      "0 10px 30px rgba(0,0,0,0.2)",
                      "0 20px 60px rgba(59, 130, 246, 0.3), 0 0 40px rgba(147, 51, 234, 0.2)",
                      "0 25px 80px rgba(59, 130, 246, 0.4), 0 0 60px rgba(147, 51, 234, 0.3)",
                    ],
                  }}
                  transition={{
                    boxShadow: { duration: 0.6, ease: "easeOut" },
                  }}
                >
                  <motion.img
                    src={PROFILE.photo}
                    alt={PROFILE.name}
                    className="w-full h-full object-cover profile-image"
                    whileHover={{
                      scale: 1.1,
                      filter: [
                        "brightness(1) contrast(1) saturate(1)",
                        "brightness(1.1) contrast(1.1) saturate(1.2)",
                      ],
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                      filter: { duration: 0.4, ease: "easeOut" },
                    }}
                  />

                  {/* Shimmer Effect on Hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 opacity-0"
                    whileHover={{
                      opacity: [0, 1, 0],
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 0.8,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Subtle Overlay Enhancement */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 opacity-0"
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Enhanced Greeting and Name with Gradient */}
        <motion.h1
          variants={nameVariants}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4"
        >
          <span className="block text-[rgb(var(--text-strong))] mb-1 sm:mb-2 text-base sm:text-lg md:text-xl font-semibold">
            {greeting}, I'm
          </span>
          <span className="inline-block gradient-text hover:scale-105 transition-transform duration-300">
            {PROFILE.name}
          </span>
        </motion.h1>

        {/* Enhanced Animated Intro Text with Glow */}
        <motion.div
          variants={itemVariants}
          className="text-lg sm:text-xl md:text-2xl mb-4 sm:mb-6 h-8 sm:h-10 flex items-center justify-center"
        >
          <TypeAnimation
            sequence={HERO_ROLES.flatMap((role) => [role, 2000])}
            wrapper="span"
            speed={50}
            className="glow-text font-semibold"
            repeat={Infinity}
          />
        </motion.div>

        {/* Enhanced Subtitle */}
        <motion.p
          variants={itemVariants}
          className="max-w-2xl mx-auto text-[rgb(var(--text-secondary))] mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed px-4"
        >
          {HERO_SUMMARY}
        </motion.p>

        {/* Enhanced CTA Buttons with Consistent Styling */}
        <motion.div
          variants={buttonVariants}
          className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 mb-6 sm:mb-8 px-4"
        >
          <GradientButton
            href="#contact"
            variant="primary"
            onClick={handleHireClick}
          >
            🚀 Hire Me
          </GradientButton>

          <GradientButton href="#projects" variant="secondary">
            💼 View Projects
          </GradientButton>

          <GradientButton
            href={PROFILE.resumeUrl}
            variant="tertiary"
            target="_blank"
            rel="noopener noreferrer"
          >
            📄 View Resume
          </GradientButton>
        </motion.div>
      </motion.div>

      {/* Enhanced Animated Scroll Down Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 group"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <motion.div
          className="w-8 h-8 sm:w-10 sm:h-10 text-[rgb(var(--text-muted))] group-hover:text-[rgb(var(--text-accent))] transition-colors duration-300 bg-[rgb(var(--bg-secondary)_/_0.5)] backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl"
          animate={{ y: ["-10%", "10%", "-10%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.05 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-4 h-4 sm:w-5 sm:h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m9 12.75 3 3m0 0 3-3m-3 3v-7.5"
            />
          </svg>
        </motion.div>
      </motion.a>
    </section>
  );
};

export default Hero;
