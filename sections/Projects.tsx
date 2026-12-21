

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from '../components/Section';
import ProjectCard from '../components/ProjectCard';
import ProjectCaseStudy from '../components/ProjectCaseStudy';
import { usePortfolioData } from '../hooks/usePortfolioData';
import type { Project, ProjectCategory } from '../types';

type Category = 'All' | ProjectCategory;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { 
      staggerChildren: 0.15,
    } 
  },
};

const Projects: React.FC = () => {
  const { projects } = usePortfolioData();
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewingProject, setViewingProject] = useState<Project | null>(null);
  
  const filteredProjects = useMemo(() => {
    let currentProjects = projects;

    if (activeCategory !== 'All') {
      currentProjects = currentProjects.filter(project => project.category === activeCategory);
    }
    
    if (searchQuery) {
        currentProjects = currentProjects.filter(project => 
            project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    return currentProjects;
  }, [activeCategory, searchQuery, projects]);

  const categories: Category[] = ['All', 'Full-Stack', 'Web App', 'AI / NLP'];

  return (
    <div className="relative overflow-hidden">
      <Section id="projects" title="✨ My Projects">
        {/* Controls */}
        <div className="max-w-5xl mx-auto mb-12">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 pl-12 text-gray-900 dark:text-white bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-lg transition-all duration-300"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex justify-center">
            <div className="inline-flex bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-1 shadow-lg border border-gray-200/30 dark:border-gray-700/30">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-300 ${
                    activeCategory === category
                      ? 'text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  {activeCategory === category && (
                    <motion.div
                      layoutId="active-project-pill"
                      className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="text-center mt-6">
            <p className="text-gray-600 dark:text-gray-400">
              {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} found
            </p>
          </div>
        </div>
        
        {/* Grid */}
        <motion.div
          key={activeCategory + projects.length}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  variants={{ 
                    hidden: { opacity: 0, y: 50, scale: 0.9 }, 
                    visible: { 
                      opacity: 1, 
                      y: 0, 
                      scale: 1,
                      transition: { delay: index * 0.1 }
                    } 
                  }}
                  exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                  layout
                  className="h-full"
                >
                    <ProjectCard project={project} onViewDetails={setViewingProject} index={index} />
                </motion.div>
              ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              No projects found
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </motion.div>
        )}

        {/* Case Study View */}
        <AnimatePresence>
            {viewingProject && (
                <ProjectCaseStudy project={viewingProject} onClose={() => setViewingProject(null)} />
            )}
        </AnimatePresence>
      </Section>
    </div>
  );
};

export default Projects;