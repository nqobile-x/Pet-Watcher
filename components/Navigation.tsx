import React from 'react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: AppView.DASHBOARD, label: 'Dashboard', icon: '🏠' },
    { id: AppView.SYMPTOM_CHECKER, label: 'Symptom Analyzer', icon: '🩺' },
    { id: AppView.VET_FINDER, label: 'Find Vets', icon: '📍' },
    { id: AppView.CHAT, label: 'Pet Assistant', icon: '💬' },
    { id: AppView.NEWS, label: 'Pet News', icon: '📰' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 md:relative md:w-64 md:h-screen md:border-t-0 md:border-r z-50">
      <div className="flex md:flex-col justify-around md:justify-start md:p-4 h-16 md:h-full">
        <div className="hidden md:block mb-8 px-2">
          <h1 className="text-2xl font-bold text-teal-600 flex items-center gap-2">
            <span>🐾</span> Pet Watcher
          </h1>
        </div>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex flex-col md:flex-row items-center md:gap-3 p-2 md:px-4 md:py-3 rounded-lg w-full transition-colors ${
              currentView === item.id
                ? 'text-teal-600 bg-teal-50 md:bg-teal-50'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-xs md:text-base font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};