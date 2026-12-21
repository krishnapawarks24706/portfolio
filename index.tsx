
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { CommandPaletteProvider } from './context/CommandPaletteContext';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
import { AuthProvider } from './admin/AuthContext';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <CommandPaletteProvider>
        <AuthProvider>
          <PortfolioDataProvider>
            <App />
          </PortfolioDataProvider>
        </AuthProvider>
      </CommandPaletteProvider>
    </ThemeProvider>
  </React.StrictMode>
);