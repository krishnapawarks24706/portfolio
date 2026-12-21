
import { useContext } from 'react';
import { PortfolioDataContext } from '../context/PortfolioDataContext';

export const usePortfolioData = () => {
  const context = useContext(PortfolioDataContext);
  if (context === undefined) {
    throw new Error('usePortfolioData must be used within a PortfolioDataProvider');
  }
  return context;
};
