import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Skill } from '../types';

interface SkillsRadarChartProps {
  skills: Skill[];
}

const SkillsRadarChart: React.FC<SkillsRadarChartProps> = ({ skills }) => {
  const chartData = useMemo(() => {
    // Group skills by category and count them
    const categories = skills.reduce((acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = { total: 0, count: 0, skills: [] };
      }
      acc[skill.category].count += 1;
      acc[skill.category].skills.push(skill);
      return acc;
    }, {} as Record<string, { total: number; count: number; skills: Skill[] }>);

    return Object.entries(categories).map(([category, data]) => ({
      category,
      proficiency: (data as any).count, // number of skills in the category
      skillCount: (data as any).count,
      skills: (data as any).skills
    }));
  }, [skills]);

  const centerX = 150;
  const centerY = 150;
  const radius = 100;
  const maxProficiency = Math.max(1, ...chartData.map((d) => d.proficiency));

  const getPointPosition = (index: number, proficiency: number) => {
    const angle = (index * 2 * Math.PI) / chartData.length - Math.PI / 2;
    const distance = (proficiency / maxProficiency) * radius;
    return {
      x: centerX + Math.cos(angle) * distance,
      y: centerY + Math.sin(angle) * distance
    };
  };

  const getLabelPosition = (index: number) => {
    const angle = (index * 2 * Math.PI) / chartData.length - Math.PI / 2;
    const distance = radius + 30;
    return {
      x: centerX + Math.cos(angle) * distance,
      y: centerY + Math.sin(angle) * distance
    };
  };

  const pathData = chartData.map((_, index) => {
    const point = getPointPosition(index, chartData[index].proficiency);
    return `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`;
  }).join(' ') + ' Z';

  return (
    <div className="flex flex-col items-center w-full">
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 300 300" 
        className="mb-4 max-w-[250px] sm:max-w-[300px] h-auto"
      >
        {/* Grid circles */}
        {[20, 40, 60, 80, 100].map((value) => (
          <circle
            key={value}
            cx={centerX}
            cy={centerY}
            r={(value / maxProficiency) * radius}
            fill="none"
            stroke="rgba(var(--border-primary))"
            strokeWidth="1"
            opacity="0.3"
          />
        ))}

        {/* Grid lines */}
        {chartData.map((_, index) => {
          const endPoint = getPointPosition(index, maxProficiency);
          return (
            <line
              key={index}
              x1={centerX}
              y1={centerY}
              x2={endPoint.x}
              y2={endPoint.y}
              stroke="rgba(var(--border-primary))"
              strokeWidth="1"
              opacity="0.3"
            />
          );
        })}

        {/* Data area */}
        <motion.path
          d={pathData}
          fill="rgba(var(--bg-accent), 0.2)"
          stroke="rgba(var(--bg-accent))"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        {/* Data points */}
        {chartData.map((data, index) => {
          const point = getPointPosition(index, data.proficiency);
          return (
            <motion.circle
              key={data.category}
              cx={point.x}
              cy={point.y}
              r="4"
              fill="rgba(var(--bg-accent))"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.5, type: "spring" }}
            />
          );
        })}

        {/* Labels */}
        {chartData.map((data, index) => {
          const labelPos = getLabelPosition(index);
          return (
            <text
              key={`label-${data.category}`}
              x={labelPos.x}
              y={labelPos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-xs fill-[rgb(var(--text-primary))] font-medium"
            >
              {data.category}
            </text>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm w-full max-w-md">
        {chartData.map((data) => (
          <div key={data.category} className="flex items-center gap-2">
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-[rgb(var(--bg-accent))] rounded-full flex-shrink-0"></div>
            <span className="text-[rgb(var(--text-primary))] truncate">
              {data.category}: {data.proficiency} {data.proficiency === 1 ? 'skill' : 'skills'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsRadarChart;