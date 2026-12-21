import React, { useLayoutEffect, useRef, useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lightbox from 'yet-another-react-lightbox';
import type { Project } from '../types';
import { isPlaceholder, linkProps, placeholderClass } from '../data/profile';
import { SKILL_ICON_MAP } from '../constants';

// Register the GSAP plugin
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const ProjectCaseStudy: React.FC<{ project: Project; onClose: () => void; }> = ({ project, onClose }) => {
    const mainRef = useRef<HTMLDivElement>(null);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);
    const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'gallery' | 'tech'>('overview');
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [showShareMenu, setShowShareMenu] = useState(false);

    const slides = useMemo(() => 
        project.screenshots.map(src => ({ src })), 
    [project.screenshots]);

    const openLightbox = (index: number) => {
        setLightboxIndex(index);
        setLightboxOpen(true);
    };

    useLayoutEffect(() => {
        document.body.style.overflow = 'hidden';

        const ctx = gsap.context(() => {
            // Animate sections on scroll
            const sections = gsap.utils.toArray('.scroll-animate');
            sections.forEach((section: any) => {
                gsap.from(section, {
                    opacity: 0,
                    y: 50,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        scroller: mainRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    }
                });
            });
        }, mainRef);

        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);

        return () => {
            document.body.style.overflow = 'auto';
            window.removeEventListener('keydown', handleEsc);
            ctx.revert();
        };
    }, [onClose]);

    const shareProject = (platform: string) => {
        const url = window.location.href;
        const text = `Check out this project: ${project.title}`;
        
        switch (platform) {
            case 'twitter':
                window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
                break;
            case 'linkedin':
                window.open(`https://linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`);
                break;
            case 'copy':
                navigator.clipboard.writeText(url);
                alert('Link copied to clipboard!');
                break;
        }
        setShowShareMenu(false);
    };

    const tabContent = {
        overview: (
            <div className="space-y-8">
                <div className="prose prose-lg dark:prose-invert max-w-none">
                    <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                        {project.longDescription}
                    </p>
                </div>
                
                {/* Project Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                            {project.techStack.length}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Technologies</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                            {project.features.length}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Features</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                            {project.category}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Category</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                            {project.status === 'In Progress' ? '🚧' : '📱'}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                            {project.status ?? 'Project'}
                        </div>
                    </div>
                </div>
            </div>
        ),
        features: (
            <div className="space-y-6">
                {project.features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
                    >
                        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {index + 1}
                        </div>
                        <div>
                            <p className="text-gray-800 dark:text-gray-200 leading-relaxed">{feature}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        ),
        gallery: (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.screenshots.map((screenshot, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        className="relative group cursor-pointer rounded-xl overflow-hidden shadow-lg"
                        onClick={() => openLightbox(index)}
                    >
                        <img 
                            src={screenshot} 
                            alt={`Screenshot ${index + 1}`} 
                            className="w-full h-48 object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </motion.div>
                ))}
            </div>
        ),
        tech: (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {project.techStack.map((tech, index) => {
                    const IconComponent = SKILL_ICON_MAP[tech];
                    return (
                        <motion.div
                            key={tech}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
                        >
                            {IconComponent && (
                                <IconComponent className="w-12 h-12 mb-3 text-gray-600 dark:text-gray-400" />
                            )}
                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200 text-center">
                                {tech}
                            </span>
                        </motion.div>
                    );
                })}
            </div>
        )
    };

    return (
        <>
        <motion.div
            ref={mainRef}
            className="fixed inset-0 bg-white dark:bg-gray-900 z-50 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
        >
            {/* Header */}
            <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                                {project.title}
                            </h1>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={() => setIsBookmarked(!isBookmarked)}
                                className={`p-2 rounded-full transition-colors ${
                                    isBookmarked 
                                        ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20' 
                                        : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                                }`}
                            >
                                <svg className="w-6 h-6" fill={isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </button>
                            
                            <div className="relative">
                                <button
                                    onClick={() => setShowShareMenu(!showShareMenu)}
                                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                                    </svg>
                                </button>
                                
                                <AnimatePresence>
                                    {showShareMenu && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2"
                                        >
                                            <button
                                                onClick={() => shareProject('twitter')}
                                                className="w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center space-x-2"
                                            >
                                                <span>🐦</span>
                                                <span>Share on Twitter</span>
                                            </button>
                                            <button
                                                onClick={() => shareProject('linkedin')}
                                                className="w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center space-x-2"
                                            >
                                                <span>💼</span>
                                                <span>Share on LinkedIn</span>
                                            </button>
                                            <button
                                                onClick={() => shareProject('copy')}
                                                className="w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center space-x-2"
                                            >
                                                <span>📋</span>
                                                <span>Copy Link</span>
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
                <img 
                    src={project.screenshots[0] || project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                                {project.title}
                            </h2>
                            {project.status === 'In Progress' && (
                                <span className="inline-block mb-2 px-3 py-1 rounded-full bg-amber-500 text-black text-xs font-bold">🚧 In Progress</span>
                            )}
                            <p className="text-lg text-gray-200 max-w-2xl">
                                {project.description}
                            </p>
                        </div>
                        <div className="flex space-x-3 mt-4 sm:mt-0">
                            {project.liveUrl && (
                                <motion.a
                                    {...linkProps(project.liveUrl)}
                                    className={`bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors${placeholderClass(project.liveUrl)}`}
                                    whileHover={isPlaceholder(project.liveUrl) ? undefined : { scale: 1.05 }}
                                    whileTap={isPlaceholder(project.liveUrl) ? undefined : { scale: 0.95 }}
                                >
                                    Live Demo
                                </motion.a>
                            )}
                            <motion.a
                                {...linkProps(project.githubUrl)}
                                className={`bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold transition-colors${placeholderClass(project.githubUrl)}`}
                                whileHover={isPlaceholder(project.githubUrl) ? undefined : { scale: 1.05 }}
                                whileTap={isPlaceholder(project.githubUrl) ? undefined : { scale: 0.95 }}
                            >
                                GitHub
                            </motion.a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="sticky top-16 z-30 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex space-x-8 overflow-x-auto">
                        {[
                            { id: 'overview', label: 'Overview', icon: '📋' },
                            { id: 'features', label: 'Features', icon: '⚡' },
                            { id: 'gallery', label: 'Gallery', icon: '🖼️' },
                            { id: 'tech', label: 'Tech Stack', icon: '🛠️' },
                        ].filter((tab) => tab.id !== 'gallery' || project.screenshots.length > 0).map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as any)}
                                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                                    activeTab === tab.id
                                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                }`}
                            >
                                <span>{tab.icon}</span>
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {tabContent[activeTab]}
                </motion.div>
            </div>
        </motion.div>

        <Lightbox
            open={lightboxOpen}
            close={() => setLightboxOpen(false)}
            slides={slides}
            index={lightboxIndex}
        />
        </>
    );
};

export default ProjectCaseStudy;