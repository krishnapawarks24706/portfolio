import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { NAV_LINKS, SOCIAL_LINKS, CONTACT_INFO } from '../constants';
import { PROFILE, linkProps, placeholderClass } from '../data/profile';

const Footer: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  
  const handleCopyEmail = () => {
    const email = CONTACT_INFO.find(c => c.label === 'Email Me')?.value;
    if (email) {
        navigator.clipboard.writeText(email);
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  return (
    <>
      <footer className="relative bg-[rgb(var(--bg-muted)_/_0.5)] mt-20 backdrop-blur-lg pt-12 pb-6 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-sky-100/20 via-transparent to-blue-100/20 dark:from-sky-900/10 dark:via-transparent dark:to-slate-900/10"></div>
        <motion.div 
            className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-[rgb(var(--text-secondary))]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
        >
            {/* Column 1: Brand */}
            <div className="md:col-span-1">
                <h3 className="text-xl font-bold text-[rgb(var(--text-strong))] mb-4">{PROFILE.name}</h3>
                <p className="text-sm">Software Developer (Full-Stack, AI interest). Computer Engineering student based in {PROFILE.location}.</p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
                <h4 className="font-semibold text-[rgb(var(--text-strong))] mb-4">Quick Links</h4>
                <ul className="space-y-2">
                    {NAV_LINKS.map(link => (
                        <li key={link.name}>
                            <a href={link.href} className="hover:text-[rgb(var(--text-accent))] transition-colors text-sm">{link.name}</a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Column 3: Contact */}
            <div>
                <h4 className="font-semibold text-[rgb(var(--text-strong))] mb-4">Contact</h4>
                <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                       <a href={CONTACT_INFO[0].href} className="hover:text-[rgb(var(--text-accent))] transition-colors truncate">{CONTACT_INFO[0].value}</a>
                       <button onClick={handleCopyEmail} className="text-xs font-semibold text-[rgb(var(--text-accent))] hover:text-[rgb(var(--bg-accent-hover))] transition-colors flex-shrink-0">
                           {copiedEmail ? 'Copied!' : 'Copy'}
                       </button>
                    </div>
                    <a href={CONTACT_INFO[1].href} className="flex items-center gap-2 hover:text-[rgb(var(--text-accent))] transition-colors">{CONTACT_INFO[1].value}</a>
                </div>
            </div>

            {/* Column 4: Social */}
            <div>
                <h4 className="font-semibold text-[rgb(var(--text-strong))] mb-4">Follow Me</h4>
                <div className="flex space-x-4">
                    {SOCIAL_LINKS.map(link => (
                        <a 
                        key={link.name} 
                        {...linkProps(link.href)}
                        aria-label={link.name}
                        className={`text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-accent))] transition-transform duration-300 hover:scale-125${placeholderClass(link.href)}`}
                        >
                        {React.cloneElement(link.icon, { className: 'h-6 w-6' })}
                        </a>
                    ))}
                </div>
            </div>
        </motion.div>

        <div className="mt-8 pt-6 border-t border-[rgb(var(--border-primary))] text-center text-sm">
            <p>&copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;