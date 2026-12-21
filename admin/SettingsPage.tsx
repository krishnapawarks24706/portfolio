import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolioData } from '../hooks/usePortfolioData';

const SettingsPage: React.FC = () => {
    const { aboutContent, updateAboutContent } = usePortfolioData();
    const [currentAbout, setCurrentAbout] = useState(aboutContent);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

    const handleSave = () => {
        setSaveStatus('saving');
        updateAboutContent(currentAbout);
        setTimeout(() => {
            setSaveStatus('saved');
            setTimeout(() => setSaveStatus('idle'), 2000);
        }, 1000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-3xl font-bold text-[rgb(var(--text-primary))] mb-6">Portfolio Settings</h1>

            <div className="bg-[rgb(var(--bg-secondary))] shadow-md rounded-lg">
                <div className="p-6 border-b border-[rgb(var(--border-primary))]">
                    <h2 className="text-xl font-bold text-[rgb(var(--text-primary))]">About Me Section</h2>
                    <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">Update the biography text displayed on your main portfolio page.</p>
                </div>
                <div className="p-6">
                    <textarea
                        value={currentAbout}
                        onChange={(e) => setCurrentAbout(e.target.value)}
                        rows={10}
                        className="w-full p-3 bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border-secondary))] rounded-md focus:outline-none focus:ring-2 focus:ring-[rgb(var(--bg-accent))] focus:border-[rgb(var(--bg-accent))] transition"
                        placeholder="Enter your 'About Me' content here..."
                    />
                </div>
                <div className="bg-[rgb(var(--bg-muted)_/_0.5)] px-6 py-4 flex justify-end items-center gap-4">
                    {saveStatus === 'saved' && (
                        <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-sm font-medium text-green-600"
                        >
                            Changes saved successfully!
                        </motion.div>
                    )}
                    <motion.button
                        onClick={handleSave}
                        disabled={saveStatus === 'saving'}
                        className="bg-[rgb(var(--bg-accent))] text-[rgb(var(--text-on-accent))] px-5 py-2.5 rounded-lg font-semibold hover:bg-[rgb(var(--bg-accent-hover))] transition-colors disabled:bg-sky-300 disabled:cursor-not-allowed flex items-center justify-center min-w-[100px] shadow-sm"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {saveStatus === 'saving' ? (
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        ) : 'Save Changes'}
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default SettingsPage;