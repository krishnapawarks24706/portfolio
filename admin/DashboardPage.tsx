import React from 'react';
import { motion } from 'framer-motion';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 }
};

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <motion.div
        className="bg-[rgb(var(--bg-secondary))] p-6 rounded-xl shadow-lg flex items-center gap-4 transition-shadow hover:shadow-xl"
        variants={itemVariants}
        whileHover={{ y: -5, transition: { type: 'spring', stiffness: 300 } }}
        whileTap={{ scale: 0.98 }}
    >
        <div className="p-3 bg-sky-100 dark:bg-[rgb(var(--bg-accent)_/_0.15)] text-[rgb(var(--text-accent))] rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-[rgb(var(--text-muted))]">{title}</p>
            <p className="text-3xl font-bold text-[rgb(var(--text-primary))]">{value}</p>
        </div>
    </motion.div>
);

// Placeholder chart data (no real analytics are collected)
const analyticsData = [
  { name: 'Mon', visitors: 0 },
  { name: 'Tue', visitors: 0 },
  { name: 'Wed', visitors: 0 },
  { name: 'Thu', visitors: 0 },
  { name: 'Fri', visitors: 0 },
  { name: 'Sat', visitors: 0 },
  { name: 'Sun', visitors: 0 },
];

const placeholderMessages = [
    { name: 'Sample message', snippet: 'Placeholder only. Real messages arrive by email.', time: '-' },
];

const placeholderActivities = [
    { action: 'Updated Skill: "React"', time: '5m ago' },
    { action: 'Added Project: "AttendanceIQ"', time: '1h ago' },
    { action: 'Updated "About Me" content', time: '6h ago' },
];

const DashboardPage: React.FC = () => {
    const { skills, projects } = usePortfolioData();

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            <h1 className="text-3xl font-bold text-[rgb(var(--text-primary))] mb-6">Dashboard</h1>

            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" variants={containerVariants}>
                <StatCard title="Total Skills" value={skills.length} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0L7.54 5.95 4.7 6.33c-1.61.18-2.27 2.21-1.09 3.32l2.1 2.05-.5 2.91c-.28 1.6.93 2.82 2.36 2.08L10 15.4l2.42 1.27c1.43.74 2.64-.48 2.36-2.08l-.5-2.91 2.1-2.05c1.18-1.11.52-3.14-1.09-3.32l-2.84-.38-1-2.78z" clipRule="evenodd" /></svg>} />
                <StatCard title="Total Projects" value={projects.length} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm11 11H4v-2h12v2zM4 9h12V7H4v2z" /></svg>} />
                <StatCard title="Messages" value={0} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>} />
                <StatCard title="Visitors (7d)" value={"N/A"} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.022 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" /></svg>} />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <motion.div className="lg:col-span-3 bg-[rgb(var(--bg-secondary))] p-6 rounded-xl shadow-lg" variants={itemVariants}>
                    <h2 className="text-xl font-bold text-[rgb(var(--text-primary))] mb-4">Visitor Analytics (Placeholder)</h2>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={analyticsData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <defs>
                                    <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="rgba(var(--bg-accent))" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="rgba(var(--bg-accent))" stopOpacity={0.4}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(var(--border-primary))" />
                                <XAxis dataKey="name" stroke="rgba(var(--text-secondary))" />
                                <YAxis stroke="rgba(var(--text-secondary))" />
                                <Tooltip
                                    cursor={{fill: 'rgba(var(--bg-subtle), 0.5)'}}
                                    contentStyle={{
                                        backgroundColor: 'rgba(var(--bg-secondary), 0.9)',
                                        borderColor: 'rgba(var(--border-primary))',
                                        borderRadius: '0.5rem',
                                        backdropFilter: 'blur(5px)',
                                    }}
                                />
                                <Bar dataKey="visitors" fill="url(#colorVisitors)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
                
                <motion.div className="lg:col-span-2 space-y-8" variants={itemVariants}>
                     <div className="bg-[rgb(var(--bg-secondary))] p-6 rounded-xl shadow-lg h-1/2">
                         <h2 className="text-xl font-bold text-[rgb(var(--text-primary))] mb-4">Recent Messages</h2>
                         <ul className="space-y-4">
                             {placeholderMessages.map(msg => (
                                 <li key={msg.name} className="flex items-center gap-3">
                                     <div className="w-10 h-10 bg-[rgb(var(--bg-muted))] rounded-full flex-shrink-0"></div>
                                     <div className="flex-1 overflow-hidden">
                                         <p className="font-semibold text-[rgb(var(--text-primary))] truncate">{msg.name}</p>
                                         <p className="text-sm text-[rgb(var(--text-secondary))] truncate">{msg.snippet}</p>
                                     </div>
                                     <span className="text-xs text-[rgb(var(--text-muted))]">{msg.time}</span>
                                 </li>
                             ))}
                         </ul>
                     </div>
                      <div className="bg-[rgb(var(--bg-secondary))] p-6 rounded-xl shadow-lg h-1/2">
                         <h2 className="text-xl font-bold text-[rgb(var(--text-primary))] mb-4">Recent Activity</h2>
                         <ul className="space-y-3">
                              {placeholderActivities.map(act => (
                                 <li key={act.action} className="flex items-center justify-between text-sm">
                                    <p className="text-[rgb(var(--text-secondary))]">{act.action}</p>
                                    <span className="text-xs text-[rgb(var(--text-muted))]">{act.time}</span>
                                 </li>
                              ))}
                         </ul>
                     </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default DashboardPage;