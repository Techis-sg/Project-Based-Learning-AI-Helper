
import React from 'react';
import { View } from '../types';
import { SparklesIcon, HistoryIcon, SettingsIcon } from './Icons';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
  const baseClasses = 'flex items-center space-x-2 px-4 py-2 rounded-md transition-colors duration-200 cursor-pointer';
  const activeClasses = 'bg-brand-secondary text-white';
  const inactiveClasses = 'text-brand-text-secondary hover:bg-brand-surface hover:text-brand-text-primary';

  return (
    <li onClick={onClick} className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
      {icon}
      <span className="font-medium">{label}</span>
    </li>
  );
};

export const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  return (
    <header className="bg-brand-surface p-4 border-b border-slate-700">
      <nav className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <SparklesIcon className="w-8 h-8 text-brand-accent" />
          <h1 className="text-2xl font-bold text-brand-text-primary">Project Spark AI</h1>
        </div>
        <ul className="flex items-center space-x-2">
          <NavItem
            label="Project"
            icon={<SparklesIcon className="w-5 h-5" />}
            isActive={currentView === View.Project}
            onClick={() => setView(View.Project)}
          />
          <NavItem
            label="History"
            icon={<HistoryIcon className="w-5 h-5" />}
            isActive={currentView === View.History}
            onClick={() => setView(View.History)}
          />
          <NavItem
            label="Settings"
            icon={<SettingsIcon className="w-5 h-5" />}
            isActive={currentView === View.Settings}
            onClick={() => setView(View.Settings)}
          />
        </ul>
      </nav>
    </header>
  );
};
