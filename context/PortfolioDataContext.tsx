import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { Skill, Project } from '../types';
import { SKILLS as defaultSkills, PROJECTS as defaultProjects, SKILL_ICON_MAP } from '../constants';
import { ABOUT_TEXT } from '../data/profile';

// Storage keys are versioned so stale data saved by an earlier version of the
// template (someone else's skills/projects) is never loaded.
const KEY_SKILLS = 'portfolio_skills_v2';
const KEY_PROJECTS = 'portfolio_projects_v2';
const KEY_ABOUT = 'portfolio_about_content_v2';

const ABOUT_ME_DEFAULT = ABOUT_TEXT;

interface PortfolioDataContextType {
  skills: Skill[];
  projects: Project[];
  aboutContent: string;
  updateSkill: (skill: Skill) => void;
  addSkill: (skill: Omit<Skill, 'icon'>) => void;
  deleteSkill: (skillName: string) => void;
  updateProject: (project: Project) => void;
  addProject: (project: Project) => void;
  deleteProject: (projectTitle: string) => void;
  updateAboutContent: (newContent: string) => void;
}

export const PortfolioDataContext = createContext<PortfolioDataContextType | undefined>(undefined);

const loadFromLocalStorage = <T,>(key: string, defaultValue: T): T => {
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    return defaultValue;
  }
};

export const PortfolioDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [skills, setSkills] = useState<Skill[]>(() => {
    const loadedSkillsData = loadFromLocalStorage<Omit<Skill, 'icon'>[] | null>(KEY_SKILLS, null);
    if (loadedSkillsData) {
        return loadedSkillsData.map(skillData => {
            const IconComponent = SKILL_ICON_MAP[skillData.name];
            return {
                ...skillData,
                icon: IconComponent ? <IconComponent /> : <div />,
            } as Skill;
        });
    }
    return defaultSkills;
  });
  const [projects, setProjects] = useState<Project[]>(() => loadFromLocalStorage(KEY_PROJECTS, defaultProjects));
  const [aboutContent, setAboutContent] = useState<string>(() => loadFromLocalStorage(KEY_ABOUT, ABOUT_ME_DEFAULT));

  useEffect(() => {
    const skillsToSave = skills.map(({ icon, ...rest }) => rest);
    localStorage.setItem(KEY_SKILLS, JSON.stringify(skillsToSave));
  }, [skills]);

  useEffect(() => {
    localStorage.setItem(KEY_PROJECTS, JSON.stringify(projects));
  }, [projects]);
  
  useEffect(() => {
    localStorage.setItem(KEY_ABOUT, JSON.stringify(aboutContent));
  }, [aboutContent]);
  
  const addSkill = useCallback((skill: Omit<Skill, 'icon'>) => {
    const IconComponent = SKILL_ICON_MAP[skill.name];
    setSkills(prev => [...prev, { ...skill, icon: IconComponent ? <IconComponent /> : <div /> }]);
  }, []);

  const updateSkill = useCallback((updatedSkill: Skill) => {
    setSkills(prev => prev.map(s => (s.name === updatedSkill.name ? { ...s, ...updatedSkill } : s)));
  }, []);
  
  const deleteSkill = useCallback((skillName: string) => {
    setSkills(prev => prev.filter(s => s.name !== skillName));
  }, []);
  
  const addProject = useCallback((project: Project) => {
    setProjects(prev => [...prev, project]);
  }, []);
  
  const updateProject = useCallback((updatedProject: Project) => {
    setProjects(prev => prev.map(p => (p.title === updatedProject.title ? updatedProject : p)));
  }, []);

  const deleteProject = useCallback((projectTitle: string) => {
    setProjects(prev => prev.filter(p => p.title !== projectTitle));
  }, []);

  const updateAboutContent = useCallback((newContent: string) => {
    setAboutContent(newContent);
  }, []);


  const value = {
    skills,
    projects,
    aboutContent,
    addSkill,
    updateSkill,
    deleteSkill,
    addProject,
    updateProject,
    deleteProject,
    updateAboutContent,
  };

  return (
    <PortfolioDataContext.Provider value={value}>
      {children}
    </PortfolioDataContext.Provider>
  );
};