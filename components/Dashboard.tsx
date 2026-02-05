import React from 'react';
import { AppView } from '../types';

interface DashboardProps {
  setView: (view: AppView) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Good Morning, Pet Parent! ☀️</h1>
        <p className="text-slate-500">Here's what's happening with your furry friends today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Feature Cards */}
        <div 
          onClick={() => setView(AppView.SYMPTOM_CHECKER)}
          className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 text-white cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all"
        >
          <div className="text-4xl mb-4">🩺</div>
          <h3 className="text-xl font-bold mb-1">Check Symptoms</h3>
          <p className="text-purple-100 text-sm">Deep analysis with Thinking Mode & Voice Input</p>
        </div>

        <div 
           onClick={() => setView(AppView.VET_FINDER)}
           className="bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl p-6 text-white cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all"
        >
          <div className="text-4xl mb-4">📍</div>
          <h3 className="text-xl font-bold mb-1">Find Services</h3>
          <p className="text-teal-100 text-sm">Locate vets & parks using Maps Grounding</p>
        </div>

        <div 
           onClick={() => setView(AppView.CHAT)}
           className="bg-gradient-to-br from-orange-400 to-pink-500 rounded-2xl p-6 text-white cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all"
        >
          <div className="text-4xl mb-4">💬</div>
          <h3 className="text-xl font-bold mb-1">Ask Assistant</h3>
          <p className="text-orange-100 text-sm">Chat with AI & Text-to-Speech support</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg text-slate-800">Recent Activity</h3>
                <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded">Safe</span>
            </div>
            <div className="space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-50">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">🐶</div>
                    <div>
                        <p className="font-medium text-slate-800">Bella's Checkup</p>
                        <p className="text-xs text-slate-400">Scheduled for tomorrow</p>
                    </div>
                </div>
                 <div className="flex items-center gap-3 pb-3 border-b border-slate-50">
                    <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">🎾</div>
                    <div>
                        <p className="font-medium text-slate-800">Park Visit</p>
                        <p className="text-xs text-slate-400">Yesterday at 4:00 PM</p>
                    </div>
                </div>
            </div>
         </div>

         <div className="bg-slate-900 rounded-2xl p-6 text-slate-300 relative overflow-hidden">
             <div className="relative z-10">
                <h3 className="font-bold text-white text-lg mb-2">Stay Informed</h3>
                <p className="text-sm mb-4">Check the latest recalls and pet safety news instantly.</p>
                <button 
                  onClick={() => setView(AppView.NEWS)}
                  className="bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-100"
                >
                    View News Feed
                </button>
             </div>
             <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500 rounded-full blur-3xl opacity-20 transform translate-x-10 -translate-y-10"></div>
         </div>
      </div>
    </div>
  );
};