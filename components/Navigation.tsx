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
    <nav className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-md border-t border-slate-200 md:relative md:w-72 md:h-screen md:border-t-0 md:border-r md:bg-white z-50 flex-shrink-0">
      <div className="flex md:flex-col justify-around md:justify-start md:p-6 h-16 md:h-full">
        <div className="hidden md:flex mb-10 px-2 items-center gap-3">
          <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-teal-200">
            🐾
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Pet Watcher</h1>
            <p className="text-xs text-slate-500 font-medium">AI Care Companion</p>
          </div>
        </div>
        
        <div className="flex md:flex-col w-full gap-1 md:gap-2">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`group flex flex-col md:flex-row items-center md:gap-4 p-2 md:px-4 md:py-3.5 rounded-xl w-full transition-all duration-200 ease-in-out ${
                  isActive
                    ? 'text-teal-700 bg-teal-50 shadow-sm ring-1 ring-teal-100'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <span className={`text-xl transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                  {item.icon}
                </span>
                <span className={`text-[10px] md:text-sm font-semibold ${isActive ? 'text-teal-900' : ''}`}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="hidden md:block ml-auto w-1.5 h-1.5 rounded-full bg-teal-500"></div>
                )}
              </button>
            );
          })}
        </div>
        
        <div className="hidden md:block mt-auto px-4 py-6">
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
            <p className="text-xs text-slate-400 font-medium mb-2">Need Help?</p>
            <p className="text-xs text-slate-500">Contact support for emergency vet numbers.</p>
          </div>
        </div>
      </div>
    </nav>
  );
};