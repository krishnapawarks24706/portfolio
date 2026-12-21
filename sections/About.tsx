import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, animate, AnimatePresence } from "framer-motion";
import Section from "../components/Section";
import { usePortfolioData } from "../hooks/usePortfolioData";
import {
  educationData,
  certificationsData,
  skillHighlights,
  achievements,
} from "../data/aboutData";
import {
  PROFILE,
  SOCIALS,
  ABOUT_TAGLINE,
  LEETCODE_SOLVED,
  isPlaceholder,
  linkProps,
  placeholderClass,
} from "../data/profile";
import { PROJECTS } from "../constants";
import {
  LocationIcon,
  EmailIcon,
  LanguageIcon,
  TimezoneIcon,
  ExperienceIcon,
  ProjectsIcon,
  SkillsIcon,
  ChevronDownIcon,
  DownloadIcon,
  ContactIcon,
} from "../components/icons/PersonalIcons";
import { downloadResume } from "../utils/resumeTemplate";

const personalInfoData = [
  { icon: <LocationIcon />, label: "Location", value: PROFILE.location },
  { icon: <EmailIcon />, label: "Email", value: PROFILE.email },
  { icon: <LanguageIcon />, label: "Languages", value: PROFILE.spokenLanguages },
  { icon: <TimezoneIcon />, label: "Timezone", value: PROFILE.timezone },
];

// --- HELPER COMPONENTS ---

const CursorFollowCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  gradientColor: string;
  index?: number;
}> = ({ children, className = "", gradientColor, index = 0 }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePosition({ x, y });
    }
  };

  const getGradientColors = (color: string) => {
    switch (color) {
      case "blue":
        return {
          primary: "rgba(59, 130, 246, 0.12)",
          secondary: "rgba(6, 182, 212, 0.08)",
        };
      case "purple":
        return {
          primary: "rgba(147, 51, 234, 0.12)",
          secondary: "rgba(236, 72, 153, 0.08)",
        };
      case "green":
        return {
          primary: "rgba(16, 185, 129, 0.12)",
          secondary: "rgba(5, 150, 105, 0.08)",
        };
      case "orange":
        return {
          primary: "rgba(249, 115, 22, 0.12)",
          secondary: "rgba(251, 146, 60, 0.08)",
        };
      case "red":
        return {
          primary: "rgba(239, 68, 68, 0.12)",
          secondary: "rgba(248, 113, 113, 0.08)",
        };
      case "indigo":
        return {
          primary: "rgba(99, 102, 241, 0.12)",
          secondary: "rgba(129, 140, 248, 0.08)",
        };
      default:
        return {
          primary: "rgba(59, 130, 246, 0.12)",
          secondary: "rgba(6, 182, 212, 0.08)",
        };
    }
  };

  const colors = getGradientColors(gradientColor);

  return (
    <motion.div
      ref={cardRef}
      className={`relative overflow-hidden cursor-pointer group ${className}`}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -2 }}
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
      {children}
    </motion.div>
  );
};

const EnhancedCounter: React.FC<{
  to: number;
  label: string;
  iconType: "experience" | "projects" | "skills";
  gradient: string;
  plus?: boolean;
  index: number;
}> = ({ to, label, iconType, gradient, plus = false, index }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView && ref.current) {
      const node = ref.current;
      const controls = animate(0, to, {
        duration: 2.5,
        ease: "easeOut",
        delay: index * 0.2,
        onUpdate(value) {
          node.textContent = Math.round(value).toString() + (plus ? "+" : "");
        },
      });
      return () => controls.stop();
    }
  }, [isInView, to, plus, index]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePosition({ x, y });
    }
  };

  const getIcon = () => {
    switch (iconType) {
      case "experience":
        return <ExperienceIcon />;
      case "projects":
        return <ProjectsIcon />;
      case "skills":
        return <SkillsIcon />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      className="relative group cursor-pointer"
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        type: "spring",
        stiffness: 100,
      }}
      whileHover={{ scale: 1.02, y: -8 }}
    >
      {/* Cursor Following Gradient Background */}
      <div
        ref={cardRef}
        className="relative overflow-hidden bg-gradient-to-br from-[rgb(var(--bg-secondary)_/_0.95)] to-[rgb(var(--bg-muted)_/_0.8)] backdrop-blur-sm rounded-xl border border-[rgb(var(--border-secondary)_/_0.3)] hover:border-[rgb(var(--text-accent)_/_0.4)] transition-all duration-500 p-5 text-center group-hover:shadow-xl counter-card"
        onMouseMove={handleMouseMove}
        style={{
          background: `
            radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
              ${
                gradient.includes("blue")
                  ? "rgba(59, 130, 246, 0.15)"
                  : gradient.includes("purple")
                  ? "rgba(147, 51, 234, 0.15)"
                  : "rgba(16, 185, 129, 0.15)"
              } 0%, 
              transparent 50%),
            linear-gradient(135deg, 
              rgb(var(--bg-secondary) / 0.95), 
              rgb(var(--bg-muted) / 0.8))
          `,
        }}
      >
        {/* Animated Glow Effect */}
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${
              mousePosition.y
            }%, 
              ${
                gradient.includes("blue")
                  ? "rgba(59, 130, 246, 0.1)"
                  : gradient.includes("purple")
                  ? "rgba(147, 51, 234, 0.1)"
                  : "rgba(16, 185, 129, 0.1)"
              } 0%, 
              transparent 70%)`,
          }}
        />

        {/* Realistic Icon */}
        <motion.div
          className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-3 bg-gradient-to-r ${gradient} text-white shadow-lg group-hover:shadow-xl transition-all duration-300`}
          whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
          transition={{ duration: 0.3 }}
        >
          <div className="w-6 h-6">{getIcon()}</div>
        </motion.div>

        {/* Animated Number */}
        <div className="relative mb-3">
          <span
            ref={ref}
            className={`text-3xl sm:text-4xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent block group-hover:scale-105 transition-transform duration-300`}
          >
            0
          </span>

          {/* Number Glow Effect */}
          <div
            className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}
          />
        </div>

        {/* Label */}
        <p className="text-xs font-semibold text-[rgb(var(--text-secondary))] group-hover:text-[rgb(var(--text-primary))] transition-colors duration-300 uppercase tracking-wider leading-tight">
          {label}
        </p>

        {/* Subtle Border Highlight */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, 
              ${
                gradient.includes("blue")
                  ? "rgba(59, 130, 246, 0.2)"
                  : gradient.includes("purple")
                  ? "rgba(147, 51, 234, 0.2)"
                  : "rgba(16, 185, 129, 0.2)"
              } 0%, 
              transparent 50%, 
              ${
                gradient.includes("blue")
                  ? "rgba(6, 182, 212, 0.2)"
                  : gradient.includes("purple")
                  ? "rgba(236, 72, 153, 0.2)"
                  : "rgba(5, 150, 105, 0.2)"
              } 100%)`,
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "xor",
            padding: "1px",
          }}
        />
      </div>
    </motion.div>
  );
};

const TabButton: React.FC<{
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-3 sm:px-4 py-2 font-semibold rounded-t-lg transition-colors duration-300 relative text-sm sm:text-base tab-button ${
      active
        ? "text-[rgb(var(--text-accent))] active"
        : "text-[rgb(var(--text-muted))] hover:bg-[rgb(var(--bg-muted))]"
    }`}
  >
    {children}
    {active && (
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[rgb(var(--bg-accent))]"
        layoutId="underline"
      />
    )}
  </button>
);

const TimelineItem: React.FC<{
  item: {
    role?: string;
    degree?: string;
    company?: string;
    institution?: string;
    duration: string;
    description: string;
  };
}> = ({ item }) => (
  <motion.div
    className="relative pl-8 pb-8 border-l border-[rgb(var(--border-secondary))] last:pb-0"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.6 }}
  >
    <div className="absolute -left-2 top-1 w-4 h-4 bg-[rgb(var(--bg-primary))] border-2 border-[rgb(var(--bg-accent))] rounded-full"></div>
    <h3 className="text-lg font-bold text-[rgb(var(--text-primary))]">
      {item.role || item.degree}
    </h3>
    <p className="text-sm font-semibold text-[rgb(var(--text-accent))] mb-1">
      {item.company || item.institution} | {item.duration}
    </p>
    <p className="text-[rgb(var(--text-secondary))]">{item.description}</p>
  </motion.div>
);

const ExpandableBio: React.FC<{ text: string; maxLength: number }> = ({
  text,
  maxLength,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isTruncated = text.length > maxLength;
  const displayText = isExpanded ? text : `${text.substring(0, maxLength)}...`;

  return (
    <div className="space-y-4 text-[rgb(var(--text-secondary))]">
      <p className="whitespace-pre-wrap leading-relaxed">{displayText}</p>
      {isTruncated && (
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center gap-2 font-semibold text-[rgb(var(--text-accent))] hover:underline transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isExpanded ? "Read Less" : "Read More"}
          <div className={isExpanded ? "rotate-180" : ""}>
            <ChevronDownIcon />
          </div>
        </motion.button>
      )}
    </div>
  );
};

const SkillBar: React.FC<{
  skill: (typeof skillHighlights)[0];
  index: number;
}> = ({ skill, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className={`inline-flex items-center px-5 py-2 rounded-full bg-gradient-to-r ${skill.color} text-white text-sm font-semibold shadow-md`}
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      whileHover={{ scale: 1.05, y: -2 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {skill.name}
    </motion.div>
  );
};

const AchievementCard: React.FC<{
  achievement: (typeof achievements)[0];
  index: number;
}> = ({ achievement, index }) => (
  <CursorFollowCard
    className="p-4 backdrop-blur-sm rounded-xl border border-[rgb(var(--border-secondary)_/_0.5)] hover:border-[rgb(var(--text-accent)_/_0.3)] transition-all duration-300 achievement-card"
    gradientColor={
      index === 0
        ? "orange"
        : index === 1
        ? "red"
        : index === 2
        ? "indigo"
        : "purple"
    }
    index={index}
  >
    <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300 z-10 relative">
      {achievement.icon}
    </div>
    <h4 className="font-bold text-[rgb(var(--text-primary))] mb-1 z-10 relative">
      {achievement.title}
    </h4>
    <p className="text-sm text-[rgb(var(--text-secondary))] z-10 relative">
      {achievement.description}
    </p>
  </CursorFollowCard>
);

// --- MAIN ABOUT COMPONENT ---

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState("about");
  const { aboutContent } = usePortfolioData();
  const tabs = [
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "certifications", label: "Certifications & Job Simulations" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      {/* Enhanced Background with Floating Particles */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 rounded-3xl blur-3xl -z-10" />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden -z-5">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 floating-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <Section id="about" title="About Me">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Image, Info, Counters */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Advanced Interactive Profile Image */}
            <motion.div
              className="relative w-full max-w-sm mx-auto group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {/* Thin Square Rings - Only on Hover */}
              {/* Outer Ring - Gradient Border */}
              <motion.div
                className="absolute -inset-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 thin-square-ring-gradient"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              {/* Middle Ring - Cyan */}
              <motion.div
                className="absolute -inset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 thin-square-ring-cyan"
                animate={{
                  rotate: [360, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              {/* Inner Ring - Magenta */}
              <motion.div
                className="absolute -inset-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 thin-square-ring-magenta"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <CursorFollowCard
                className="relative rounded-2xl overflow-hidden border-2 border-transparent group-hover:border-white/20 transition-all duration-500 profile-image-container"
                gradientColor="purple"
                index={0}
              >
                {/* Subtle Overlay for Enhanced Contrast */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-50 transition-opacity duration-300 z-20" />

                {/* Sharp Neon Particles - Only on Hover */}
                <div className="absolute inset-0 overflow-hidden z-10">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 shadow-[0_0_4px_#00ffff]"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -15, 0],
                        x: [0, Math.random() * 8 - 4, 0],
                        opacity: [0, 1, 0],
                        scale: [0, 1.2, 0],
                      }}
                      transition={{
                        duration: 1.5 + Math.random() * 0.5,
                        repeat: Infinity,
                        delay: Math.random() * 1.5,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </div>

                <div className="relative bg-[rgb(var(--bg-primary))] p-3 rounded-2xl z-10">
                  {/* Image with Advanced Effects */}
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={PROFILE.photo}
                      alt={PROFILE.name}
                      className="w-full transition-all duration-700 group-hover:scale-110 group-hover:rotate-1 filter group-hover:brightness-110 group-hover:contrast-110 group-hover:saturate-110"
                    />

                    {/* Sharp Scanning Line Effect - Only on Hover */}
                    <motion.div
                      className="absolute top-0 left-0 w-full h-0.5 opacity-0 group-hover:opacity-100 shadow-[0_0_8px_#00ffff]"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, #00ffff, transparent)",
                      }}
                      animate={{
                        y: [0, 400, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                        delay: 0.3,
                      }}
                    />

                    {/* Sharp Grid Overlay - Only on Hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                      style={{
                        backgroundImage: `
                          linear-gradient(rgba(0, 255, 255, 0.3) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0, 255, 255, 0.3) 1px, transparent 1px)
                        `,
                        backgroundSize: "15px 15px",
                        filter: "drop-shadow(0 0 2px #00ffff)",
                      }}
                    />
                  </div>

                  {/* Enhanced Floating Badge */}
                  <motion.div
                    className="absolute -top-3 -right-3 z-30"
                    animate={{
                      y: [0, -8, 0],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <div className="relative">
                      {/* Badge Glow */}
                      <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full blur-md opacity-60 scale-110" />
                      <div className="relative bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl border border-green-300/30">
                        <span className="relative z-10">Open to Work</span>
                        {/* Pulse Ring */}
                        <motion.div
                          className="absolute inset-0 rounded-full border-2 border-green-300"
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Sharp Corner Accent Lines - Only on Hover */}
                  <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_4px_#00ffff]" />
                  <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_4px_#00ffff]" />
                  <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_4px_#00ffff]" />
                  <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_4px_#00ffff]" />
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
              </CursorFollowCard>

              {/* Status Indicator */}
              <motion.div
                className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-500"
                initial={{ y: 10, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
              >
                🇮🇳 Nashik, India
              </motion.div>
            </motion.div>

            {/* Personal Info Cards */}
            <div className="space-y-3">
              {personalInfoData.map((info, index) => (
                <CursorFollowCard
                  key={info.label}
                  className="flex items-center gap-4 p-4 backdrop-blur-sm rounded-xl border border-[rgb(var(--border-secondary)_/_0.5)] hover:border-[rgb(var(--text-accent)_/_0.3)] transition-all duration-300 personal-info-card"
                  gradientColor={
                    index === 0
                      ? "blue"
                      : index === 1
                      ? "green"
                      : index === 2
                      ? "purple"
                      : "orange"
                  }
                  index={index}
                >
                  <div className="text-[rgb(var(--text-accent))] group-hover:scale-110 transition-transform duration-300 z-10 relative">
                    {info.icon}
                  </div>
                  <div className="flex-1 z-10 relative">
                    <p className="text-xs text-[rgb(var(--text-muted))] uppercase tracking-wide">
                      {info.label}
                    </p>
                    <p className="font-semibold text-[rgb(var(--text-primary))]">
                      {info.value}
                    </p>
                  </div>
                </CursorFollowCard>
              ))}
            </div>

            {/* Achievements Grid */}
            <motion.div
              className="grid grid-cols-2 gap-3"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {achievements.map((achievement, index) => (
                <AchievementCard
                  key={achievement.title}
                  achievement={achievement}
                  index={index}
                />
              ))}
            </motion.div>
          </div>

          {/* Right Column: Bio, Timelines, etc. */}
          <div className="lg:col-span-8 space-y-6">
            {/* Animated Counters at Top */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <EnhancedCounter
                to={LEETCODE_SOLVED}
                label="LeetCode Problems (Java)"
                iconType="skills"
                gradient="from-blue-500 to-cyan-500"
                plus={true}
                index={0}
              />
              <EnhancedCounter
                to={PROJECTS.length}
                label="Projects"
                iconType="projects"
                gradient="from-purple-500 to-pink-500"
                index={1}
              />
              <EnhancedCounter
                to={certificationsData.length}
                label="Certificates & Simulations"
                iconType="experience"
                gradient="from-green-500 to-emerald-500"
                index={2}
              />
            </motion.div>

            {/* Main Content Card */}
            <CursorFollowCard
              className="backdrop-blur-sm rounded-2xl border border-[rgb(var(--border-secondary)_/_0.5)] shadow-xl p-6 sm:p-8 main-content-card"
              gradientColor="indigo"
              index={0}
            >
              {/* Header with Gradient Text */}
              <div className="mb-8">
                <h3 className="text-3xl sm:text-4xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {PROFILE.name}
                  </span>
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium border border-blue-500/20">
                    👨‍💻 Software Developer
                  </span>
                  <span className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium border border-purple-500/20">
                    🤖 AI & Data Interest
                  </span>
                  <span className="px-3 py-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-600 dark:text-green-400 rounded-full text-sm font-medium border border-green-500/20">
                    🎓 B.Tech CE Student
                  </span>
                </div>
                <p className="text-lg text-[rgb(var(--text-secondary))] leading-relaxed">
                  {ABOUT_TAGLINE}
                </p>
              </div>

              {/* Navigation Tabs */}
              <div className="border-b border-[rgb(var(--border-primary))] mb-8">
                <div className="flex flex-wrap -mb-px gap-1">
                  {tabs.map((tab) => (
                    <TabButton
                      key={tab.id}
                      active={activeTab === tab.id}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                    </TabButton>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="min-h-[400px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {activeTab === "about" && (
                      <div className="space-y-8">
                        <ExpandableBio text={aboutContent} maxLength={350} />

                        {/* Skill Highlights */}
                        <div className="space-y-6">
                          <h4 className="text-xl font-bold text-[rgb(var(--text-primary))] flex items-center gap-2">
                            <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></span>
                            Core Skills
                          </h4>
                          <div className="flex flex-wrap gap-3">
                            {skillHighlights.map((skill, index) => (
                              <SkillBar
                                key={skill.name}
                                skill={skill}
                                index={index}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                    {activeTab === "education" && (
                      <div className="space-y-8">
                        {educationData.map((item, index) => (
                          <TimelineItem key={index} item={item} />
                        ))}
                      </div>
                    )}
                    {activeTab === "certifications" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {certificationsData.map((cert, index) => (
                          <CursorFollowCard
                            key={cert.title}
                            className="p-6 rounded-xl border border-[rgb(var(--border-secondary)_/_0.5)] hover:border-[rgb(var(--text-accent)_/_0.3)] transition-all duration-300 certification-card"
                            gradientColor={index % 2 === 0 ? "green" : "blue"}
                            index={index}
                          >
                            <div className="flex items-start justify-between mb-3 z-10 relative">
                              <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full group-hover:scale-110 transition-transform duration-300"></div>
                              <span className="text-xs text-[rgb(var(--text-muted))] bg-[rgb(var(--bg-muted)_/_0.5)] px-2 py-1 rounded-full">
                                {cert.date}
                              </span>
                            </div>
                            <h4 className="font-bold text-[rgb(var(--text-primary))] mb-2 group-hover:text-[rgb(var(--text-accent))] transition-colors duration-300 z-10 relative">
                              {cert.title}
                            </h4>
                            <p className="text-sm text-[rgb(var(--text-secondary))] z-10 relative">
                              {cert.issuer}
                            </p>
                            <span className="inline-block mt-3 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full border border-[rgb(var(--border-secondary))] text-[rgb(var(--text-muted))] z-10 relative">
                              {cert.kind}
                            </span>
                            {cert.focus && (
                              <p className="text-xs text-[rgb(var(--text-muted))] mt-2 z-10 relative">
                                {cert.focus}
                              </p>
                            )}
                            {cert.image && (
                              <a
                                href={cert.image}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block mt-3 z-10 relative"
                              >
                                <img
                                  src={cert.image}
                                  alt={cert.title}
                                  loading="lazy"
                                  className="w-full max-h-40 object-cover rounded-lg border border-[rgb(var(--border-secondary))]"
                                />
                              </a>
                            )}
                            <p className="text-xs mt-3 z-10 relative">
                              {isPlaceholder(cert.credentialUrl) ? (
                                <span className="text-[rgb(var(--text-muted))]">
                                  {cert.credentialUrl}
                                </span>
                              ) : (
                                <a
                                  href={cert.credentialUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold text-[rgb(var(--text-accent))] hover:underline"
                                >
                                  View Credential →
                                </a>
                              )}
                            </p>
                          </CursorFollowCard>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </CursorFollowCard>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row items-center gap-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.button
                onClick={downloadResume}
                className="download-resume-button flex items-center justify-center gap-3 w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <DownloadIcon />
                Download Resume
              </motion.button>

              <motion.button
                onClick={() => {
                  const email = PROFILE.email;
                  const subject = "Hello! Let's connect";
                  const body =
                    `Hi ${PROFILE.firstName},\n\nI came across your portfolio and would love to connect with you.\n\nBest regards,`;

                  // Create contact options modal
                  const modal = document.createElement("div");
                  modal.innerHTML = `
                    <div style="
                      position: fixed;
                      top: 0;
                      left: 0;
                      right: 0;
                      bottom: 0;
                      background: rgba(0, 0, 0, 0.7);
                      backdrop-filter: blur(8px);
                      z-index: 10000;
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      animation: fadeIn 0.3s ease-out;
                    ">
                      <div style="
                        background: linear-gradient(135deg, rgb(var(--bg-primary)), rgb(var(--bg-secondary)));
                        border: 1px solid rgb(var(--border-secondary));
                        border-radius: 20px;
                        padding: 30px;
                        max-width: 400px;
                        width: 90%;
                        box-shadow: 0 20px 40px rgba(0,0,0,0.3);
                        animation: slideUp 0.3s ease-out;
                      ">
                        <div style="text-align: center; margin-bottom: 25px;">
                          <h3 style="
                            color: rgb(var(--text-primary));
                            font-size: 1.5em;
                            font-weight: bold;
                            margin: 0 0 10px 0;
                          ">Let's Connect! 🚀</h3>
                          <p style="
                            color: rgb(var(--text-secondary));
                            margin: 0;
                            font-size: 0.95em;
                          ">Choose your preferred way to get in touch</p>
                        </div>
                        
                        <div style="display: flex; flex-direction: column; gap: 15px;">
                          <button onclick="
                            window.open('mailto:${email}?subject=${encodeURIComponent(
                    subject
                  )}&body=${encodeURIComponent(body)}', '_blank');
                            this.closest('[style*=fixed]').remove();
                          " style="
                            display: flex;
                            align-items: center;
                            gap: 12px;
                            padding: 15px 20px;
                            background: linear-gradient(135deg, #3B82F6, #1D4ED8);
                            color: white;
                            border: none;
                            border-radius: 12px;
                            font-weight: 600;
                            cursor: pointer;
                            transition: all 0.3s ease;
                            width: 100%;
                          " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 20px rgba(59,130,246,0.4)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none'">
                            <span style="font-size: 1.2em;">📧</span>
                            <div style="text-align: left;">
                              <div>Send Email</div>
                              <div style="font-size: 0.8em; opacity: 0.9;">${email}</div>
                            </div>
                          </button>
                          
                          <button onclick="
                            navigator.clipboard.writeText('${email}').then(() => {
                              this.innerHTML = '<span style=\\'font-size: 1.2em;\\'>✅</span><div><div>Email Copied!</div><div style=\\'font-size: 0.8em; opacity: 0.9;\\'>Paste it in your email client</div></div>';
                              setTimeout(() => this.closest('[style*=fixed]').remove(), 2000);
                            });
                          " style="
                            display: flex;
                            align-items: center;
                            gap: 12px;
                            padding: 15px 20px;
                            background: linear-gradient(135deg, #10B981, #059669);
                            color: white;
                            border: none;
                            border-radius: 12px;
                            font-weight: 600;
                            cursor: pointer;
                            transition: all 0.3s ease;
                            width: 100%;
                          " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 20px rgba(16,185,129,0.4)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none'">
                            <span style="font-size: 1.2em;">📋</span>
                            <div style="text-align: left;">
                              <div>Copy Email</div>
                              <div style="font-size: 0.8em; opacity: 0.9;">Copy to clipboard</div>
                            </div>
                          </button>
                          
                          <button onclick="
                            window.open('${SOCIALS.linkedin}', '_blank');
                            this.closest('[style*=fixed]').remove();
                          " style="
                            display: flex;
                            align-items: center;
                            gap: 12px;
                            padding: 15px 20px;
                            background: linear-gradient(135deg, #0A66C2, #004182);
                            color: white;
                            border: none;
                            border-radius: 12px;
                            font-weight: 600;
                            cursor: pointer;
                            transition: all 0.3s ease;
                            width: 100%;
                          " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 20px rgba(10,102,194,0.4)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none'">
                            <span style="font-size: 1.2em;">💼</span>
                            <div style="text-align: left;">
                              <div>LinkedIn</div>
                              <div style="font-size: 0.8em; opacity: 0.9;">Connect professionally</div>
                            </div>
                          </button>
                        </div>
                        
                        <button onclick="this.closest('[style*=fixed]').remove()" style="
                          position: absolute;
                          top: 15px;
                          right: 15px;
                          background: none;
                          border: none;
                          color: rgb(var(--text-muted));
                          font-size: 1.5em;
                          cursor: pointer;
                          width: 30px;
                          height: 30px;
                          display: flex;
                          align-items: center;
                          justify-content: center;
                          border-radius: 50%;
                          transition: all 0.3s ease;
                        " onmouseover="this.style.background='rgba(255,255,255,0.1)'; this.style.color='rgb(var(--text-primary))'" onmouseout="this.style.background='none'; this.style.color='rgb(var(--text-muted))'">×</button>
                      </div>
                    </div>
                  `;

                  // Add animation styles
                  if (!document.querySelector("#contact-modal-styles")) {
                    const style = document.createElement("style");
                    style.id = "contact-modal-styles";
                    style.textContent = `
                      @keyframes fadeIn {
                        from { opacity: 0; }
                        to { opacity: 1; }
                      }
                      @keyframes slideUp {
                        from { transform: translateY(30px); opacity: 0; }
                        to { transform: translateY(0); opacity: 1; }
                      }
                    `;
                    document.head.appendChild(style);
                  }

                  document.body.appendChild(modal);

                  // Close on backdrop click
                  modal.addEventListener("click", (e) => {
                    if (e.target === modal) {
                      modal.remove();
                    }
                  });

                  // Close on Escape key
                  const handleEscape = (e) => {
                    if (e.key === "Escape") {
                      modal.remove();
                      document.removeEventListener("keydown", handleEscape);
                    }
                  };
                  document.addEventListener("keydown", handleEscape);
                }}
                className="get-in-touch-button flex items-center justify-center gap-3 w-full sm:w-auto bg-gradient-to-r from-[rgb(var(--bg-secondary))] to-[rgb(var(--bg-muted))] hover:from-[rgb(var(--bg-muted))] hover:to-[rgb(var(--bg-secondary))] text-[rgb(var(--text-primary))] px-8 py-4 rounded-2xl font-semibold transition-all duration-300 border border-[rgb(var(--border-secondary))] hover:border-[rgb(var(--text-accent))] group cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ContactIcon />
                Get In Touch
              </motion.button>

              {/* Enhanced Neon Social Links */}
              <div className="flex items-center gap-4 ml-auto">
                <motion.span
                  className="text-sm font-medium text-[rgb(var(--text-secondary))] hidden sm:block"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  Follow me:
                </motion.span>
                <div className="flex gap-4">
                  {/* GitHub - Purple Neon */}
                  <motion.div className="relative group">
                    {/* Outer Glow Ring */}
                    <motion.div
                      className="absolute -inset-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background:
                          "conic-gradient(from 0deg, #8b5cf6, #a855f7, #c084fc, #8b5cf6)",
                        filter: "blur(8px)",
                      }}
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    <motion.a
                      {...linkProps(SOCIALS.github)}
                      aria-label="GitHub"
                      className={`relative flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500/20 to-violet-600/20 backdrop-blur-sm rounded-xl border border-purple-500/30 hover:border-purple-400 transition-all duration-300 group overflow-hidden${placeholderClass(SOCIALS.github)}`}
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Inner Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-violet-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Neon Pulse Effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-violet-500/20 rounded-xl opacity-0 group-hover:opacity-100"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0, 0.5, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />

                      <svg
                        className="w-6 h-6 text-purple-400 group-hover:text-purple-300 transition-colors duration-300 relative z-10 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    </motion.a>
                  </motion.div>

                  {/* LinkedIn - Blue Neon */}
                  <motion.div className="relative group">
                    {/* Outer Glow Ring */}
                    <motion.div
                      className="absolute -inset-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background:
                          "conic-gradient(from 0deg, #0ea5e9, #0284c7, #0369a1, #0ea5e9)",
                        filter: "blur(8px)",
                      }}
                      animate={{
                        rotate: [0, -360],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    <motion.a
                      {...linkProps(SOCIALS.linkedin)}
                      aria-label="LinkedIn"
                      className={`relative flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500/20 to-sky-600/20 backdrop-blur-sm rounded-xl border border-blue-500/30 hover:border-blue-400 transition-all duration-300 group overflow-hidden${placeholderClass(SOCIALS.linkedin)}`}
                      whileHover={{ scale: 1.15, rotate: -5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Inner Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-sky-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Neon Pulse Effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-sky-500/20 rounded-xl opacity-0 group-hover:opacity-100"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0, 0.5, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.5,
                        }}
                      />

                      <svg
                        className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors duration-300 relative z-10 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </motion.a>
                  </motion.div>

                  {/* Twitter - Cyan Neon */}
                  <motion.div className="relative group">
                    {/* Outer Glow Ring */}
                    <motion.div
                      className="absolute -inset-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background:
                          "conic-gradient(from 0deg, #06b6d4, #0891b2, #0e7490, #06b6d4)",
                        filter: "blur(8px)",
                      }}
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    <motion.a
                      {...linkProps(SOCIALS.twitter)}
                      aria-label="Twitter"
                      className={`relative flex items-center justify-center w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-teal-600/20 backdrop-blur-sm rounded-xl border border-cyan-500/30 hover:border-cyan-400 transition-all duration-300 group overflow-hidden${placeholderClass(SOCIALS.twitter)}`}
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Inner Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-teal-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Neon Pulse Effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 rounded-xl opacity-0 group-hover:opacity-100"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0, 0.5, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1,
                        }}
                      />

                      <svg
                        className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300 relative z-10 drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                      </svg>
                    </motion.a>
                  </motion.div>

                  {/* Instagram - Pink Neon */}
                  <motion.div className="relative group">
                    {/* Outer Glow Ring */}
                    <motion.div
                      className="absolute -inset-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background:
                          "conic-gradient(from 0deg, #ec4899, #f97316, #eab308, #ec4899)",
                        filter: "blur(8px)",
                      }}
                      animate={{
                        rotate: [0, -360],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    <motion.a
                      {...linkProps(SOCIALS.instagram)}
                      aria-label="Instagram"
                      className={`relative flex items-center justify-center w-12 h-12 bg-gradient-to-br from-pink-500/20 to-orange-500/20 backdrop-blur-sm rounded-xl border border-pink-500/30 hover:border-pink-400 transition-all duration-300 group overflow-hidden${placeholderClass(SOCIALS.instagram)}`}
                      whileHover={{ scale: 1.15, rotate: -5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Inner Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Neon Pulse Effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-orange-500/20 rounded-xl opacity-0 group-hover:opacity-100"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0, 0.5, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1.5,
                        }}
                      />

                      <svg
                        className="w-6 h-6 text-pink-400 group-hover:text-pink-300 transition-colors duration-300 relative z-10 drop-shadow-[0_0_8px_rgba(236,72,153,0.5)]"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </motion.a>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>
    </motion.div>
  );
};

export default About;
