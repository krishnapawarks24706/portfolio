import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioData } from '../hooks/usePortfolioData';
import type { Skill } from '../types';

const SkillModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    onSave: (skill: Omit<Skill, 'icon'>) => void;
    skillToEdit: Omit<Skill, 'icon'> | null;
}> = ({ isOpen, onClose, onSave, skillToEdit }) => {
    const BLANK_SKILL: Omit<Skill, 'icon'> = { name: '', category: 'Languages', description: '' };
    const [skill, setSkill] = useState<Omit<Skill, 'icon'>>(skillToEdit || BLANK_SKILL);
    
    React.useEffect(() => {
        setSkill(skillToEdit || BLANK_SKILL);
    }, [skillToEdit]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setSkill(prev => ({ ...prev, [name]: name === 'category' ? (value as Skill['category']) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(skill);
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
                        className="bg-[rgb(var(--bg-secondary))] rounded-lg shadow-xl w-full max-w-md"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <form onSubmit={handleSubmit}>
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-[rgb(var(--text-primary))] mb-4">
                                    {skillToEdit ? 'Edit Skill' : 'Add New Skill'}
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">Name</label>
                                        <input type="text" name="name" value={skill.name} onChange={handleChange} disabled={!!skillToEdit} className="mt-1 block w-full px-3 py-2 bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border-secondary))] rounded-md focus:outline-none focus:ring-[rgb(var(--bg-accent))] focus:border-[rgb(var(--bg-accent))] disabled:bg-[rgb(var(--bg-muted))]" required/>
                                    </div>
                                    <div>
                                        <label htmlFor="category" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">Category</label>
                                        <select name="category" value={skill.category} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border-secondary))] rounded-md focus:outline-none focus:ring-[rgb(var(--bg-accent))] focus:border-[rgb(var(--bg-accent))]">
                                            <option>Languages</option>
                                            <option>Web &amp; Backend</option>
                                            <option>AI &amp; Data</option>
                                            <option>Core CS</option>
                                            <option>Soft Skills</option>
                                        </select>
                                    </div>
                                     <div>
                                        <label htmlFor="description" className="block text-sm font-medium text-[rgb(var(--text-secondary))]">Description</label>
                                        <textarea name="description" value={skill.description} onChange={handleChange} rows={3} className="mt-1 block w-full px-3 py-2 bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border-secondary))] rounded-md focus:outline-none focus:ring-[rgb(var(--bg-accent))] focus:border-[rgb(var(--bg-accent))]"></textarea>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-[rgb(var(--bg-muted)_/_0.5)] px-6 py-3 flex justify-end gap-3">
                                <motion.button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-[rgb(var(--text-primary))] bg-transparent hover:bg-[rgb(var(--bg-subtle))] rounded-md" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Cancel</motion.button>
                                <motion.button type="submit" className="px-4 py-2 text-sm font-medium text-[rgb(var(--text-on-accent))] bg-[rgb(var(--bg-accent))] hover:bg-[rgb(var(--bg-accent-hover))] rounded-md" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Save</motion.button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};


const SkillsPage: React.FC = () => {
    const { skills, addSkill, updateSkill, deleteSkill } = usePortfolioData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [skillToEdit, setSkillToEdit] = useState<Omit<Skill, 'icon'> | null>(null);

    const handleOpenModal = (skill?: Skill) => {
        setSkillToEdit(skill ? { name: skill.name, category: skill.category, description: skill.description } : null);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSkillToEdit(null);
    };
    
    const handleSaveSkill = (skillData: Omit<Skill, 'icon'>) => {
        if (skillToEdit) {
            updateSkill(skillData as Skill);
        } else {
            addSkill(skillData);
        }
        handleCloseModal();
    };

    const handleDeleteSkill = (skillName: string) => {
        if (window.confirm(`Are you sure you want to delete the skill "${skillName}"?`)) {
            deleteSkill(skillName);
        }
    };
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-[rgb(var(--text-primary))]">Manage Skills</h1>
                <motion.button 
                    onClick={() => handleOpenModal()} 
                    className="bg-[rgb(var(--bg-accent))] text-[rgb(var(--text-on-accent))] px-4 py-2 rounded-lg font-semibold shadow-sm hover:bg-[rgb(var(--bg-accent-hover))] transition-colors"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Add Skill
                </motion.button>
            </div>
            
            <div className="bg-[rgb(var(--bg-secondary))] shadow-md rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-[rgb(var(--text-secondary))]">
                        <thead className="text-xs text-[rgb(var(--text-primary))] uppercase bg-[rgb(var(--bg-muted))]">
                            <tr>
                                <th scope="col" className="px-6 py-3">Name</th>
                                <th scope="col" className="px-6 py-3">Category</th>
                                <th scope="col" className="px-6 py-3">Description</th>
                                <th scope="col" className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <AnimatePresence>
                            {skills.map(skill => (
                                <motion.tr 
                                    key={skill.name} 
                                    className="bg-[rgb(var(--bg-secondary))] border-b border-[rgb(var(--border-primary))]"
                                    layout
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    whileHover={{ backgroundColor: "rgba(var(--bg-muted))" }}
                                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                                >
                                    <td className="px-6 py-4 font-medium text-[rgb(var(--text-primary))]">{skill.name}</td>
                                    <td className="px-6 py-4">{skill.category}</td>
                                    <td className="px-6 py-4 truncate max-w-xs">{skill.description}</td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => handleOpenModal(skill)} className="font-medium text-[rgb(var(--text-accent))] hover:underline">Edit</motion.button>
                                        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => handleDeleteSkill(skill.name)} className="font-medium text-red-600 dark:text-red-500 hover:underline">Delete</motion.button>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </table>
                </div>
            </div>

            <SkillModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSave={handleSaveSkill}
                skillToEdit={skillToEdit}
            />
        </div>
    );
};

export default SkillsPage;