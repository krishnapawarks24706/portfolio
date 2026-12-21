import React from 'react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../data/resumeData';

const ResumePage: React.FC = () => {
    return (
        <div id="resume-page" className="bg-[rgb(var(--bg-primary))] text-[rgb(var(--text-primary))] font-sans">
            <div className="print-controls sticky top-0 z-50 bg-[rgb(var(--bg-primary)_/_0.8)] backdrop-blur-md p-4 flex justify-center items-center gap-4 border-b border-[rgb(var(--border-primary))]">
                <a href="/#/" className="px-4 py-2 text-sm font-semibold rounded-lg bg-[rgb(var(--bg-subtle))] hover:bg-[rgb(var(--border-secondary))] transition-colors">← Back to Portfolio</a>
                <button onClick={() => window.print()} className="px-4 py-2 text-sm font-semibold rounded-lg bg-[rgb(var(--bg-accent))] text-[rgb(var(--text-on-accent))] hover:bg-[rgb(var(--bg-accent-hover))] transition-colors">
                    🖨️ Print or Save as PDF
                </button>
            </div>

            <motion.div
                id="resume-container"
                className="max-w-4xl mx-auto my-8 p-6 sm:p-12 bg-[rgb(var(--bg-secondary))] shadow-2xl rounded-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Header */}
                <header className="flex flex-col sm:flex-row justify-between items-center pb-6 border-b border-[rgb(var(--border-primary))]">
                    <div className="text-center sm:text-left">
                        <h1 className="text-4xl font-bold text-[rgb(var(--text-strong))]">{RESUME_DATA.name}</h1>
                        <h2 className="text-xl font-medium text-[rgb(var(--text-accent))]">{RESUME_DATA.title}</h2>
                        <p className="text-sm text-[rgb(var(--text-muted))] mt-1">{RESUME_DATA.location}</p>
                    </div>
                    <div className="text-sm text-center sm:text-right mt-4 sm:mt-0 space-y-1">
                        <p><a href={`mailto:${RESUME_DATA.contact.email}`} className="hover:underline">{RESUME_DATA.contact.email}</a></p>
                        <p><a href={`tel:${RESUME_DATA.contact.phone.replace(/[^\d+]/g, '')}`} className="hover:underline">{RESUME_DATA.contact.phone}</a></p>
                        <p><a href={`https://${RESUME_DATA.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{RESUME_DATA.contact.linkedin}</a></p>
                        {RESUME_DATA.contact.github && (
                            <p><a href={`https://${RESUME_DATA.contact.github}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{RESUME_DATA.contact.github}</a></p>
                        )}
                    </div>
                </header>

                {/* Summary */}
                <section className="mt-8">
                    <h3 className="section-title">Summary</h3>
                    <p className="text-base text-[rgb(var(--text-secondary))] leading-relaxed">{RESUME_DATA.summary}</p>
                </section>

                {/* Projects */}
                <section className="mt-8">
                    <h3 className="section-title">Projects</h3>
                    <div className="space-y-6">
                        {RESUME_DATA.projects.map(project => (
                            <div key={project.title}>
                                <div className="flex justify-between items-baseline">
                                    <h4 className="text-lg font-semibold text-[rgb(var(--text-primary))]">{project.title}</h4>
                                    {project.status && (
                                        <p className="text-sm font-medium text-[rgb(var(--text-muted))]">{project.status}</p>
                                    )}
                                </div>
                                <p className="text-md font-medium text-[rgb(var(--text-secondary))]">{project.techStack.join(' | ')}</p>
                                <p className="mt-1 text-[rgb(var(--text-secondary))]">{project.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Certifications & Job Simulations */}
                <section className="mt-8">
                    <h3 className="section-title">Certifications &amp; Job Simulations</h3>
                    <div className="space-y-4">
                        {RESUME_DATA.certifications.map(cert => (
                            <div key={cert.title}>
                                <div className="flex justify-between items-baseline gap-4">
                                    <h4 className="text-base font-semibold text-[rgb(var(--text-primary))]">{cert.title}</h4>
                                    <p className="text-sm font-medium text-[rgb(var(--text-muted))] whitespace-nowrap">{cert.date}</p>
                                </div>
                                <p className="text-sm text-[rgb(var(--text-secondary))]">
                                    {cert.issuer}{cert.focus ? `: ${cert.focus}` : ''}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Skills */}
                 <section className="mt-8">
                    <h3 className="section-title">Technical Skills</h3>
                    <div className="space-y-2">
                        {Object.entries(RESUME_DATA.skills).map(([category, skills]) => (
                            <div key={category} className="flex flex-col sm:flex-row">
                                <p className="w-full sm:w-1/4 font-semibold text-[rgb(var(--text-primary))]">{category}:</p>
                                <p className="w-full sm:w-3/4 text-[rgb(var(--text-secondary))]">{skills.join(' | ')}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Education */}
                <section className="mt-8">
                    <h3 className="section-title">Education</h3>
                     {RESUME_DATA.education.map(edu => (
                        <div key={edu.institution}>
                            <div className="flex justify-between items-baseline">
                                <h4 className="text-lg font-semibold text-[rgb(var(--text-primary))]">{edu.institution}</h4>
                                <p className="text-sm font-medium text-[rgb(var(--text-muted))]">{edu.duration}</p>
                            </div>
                            <p className="text-md font-medium text-[rgb(var(--text-secondary))]">{edu.degree} | {edu.location}</p>
                            <p className="mt-1 text-sm text-[rgb(var(--text-secondary))]">{edu.details}</p>
                        </div>
                    ))}
                </section>
            </motion.div>
             <style>{`
                .section-title {
                    font-size: 1.25rem; /* 20px */
                    font-weight: 700;
                    color: rgb(var(--text-strong));
                    padding-bottom: 0.5rem; /* 8px */
                    margin-bottom: 1rem; /* 16px */
                    border-bottom: 2px solid rgb(var(--border-primary));
                }
            `}</style>
        </div>
    );
};

export default ResumePage;
