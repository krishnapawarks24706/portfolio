import React, { useState, useMemo, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiViewGrid, HiViewList, HiChartPie, HiGlobeAlt } from "react-icons/hi";
import Section from "../components/Section";
import SkillCard from "../components/SkillCard";
import SkillsStructuredData from "../components/SkillsStructuredData";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { LEETCODE_SOLVED } from "../data/profile";

// Lazy load heavy components for better performance
const SkillsRadarChart = lazy(() => import("../components/SkillsRadarChart"));
const SkillsGlobe = lazy(() => import("../components/SkillsGlobe"));

type ViewMode = "grid" | "list" | "chart" | "globe";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

type Category = "All" | "Languages" | "Web & Backend" | "AI & Data" | "Core CS" | "Soft Skills";

const Skills: React.FC = () => {
  const { skills } = usePortfolioData();
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredSkills = useMemo(() => {
    let filtered = skills;
    
    // Filter by category
    if (activeCategory !== "All") {
      filtered = filtered.filter(skill => skill.category === activeCategory);
    }
    
    // Core skills first, otherwise keep the listed order
    return [...filtered].sort((a, b) => Number(!!b.isCore) - Number(!!a.isCore));
  }, [skills, activeCategory]);

  const coreSkills = useMemo(
    () => skills.filter((skill) => skill.isCore),
    [skills]
  );
  const categoryCount = useMemo(
    () => new Set(skills.map((skill) => skill.category)).size,
    [skills]
  );

  return (
    <>
      {/* SEO Structured Data */}
      <SkillsStructuredData skills={skills} />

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
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20"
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

        <Section
          id="skills"
          title="⚡ My Skills & Toolset"
          aria-label="Technical skills and expertise"
        >
          <p className="text-center text-[rgb(var(--text-secondary))] -mt-8 mb-6 max-w-2xl mx-auto">
            Here's a look at the languages, tools and core concepts I work with.
          </p>

          {/* Enhanced Stats Overview with Cursor Following Cards */}
          <div className="grid grid-cols-2 sm:flex sm:justify-center gap-4 sm:gap-8 mb-8 sm:mb-10">
            {[
              { value: skills.length, label: "Total Skills", gradient: "from-blue-500 to-cyan-500" },
              { value: coreSkills.length, label: "Core Skills", gradient: "from-purple-500 to-pink-500" },
              { value: categoryCount, label: "Categories", gradient: "from-green-500 to-emerald-500" },
              { value: `${LEETCODE_SOLVED}+`, label: "LeetCode (Java)", gradient: "from-orange-500 to-red-500" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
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
                whileHover={{ scale: 1.05, y: -4 }}
              >
                <div className="relative overflow-hidden bg-gradient-to-br from-[rgb(var(--bg-secondary)_/_0.95)] to-[rgb(var(--bg-muted)_/_0.8)] backdrop-blur-sm rounded-xl border border-[rgb(var(--border-secondary)_/_0.3)] hover:border-[rgb(var(--text-accent)_/_0.4)] transition-all duration-500 p-4 text-center group-hover:shadow-xl">
                  {/* Cursor Following Background */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, 
                      ${stat.gradient.includes('blue') ? 'rgba(59, 130, 246, 0.15)' :
                          stat.gradient.includes('purple') ? 'rgba(147, 51, 234, 0.15)' :
                            stat.gradient.includes('green') ? 'rgba(16, 185, 129, 0.15)' :
                              'rgba(249, 115, 22, 0.15)'} 0%, 
                      transparent 50%)`
                    }}
                  />

                  <div className="relative z-10">
                    <div className={`text-xl sm:text-2xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300`}>
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-[rgb(var(--text-muted))] group-hover:text-[rgb(var(--text-primary))] transition-colors duration-300 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Category Filter - Interactive Pills */}
            <div className="flex justify-center mb-6 sm:mb-8">
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {(["All", "Languages", "Web & Backend", "AI & Data", "Core CS", "Soft Skills"] as Category[]).map((category) => {
                  const categoryCount = category === "All" 
                    ? skills.length 
                    : skills.filter(skill => skill.category === category).length;
                  
                  return (
                    <motion.button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`group relative px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 ${
                        activeCategory === category
                          ? "text-white shadow-lg scale-105"
                          : "text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] bg-[rgb(var(--bg-secondary)_/_0.5)] hover:bg-[rgb(var(--bg-secondary)_/_0.8)] hover:scale-102"
                      }`}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Active background with gradient */}
                      {activeCategory === category && (
                        <motion.div
                          layoutId="categoryBubble"
                          className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      
                      {/* Content */}
                      <span className="relative z-10 flex items-center gap-2">
                        {category}
                        <span className={`inline-flex items-center justify-center min-w-[1.5rem] h-6 px-2 text-xs rounded-full transition-colors duration-300 ${
                          activeCategory === category
                            ? "bg-white/25 text-white"
                            : "bg-[rgb(var(--bg-muted))] text-[rgb(var(--text-muted))]"
                        }`}>
                          {categoryCount}
                        </span>
                      </span>
                      
                      {/* Hover glow effect */}
                      {activeCategory !== category && (
                        <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
            {/* View Mode Buttons - Enhanced Design */}
            <div className="flex justify-center mb-8 sm:mb-10">
              <div className="inline-flex bg-gradient-to-r from-[rgb(var(--bg-secondary)_/_0.95)] to-[rgb(var(--bg-muted)_/_0.9)] backdrop-blur-md rounded-2xl p-1.5 shadow-lg border border-[rgb(var(--border-secondary)_/_0.3)] overflow-hidden">
                {([
                  { mode: "grid", icon: "grid", label: "Grid" },
                  { mode: "list", icon: "list", label: "List" },
                  { mode: "chart", icon: "chart", label: "Chart" },
                  { mode: "globe", icon: "globe", label: "Globe" }
                ] as Array<{ mode: ViewMode; icon: string; label: string }>).map(({ mode, icon, label }) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setViewMode(mode);
                    }}
                    className={`group relative flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-medium rounded-xl transition-all duration-300 whitespace-nowrap ${viewMode === mode
                      ? "text-white shadow-lg shadow-purple-500/30 scale-105"
                      : "text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] hover:bg-[rgb(var(--bg-subtle)_/_0.5)] hover:scale-102"
                      }`}
                    title={label}
                  >
                    {/* Active indicator with primary to secondary gradient */}
                    {viewMode === mode && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}

                    {/* Icon */}
                    <span className={`relative z-10 transition-transform duration-300 ${viewMode === mode ? 'scale-110' : 'group-hover:scale-110'}`}>
                      {icon === "grid" && <HiViewGrid className="w-5 h-5" />}
                      {icon === "list" && <HiViewList className="w-5 h-5" />}
                      {icon === "chart" && <HiChartPie className="w-5 h-5" />}
                      {icon === "globe" && <HiGlobeAlt className="w-5 h-5" />}
                    </span>

                    {/* Label */}
                    <span className="relative z-10 hidden sm:inline font-semibold">{label}</span>

                    {/* Hover glow effect with gradient */}
                    {viewMode !== mode && (
                      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Display - Mobile Optimized */}
          <AnimatePresence mode="wait">
            {viewMode === "grid" ? (
              <motion.div
                key="grid-view"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-6 max-w-6xl mx-auto relative"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                style={{ overflow: 'visible' }}
              >
                <AnimatePresence>
                  {filteredSkills.length > 0 ? (
                    filteredSkills.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        layout
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: -20 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 25,
                          delay: index * 0.05,
                        }}
                      >
                        <SkillCard skill={skill} />
                      </motion.div>
                    ))
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="col-span-full text-center py-10"
                    >
                      <p className="text-[rgb(var(--text-muted))]">
                        No skills found. Try a different search!
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : viewMode === "list" ? (
              <motion.div
                key="list-view"
                className="max-w-4xl mx-auto space-y-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                {filteredSkills.length > 0 ? (
                  filteredSkills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-[rgb(var(--bg-secondary)_/_0.5)] backdrop-blur-sm rounded-lg hover:bg-[rgb(var(--bg-secondary)_/_0.7)] transition-all group"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 flex items-center justify-center">
                        {skill.icon}
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-[rgb(var(--text-primary))] text-sm sm:text-base truncate">
                            {skill.name}
                          </h3>
                          {skill.isCore && (
                            <span className="px-2 py-0.5 text-xs bg-[rgb(var(--bg-accent))] text-[rgb(var(--text-on-accent))] rounded-full flex-shrink-0">
                              Core
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-[rgb(var(--text-secondary))] mb-2 line-clamp-2">
                          {skill.description}
                        </p>
                        <div className="text-xs text-[rgb(var(--text-muted))]">
                          <span>{skill.category}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-10">
                    <p className="text-[rgb(var(--text-muted))]">
                      No skills found. Try a different search!
                    </p>
                  </div>
                )}
              </motion.div>
            ) : viewMode === "chart" ? (
              <motion.div
                key="chart-view"
                className="flex justify-center px-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <div className="text-center w-full max-w-lg">
                  <h3 className="text-base sm:text-lg font-semibold text-[rgb(var(--text-primary))] mb-4">
                    Skills Overview
                  </h3>
                  <Suspense fallback={
                    <div className="flex items-center justify-center h-48 sm:h-64">
                      <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-[rgb(var(--bg-accent))]"></div>
                    </div>
                  }>
                    <SkillsRadarChart skills={filteredSkills} />
                  </Suspense>
                  <p className="text-xs sm:text-sm text-[rgb(var(--text-muted))] mt-4 max-w-md mx-auto">
                    This radar chart shows how many skills I list in each
                    category. Each axis represents a category, and the distance
                    from the center is the number of skills in it.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="globe-view"
                className="flex justify-center px-4"
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: -90 }}
              >
                <div className="w-full max-w-md sm:max-w-lg">
                  <Suspense fallback={
                    <div className="flex items-center justify-center h-64 sm:h-96">
                      <div className="w-48 h-48 sm:w-64 sm:h-64 border-4 border-gray-200 dark:border-gray-700 rounded-full animate-pulse flex items-center justify-center">
                        <div className="text-[rgb(var(--text-muted))] text-xs sm:text-sm">Loading 3D Globe...</div>
                      </div>
                    </div>
                  }>
                    <SkillsGlobe skills={filteredSkills} />
                  </Suspense>
                </div>
              </motion.div>
            )}
          </AnimatePresence>


        </Section>
      </motion.div>
    </>
  );
};

export default Skills;
