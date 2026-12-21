import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import type { Skill } from '../types';

interface SkillsGlobeProps {
  skills: Skill[];
}

interface SkillPosition {
  skill: Skill;
  x: number;
  y: number;
  z: number;
  scale: number;
  opacity: number;
}

const SkillsGlobe: React.FC<SkillsGlobeProps> = ({ skills }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [skillPositions, setSkillPositions] = useState<SkillPosition[]>([]);
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();

  // Initialize skill positions on a sphere
  useEffect(() => {
    const radius = 150;
    const positions: SkillPosition[] = skills.map((skill, index) => {
      const phi = Math.acos(-1 + (2 * index) / skills.length);
      const theta = Math.sqrt(skills.length * Math.PI) * phi;
      
      return {
        skill,
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
        scale: 1,
        opacity: 1
      };
    });
    
    setSkillPositions(positions);
  }, [skills]);

  // Auto rotation
  useEffect(() => {
    if (!isAutoRotating) return;
    
    const animate = () => {
      setRotation(prev => ({
        x: prev.x + 0.5,
        y: prev.y + 0.3
      }));
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isAutoRotating]);

  // Update skill positions based on rotation
  const getTransformedPositions = () => {
    const radX = (rotation.x * Math.PI) / 180;
    const radY = (rotation.y * Math.PI) / 180;
    
    return skillPositions.map(pos => {
      // Rotate around Y axis
      let x = pos.x * Math.cos(radY) - pos.z * Math.sin(radY);
      let z = pos.x * Math.sin(radY) + pos.z * Math.cos(radY);
      
      // Rotate around X axis
      let y = pos.y * Math.cos(radX) - z * Math.sin(radX);
      z = pos.y * Math.sin(radX) + z * Math.cos(radX);
      
      // Calculate scale and opacity based on z position (depth)
      const scale = (z + 200) / 400; // Scale based on depth
      const opacity = Math.max(0.3, (z + 200) / 400); // Fade based on depth
      
      return {
        ...pos,
        x: x + 200, // Center in container
        y: y + 200,
        z,
        scale: Math.max(0.5, scale),
        opacity: Math.max(0.3, opacity)
      };
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current || isAutoRotating) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    setRotation({
      x: ((mouseY - centerY) / centerY) * 45,
      y: ((mouseX - centerX) / centerX) * 45
    });
  };

  const transformedPositions = getTransformedPositions();

  return (
    <div className="w-full max-w-4xl mx-auto">
      <h3 className="text-lg font-semibold text-[rgb(var(--text-primary))] mb-6 text-center">
        Interactive Skills Globe
      </h3>
      
      <div className="flex justify-center gap-2 sm:gap-4 mb-4 sm:mb-6">
        <button
          onClick={() => setIsAutoRotating(!isAutoRotating)}
          className={`px-3 sm:px-4 py-2 text-sm rounded-lg transition-all ${
            isAutoRotating
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-[rgb(var(--text-primary))]'
          }`}
        >
          {isAutoRotating ? 'Stop' : 'Auto Rotate'}
        </button>
        <button
          onClick={() => setRotation({ x: 0, y: 0 })}
          className="px-3 sm:px-4 py-2 text-sm bg-gray-200 dark:bg-gray-700 text-[rgb(var(--text-primary))] rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          Reset
        </button>
      </div>
      
      <div
        ref={containerRef}
        className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] mx-auto bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsAutoRotating(false)}
        onMouseLeave={() => setIsAutoRotating(true)}
      >
        {/* Background grid */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className="absolute border border-gray-400 rounded-full"
              style={{
                width: `${(i + 1) * 50}px`,
                height: `${(i + 1) * 50}px`,
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)'
              }}
            />
          ))}
        </div>
        
        {/* Skills */}
        {transformedPositions
          .sort((a, b) => a.z - b.z) // Sort by depth (back to front)
          .map((pos, index) => (
            <motion.div
              key={pos.skill.name}
              className="absolute cursor-pointer group"
              style={{
                left: pos.x - 20,
                top: pos.y - 20,
                transform: `scale(${pos.scale})`,
                opacity: pos.opacity,
                zIndex: Math.round(pos.z + 200)
              }}
              whileHover={{ scale: pos.scale * 1.2 }}
              onMouseEnter={() => setHoveredSkill(pos.skill)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <div className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center border-2 border-gray-200 dark:border-gray-600 group-hover:border-blue-400 transition-all">
                {React.cloneElement(pos.skill.icon as React.ReactElement, { 
                  className: "w-6 h-6" 
                })}
              </div>
              
              {/* Skill label */}
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-[rgb(var(--text-primary))] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {pos.skill.name}
              </div>
            </motion.div>
          ))}
        
        {/* Center indicator */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-500 rounded-full opacity-50" />
      </div>
      
      {/* Hovered skill info */}
      {hoveredSkill && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 max-w-sm mx-auto"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8">
              {React.cloneElement(hoveredSkill.icon as React.ReactElement, { 
                className: "w-8 h-8" 
              })}
            </div>
            <div>
              <h4 className="font-semibold text-[rgb(var(--text-primary))]">
                {hoveredSkill.name}
              </h4>
              <p className="text-sm text-[rgb(var(--text-muted))]">
                {hoveredSkill.category}
              </p>
            </div>
          </div>
          
          <div className="space-y-2">
            {hoveredSkill.description && (
              <p className="text-sm text-[rgb(var(--text-secondary))] mt-2">
                {hoveredSkill.description}
              </p>
            )}
          </div>
        </motion.div>
      )}
      
      <div className="text-center mt-4 text-xs sm:text-sm text-[rgb(var(--text-muted))] px-4">
        {isAutoRotating ? 'Hover to stop rotation and explore' : 'Move mouse to rotate • Leave to auto-rotate'}
      </div>
    </div>
  );
};

export default SkillsGlobe;