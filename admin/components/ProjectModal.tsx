import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../../types';

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (project: Project) => void;
    projectToEdit: Project | null;
}

const BLANK_PROJECT: Project = {
    title: '',
    description: '',
    longDescription: '',
    features: [],
    imageUrl: '',
    screenshots: [],
    techStack: [],
    githubUrl: '',
    liveUrl: '',
    category: 'Full-Stack',
    isFeatured: false,
};

// A helper to convert array properties to comma-separated strings for form editing
const projectToFormData = (project: Project) => ({
    ...project,
    features: project.features.join(', '),
    screenshots: project.screenshots.join(', '),
    techStack: project.techStack.join(', '),
});

const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, onSave, projectToEdit }) => {
    const [formData, setFormData] = useState(projectToFormData(projectToEdit || BLANK_PROJECT));
    
    useEffect(() => {
        setFormData(projectToFormData(projectToEdit || BLANK_PROJECT));
    }, [projectToEdit]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        
        if (type === 'checkbox') {
             const { checked } = e.target as HTMLInputElement;
             setFormData(prev => ({ ...prev, [name]: checked }));
        } else {
             setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalProject: Project = {
            ...formData,
            // Convert comma-separated strings back to arrays
            features: formData.features.split(',').map(s => s.trim()).filter(Boolean),
            screenshots: formData.screenshots.split(',').map(s => s.trim()).filter(Boolean),
            techStack: formData.techStack.split(',').map(s => s.trim()).filter(Boolean),
            category: formData.category as Project['category'], // Ensure correct type
        };
        onSave(finalProject);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="bg-[rgb(var(--bg-secondary))] rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <form onSubmit={handleSubmit}>
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-[rgb(var(--text-primary))] mb-6">
                                    {projectToEdit ? 'Edit Project' : 'Add New Project'}
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* Text Inputs */}
                                    <div className="md:col-span-2">
                                        <label htmlFor="title" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">Title</label>
                                        <input type="text" name="title" value={formData.title} onChange={handleChange} disabled={!!projectToEdit} className="input-field" required/>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label htmlFor="description" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">Short Description</label>
                                        <textarea name="description" value={formData.description} onChange={handleChange} rows={2} className="input-field"></textarea>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label htmlFor="longDescription" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">Long Description</label>
                                        <textarea name="longDescription" value={formData.longDescription} onChange={handleChange} rows={4} className="input-field"></textarea>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label htmlFor="imageUrl" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">Main Image URL</label>
                                        <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="input-field" />
                                    </div>
                                    <div>
                                        <label htmlFor="githubUrl" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">GitHub URL</label>
                                        <input type="text" name="githubUrl" value={formData.githubUrl} onChange={handleChange} className="input-field" />
                                    </div>
                                    <div>
                                        <label htmlFor="liveUrl" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">Live Demo URL</label>
                                        <input type="text" name="liveUrl" value={formData.liveUrl} onChange={handleChange} className="input-field" />
                                    </div>
                                    {/* Comma-separated Inputs */}
                                     <div className="md:col-span-2">
                                        <label htmlFor="techStack" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">Tech Stack (comma-separated)</label>
                                        <input type="text" name="techStack" value={formData.techStack} onChange={handleChange} className="input-field" />
                                    </div>
                                     <div className="md:col-span-2">
                                        <label htmlFor="features" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">Features (comma-separated)</label>
                                        <textarea name="features" value={formData.features} onChange={handleChange} rows={3} className="input-field" />
                                    </div>
                                     <div className="md:col-span-2">
                                        <label htmlFor="screenshots" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">Screenshot URLs (comma-separated)</label>
                                        <textarea name="screenshots" value={formData.screenshots} onChange={handleChange} rows={3} className="input-field" />
                                    </div>
                                    {/* Select & Checkbox */}
                                    <div>
                                        <label htmlFor="category" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">Category</label>
                                        <select name="category" value={formData.category} onChange={handleChange} className="input-field">
                                            <option>Full-Stack</option>
                                            <option>Web App</option>
                                            <option>AI / NLP</option>
                                        </select>
                                    </div>
                                    <div className="flex items-center pt-6">
                                        <input type="checkbox" name="isFeatured" id="isFeatured" checked={!!formData.isFeatured} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-[rgb(var(--bg-accent))] focus:ring-[rgb(var(--bg-accent))]"/>
                                        <label htmlFor="isFeatured" className="ml-2 block text-sm text-[rgb(var(--text-secondary))]">Featured Project</label>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-[rgb(var(--bg-muted)_/_0.5)] px-6 py-3 flex justify-end gap-3">
                                <motion.button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-[rgb(var(--text-primary))] bg-transparent hover:bg-[rgb(var(--bg-subtle))] rounded-md" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Cancel</motion.button>
                                <motion.button type="submit" className="px-4 py-2 text-sm font-medium text-[rgb(var(--text-on-accent))] bg-[rgb(var(--bg-accent))] hover:bg-[rgb(var(--bg-accent-hover))] rounded-md" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Save Project</motion.button>
                            </div>
                        </form>
                        <style>{`
                            .input-field {
                                margin-top: 4px;
                                display: block;
                                width: 100%;
                                padding: 0.5rem 0.75rem;
                                background-color: rgb(var(--bg-secondary));
                                border: 1px solid rgb(var(--border-secondary));
                                border-radius: 0.375rem;
                            }
                            .input-field:focus {
                                outline: none;
                                --tw-ring-color: rgb(var(--bg-accent));
                                box-shadow: 0 0 0 2px var(--tw-ring-color);
                                border-color: rgb(var(--bg-accent));
                            }
                            .input-field:disabled {
                                background-color: rgb(var(--bg-muted));
                            }
                        `}</style>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ProjectModal;