import React from 'react';
import { motion } from 'framer-motion';

const MessagesPage: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-3xl font-bold text-[rgb(var(--text-primary))] mb-6">Contact Messages</h1>
            
            <div className="bg-[rgb(var(--bg-secondary))] shadow-md rounded-lg p-8 text-center">
                <div className="max-w-md mx-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-20 w-20 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>

                    <h2 className="mt-6 text-2xl font-bold text-[rgb(var(--text-primary))]">Ready for Database Integration</h2>
                    <p className="mt-4 text-[rgb(var(--text-secondary))]">
                        The contact form is now fully functional and sending emails! The next step is to store these submissions for easy management.
                    </p>
                    <p className="mt-2 text-sm text-[rgb(var(--text-muted))]">
                        To enable this page, connect a database (like MongoDB or PostgreSQL) to the contact form's backend API. Once connected, all messages will appear here.
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

export default MessagesPage;