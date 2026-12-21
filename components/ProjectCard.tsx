import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
  index?: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onViewDetails, index = 0 }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  // Create short description (7-8 words)
  const shortDescription = project.description.split(' ').slice(0, 8).join(' ') + 
    (project.description.split(' ').length > 8 ? '...' : '');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePosition({ x, y });
    }
  };

  // Get gradient colors based on project category or featured status
  const getGradientColors = () => {
    if (project.isFeatured) {
      return {
        primary: "rgba(147, 51, 234, 0.15)", // Purple
        secondary: "rgba(236, 72, 153, 0.1)", // Pink
      };
    }
    
    switch (project.category) {
      case 'Full-Stack':
        return {
          primary: "rgba(59, 130, 246, 0.15)", // Blue
          secondary: "rgba(6, 182, 212, 0.1)", // Cyan
        };
      case 'Web App':
        return {
          primary: "rgba(16, 185, 129, 0.15)", // Green
          secondary: "rgba(5, 150, 105, 0.1)", // Emerald
        };
      case 'AI / NLP':
        return {
          primary: "rgba(249, 115, 22, 0.15)", // Orange
          secondary: "rgba(251, 146, 60, 0.1)", // Amber
        };
      default:
        return {
          primary: "rgba(99, 102, 241, 0.15)", // Indigo
          secondary: "rgba(129, 140, 248, 0.1)", // Light indigo
        };
    }
  };

  const colors = getGradientColors();

  return (
    <motion.div
      ref={cardRef}
      className="group relative overflow-hidden cursor-pointer rounded-xl border border-gray-800/50 dark:border-gray-700/50 project-card-glow project-border-glow gradient-transition"
      onMouseMove={handleMouseMove}
      onClick={() => onViewDetails(project)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      style={{
        background: `
          radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
            ${colors.primary} 0%, 
            transparent 50%),
          linear-gradient(135deg, 
            rgba(17, 24, 39, 0.95), 
            rgba(31, 41, 55, 0.8))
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

      {/* Project Image */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
          loading="lazy"
        />
        
        {/* Status Badge */}
        {project.status === 'In Progress' && (
          <div className="absolute top-3 left-3 bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            🚧 In Progress
          </div>
        )}

        {/* Featured Badge */}
        {project.isFeatured && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg backdrop-blur-sm">
            ⭐ Featured
          </div>
        )}
        
        {/* Overlay that appears on hover */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <motion.button
            className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition-colors duration-200 backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            View Details
          </motion.button>
        </div>
      </div>
      
      {/* Project Info */}
      <div className="relative p-4 sm:p-6 bg-gray-900/60 backdrop-blur-enhanced">
        <h3 className="text-lg sm:text-xl font-bold text-white mb-2 line-clamp-1 group-hover:text-gray-100 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4 group-hover:text-gray-200 transition-colors">
          {shortDescription}
        </p>
        
        {/* Tech Stack Preview (show first 3 technologies) */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.slice(0, 3).map((tech, techIndex) => (
            <span 
              key={techIndex}
              className="px-2 py-1 bg-gray-800/70 text-gray-300 text-xs rounded-md border border-gray-700/50 backdrop-blur-sm hover:bg-gray-700/70 transition-colors"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="px-2 py-1 bg-gray-800/50 text-gray-400 text-xs rounded-md border border-gray-700/30">
              +{project.techStack.length - 3} more
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;