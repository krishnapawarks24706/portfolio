import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioData } from '../hooks/usePortfolioData';
import type { Project } from '../types';
import ProjectModal from './components/ProjectModal';

const ProjectsPage: React.FC = () => {
    const { projects, addProject, updateProject, deleteProject } = usePortfolioData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [projectToEdit, setProjectToEdit] = useState<Project | null>(null);

    const handleOpenModal = (project?: Project) => {
        setProjectToEdit(project || null);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setProjectToEdit(null);
    };

    const handleSaveProject = (projectData: Project) => {
        if (projectToEdit) {
            updateProject(projectData);
        } else {
            addProject(projectData);
        }
        handleCloseModal();
    };

    const handleDeleteProject = (projectTitle: string) => {
        if (window.confirm(`Are you sure you want to delete the project "${projectTitle}"?`)) {
            deleteProject(projectTitle);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-[rgb(var(--text-primary))]">Manage Projects</h1>
                <motion.button 
                    onClick={() => handleOpenModal()} 
                    className="bg-[rgb(var(--bg-accent))] text-[rgb(var(--text-on-accent))] px-4 py-2 rounded-lg font-semibold hover:bg-[rgb(var(--bg-accent-hover))] transition-colors"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Add Project
                </motion.button>
            </div>

            <div className="bg-[rgb(var(--bg-secondary))] shadow-md rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-[rgb(var(--text-secondary))]">
                        <thead className="text-xs text-[rgb(var(--text-primary))] uppercase bg-[rgb(var(--bg-muted))]">
                            <tr>
                                <th scope="col" className="px-6 py-3">Title</th>
                                <th scope="col" className="px-6 py-3">Category</th>
                                <th scope="col" className="px-6 py-3">Description</th>
                                <th scope="col" className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <AnimatePresence>
                            {projects.map(project => (
                                <motion.tr 
                                    key={project.title} 
                                    className="bg-[rgb(var(--bg-secondary))] border-b border-[rgb(var(--border-primary))]"
                                    layout
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    whileHover={{ backgroundColor: "rgba(var(--bg-muted))" }}
                                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                                >
                                    <td className="px-6 py-4 font-medium text-[rgb(var(--text-primary))]">{project.title}</td>
                                    <td className="px-6 py-4">{project.category}</td>
                                    <td className="px-6 py-4 truncate max-w-xs">{project.description}</td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => handleOpenModal(project)} className="font-medium text-[rgb(var(--text-accent))] hover:underline">Edit</motion.button>
                                        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => handleDeleteProject(project.title)} className="font-medium text-red-600 dark:text-red-500 hover:underline">Delete</motion.button>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </table>
                </div>
            </div>

            <ProjectModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSave={handleSaveProject}
                projectToEdit={projectToEdit}
            />
        </div>
    );
};

export default ProjectsPage;