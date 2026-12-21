import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from './useAuth';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const validateForm = () => {
      if (!email.trim() || !password.trim()) {
          setError('Both email and password are required.');
          return false;
      }
      if (!/\S+@\S+\.\S+/.test(email)) {
          setError('Please enter a valid email address.');
          return false;
      }
      return true;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
        const success = await login(email, password);
        if (!success) {
          setError('Invalid credentials. Please try again.');
        }
        // On success, the route guard in AdminApp will handle the redirect.
    } catch (err) {
        setError('An unexpected error occurred. Please try again later.');
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <motion.div
        className="w-full max-w-sm p-8 space-y-6 bg-[rgb(var(--bg-secondary))] rounded-2xl shadow-2xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[rgb(var(--text-strong))]">Admin Login</h1>
          <p className="mt-2 text-[rgb(var(--text-muted))]">Access your portfolio dashboard.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              className={`block w-full px-4 py-3 bg-[rgb(var(--bg-primary))] border-2 rounded-lg appearance-none peer focus:outline-none focus:ring-0 ${error.includes('email') ? 'border-red-500' : 'border-[rgb(var(--border-secondary))] focus:border-[rgb(var(--bg-accent))]'}`}
              required
            />
            <label
                htmlFor="email"
                className={`absolute text-sm duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-[rgb(var(--bg-secondary))] px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1 ${error.includes('email') ? 'text-red-500 peer-focus:text-red-500' : 'text-[rgb(var(--text-muted))] peer-focus:text-[rgb(var(--text-accent))]'}`}
            >
                Email Address
            </label>
          </div>
          <div className="relative">
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=" "
              className={`block w-full px-4 py-3 bg-[rgb(var(--bg-primary))] border-2 rounded-lg appearance-none peer focus:outline-none focus:ring-0 ${error.includes('password') ? 'border-red-500' : 'border-[rgb(var(--border-secondary))] focus:border-[rgb(var(--bg-accent))]'}`}
              required
            />
             <label
                htmlFor="password"
                className={`absolute text-sm duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-[rgb(var(--bg-secondary))] px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1 ${error.includes('password') ? 'text-red-500 peer-focus:text-red-500' : 'text-[rgb(var(--text-muted))] peer-focus:text-[rgb(var(--text-accent))]'}`}
            >
                Password
            </label>
          </div>

          {error && (
            <motion.p 
              className="text-sm text-center text-red-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {error}
            </motion.p>
          )}

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-4 py-3 font-semibold text-[rgb(var(--text-on-accent))] bg-[rgb(var(--bg-accent))] rounded-lg hover:bg-[rgb(var(--bg-accent-hover))] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[rgb(var(--bg-accent))] transition-all duration-300 shadow-lg transform hover:scale-105 flex items-center justify-center disabled:bg-sky-300 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ) : (
                'Sign In'
              )}
            </button>
          </div>
        </form>
         <p className="text-center text-xs text-[rgb(var(--text-muted))]">
            Hint: `admin@example.com` / `password123`
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;