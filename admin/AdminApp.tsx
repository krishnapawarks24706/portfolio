import React, { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import AdminLayout from './AdminLayout';
import LoginPage from './LoginPage';
import DashboardPage from './DashboardPage';
import SkillsPage from './SkillsPage';
import ProjectsPage from './ProjectsPage';
import MessagesPage from './MessagesPage';
import SettingsPage from './SettingsPage';
import { useTheme } from '../hooks/useTheme';

const AdminApp: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const { theme } = useTheme();
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Show a loader while the authentication state is being determined.
  if (isLoading) {
    return (
        <div className="bg-[rgb(var(--bg-primary))] min-h-screen flex items-center justify-center">
            <p className="text-[rgb(var(--text-secondary))]">Authenticating...</p>
        </div>
    );
  }

  // --- ROUTE GUARD LOGIC ---
  if (isAuthenticated) {
    let currentRoute = hash.startsWith('#/admin') ? hash : '#/admin/dashboard';
    if (currentRoute === '#/admin' || currentRoute === '#/admin/') {
        currentRoute = '#/admin/dashboard';
    }

    // If an authenticated user tries to access the login page, redirect them to the dashboard.
    if (currentRoute === '#/admin/login') {
        window.location.hash = '#/admin/dashboard';
        return <div className="bg-[rgb(var(--bg-muted))] min-h-screen"></div>; // Render blank screen during redirect
    }

    const renderContent = () => {
        switch (currentRoute) {
          case '#/admin/dashboard':
            return <DashboardPage />;
          case '#/admin/skills':
            return <SkillsPage />;
          case '#/admin/projects':
            return <ProjectsPage />;
          case '#/admin/messages':
            return <MessagesPage />;
          case '#/admin/settings':
            return <SettingsPage />;
          default:
            // If route is unknown, redirect to dashboard
            window.location.hash = '#/admin/dashboard';
            return <DashboardPage />;
        }
    };

    return (
       <div className="transition-colors duration-300">
         <div className="bg-[rgb(var(--bg-muted))] text-[rgb(var(--text-primary))] min-h-screen font-sans">
          <AdminLayout>
              {renderContent()}
          </AdminLayout>
         </div>
       </div>
    );
  }

  // If not authenticated, render the LoginPage.
  // Any attempt to access other admin routes will be caught here and show the login page.
  return (
     <div className="transition-colors duration-300">
       <div className="bg-[rgb(var(--bg-primary))] text-[rgb(var(--text-primary))] min-h-screen font-sans">
          <LoginPage />
       </div>
     </div>
  );
};

export default AdminApp;
