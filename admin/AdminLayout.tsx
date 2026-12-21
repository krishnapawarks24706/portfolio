import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from './useAuth';
import { useTheme } from '../hooks/useTheme';

const NavLink: React.FC<{ href: string; icon: React.ReactNode; children: React.ReactNode }> = ({ href, icon, children }) => {
    const isActive = window.location.hash === href;
    return (
        <motion.a 
            href={href} 
            className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive ? 'bg-[rgb(var(--bg-accent))] text-[rgb(var(--text-on-accent))] shadow-sm' : 'text-[rgb(var(--text-secondary))]'
            }`}
            whileHover={!isActive ? { backgroundColor: "rgba(var(--bg-subtle))", x: 2 } : {}}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
            {icon}
            <span className="flex-1">{children}</span>
        </motion.a>
    )
};

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { logout, user } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-[rgb(var(--bg-muted))]">
            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 z-40 w-64 bg-[rgb(var(--bg-secondary))] shadow-lg transform transition-transform duration-300 md:relative md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between p-4 border-b border-[rgb(var(--border-primary))]">
                    <a href="/#/" className="text-xl font-bold text-[rgb(var(--text-primary))]">Portfolio Admin</a>
                </div>
                <nav className="p-4 space-y-2">
                    <NavLink href="#/admin/dashboard" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5 10a5 5 0 015-5v1.5a3.5 3.5 0 00-3.5 3.5H5zm5 5a5 5 0 01-5-5h1.5a3.5 3.5 0 003.5 3.5V15z" /></svg>}>
                        Dashboard
                    </NavLink>
                    <NavLink href="#/admin/skills" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0L7.54 5.95 4.7 6.33c-1.61.18-2.27 2.21-1.09 3.32l2.1 2.05-.5 2.91c-.28 1.6.93 2.82 2.36 2.08L10 15.4l2.42 1.27c1.43.74 2.64-.48 2.36-2.08l-.5-2.91 2.1-2.05c1.18-1.11.52-3.14-1.09-3.32l-2.84-.38-1-2.78z" clipRule="evenodd" /></svg>}>
                        Skills
                    </NavLink>
                    <NavLink href="#/admin/projects" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm11 11H4v-2h12v2zM4 9h12V7H4v2z" /></svg>}>
                        Projects
                    </NavLink>
                    <NavLink href="#/admin/messages" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>}>
                        Messages
                    </NavLink>
                     <NavLink href="#/admin/settings" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0L7.54 5.95 4.7 6.33c-1.61.18-2.27 2.21-1.09 3.32l2.1 2.05-.5 2.91c-.28 1.6.93 2.82 2.36 2.08L10 15.4l2.42 1.27c1.43.74 2.64-.48 2.36-2.08l-.5-2.91 2.1-2.05c1.18-1.11.52-3.14-1.09-3.32l-2.84-.38-1-2.78z" clipRule="evenodd" /></svg>}>
                        Settings
                    </NavLink>
                </nav>
            </div>
            
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="flex items-center justify-between p-4 bg-[rgb(var(--bg-secondary))] shadow-md">
                    <button onClick={() => setSidebarOpen(true)} className="md:hidden p-2 rounded-md text-[rgb(var(--text-secondary))]" aria-label="Open menu">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                    <div className="flex-1"></div>
                    <div className="flex items-center gap-4">
                        {user && <span className="text-sm text-[rgb(var(--text-secondary))] hidden sm:block">Welcome, {user.email}</span>}
                        <motion.button
                            onClick={toggleTheme}
                            className="p-2 rounded-full text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--bg-muted))]"
                            aria-label="Toggle theme"
                            whileHover={{ scale: 1.15, rotate: 15 }}
                            whileTap={{ scale: 0.9, rotate: -15 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                        >
                            {theme === 'light' ? 
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                                : <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
                        </motion.button>
                        <motion.button 
                            onClick={logout} 
                            className="flex items-center gap-2 text-sm text-[rgb(var(--text-secondary))] hover:text-red-500 dark:hover:text-red-400"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" /></svg>
                            Logout
                        </motion.button>
                    </div>
                </header>
                {/* Main content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;