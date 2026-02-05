import React from 'react';
import { AppView } from '../types';

interface DashboardProps {
  setView: (view: AppView) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">
            Good Morning <span className="text-teal-600">!</span> ☀️
          </h1>
          <p className="text-slate-500 text-lg">Your pet care overview for today.</p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-sm font-semibold text-slate-900">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {/* Feature Cards */}
        <div 
          onClick={() => setView(AppView.SYMPTOM_CHECKER)}
          className="group relative overflow-hidden bg-gradient-to-br from-violet-600 to-indigo-600 rounded-3xl p-8 text-white cursor-pointer shadow-xl shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-300"
        >
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">🩺</div>
            <h3 className="text-2xl font-bold mb-2">Check Symptoms</h3>
            <p className="text-indigo-100 font-medium">Deep analysis & advice</p>
          </div>
          <div className="absolute -bottom-4 -right-4 text-9xl opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-500">🐕</div>
        </div>

        <div 
           onClick={() => setView(AppView.VET_FINDER)}
           className="group relative overflow-hidden bg-gradient-to-br from-teal-500 to-emerald-600 rounded-3xl p-8 text-white cursor-pointer shadow-xl shadow-teal-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal-300"
        >
           <div className="relative z-10">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">📍</div>
            <h3 className="text-2xl font-bold mb-2">Find Services</h3>
            <p className="text-teal-100 font-medium">Vets, parks & stores</p>
          </div>
          <div className="absolute -bottom-4 -right-4 text-9xl opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-500">🗺️</div>
        </div>

        <div 
           onClick={() => setView(AppView.CHAT)}
           className="group relative overflow-hidden bg-gradient-to-br from-orange-400 to-rose-500 rounded-3xl p-8 text-white cursor-pointer shadow-xl shadow-orange-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-300"
        >
           <div className="relative z-10">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">💬</div>
            <h3 className="text-2xl font-bold mb-2">Ask Assistant</h3>
            <p className="text-orange-100 font-medium">Chat & Health Tips</p>
          </div>
          <div className="absolute -bottom-4 -right-4 text-9xl opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-500">🐈</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 p-8 shadow-lg shadow-slate-100">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-xl text-slate-800">Recent Activity</h3>
                <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full uppercase tracking-wide">All Good</span>
            </div>
            <div className="space-y-6">
                <div className="flex items-start gap-4 pb-6 border-b border-slate-50 last:border-0 last:pb-0">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-xl shadow-sm">🐶</div>
                    <div>
                        <h4 className="font-bold text-slate-800 text-lg">Bella's Annual Checkup</h4>
                        <p className="text-slate-500 text-sm mb-2">Scheduled for tomorrow at 2:00 PM</p>
                        <div className="flex gap-2">
                           <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-medium">Vet Visit</span>
                        </div>
                    </div>
                </div>
                 <div className="flex items-start gap-4 pb-6 border-b border-slate-50 last:border-0 last:pb-0">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-xl shadow-sm">🎾</div>
                    <div>
                        <h4 className="font-bold text-slate-800 text-lg">Afternoon Park Run</h4>
                        <p className="text-slate-500 text-sm mb-2">Yesterday at 4:30 PM</p>
                         <div className="flex gap-2">
                           <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-medium">Exercise</span>
                        </div>
                    </div>
                </div>
            </div>
         </div>

         <div className="bg-slate-900 rounded-3xl p-8 text-slate-300 relative overflow-hidden flex flex-col justify-between min-h-[300px] shadow-xl shadow-slate-200">
             <div className="relative z-10">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-4">📰</div>
                <h3 className="font-bold text-white text-2xl mb-2">Daily Digest</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Stay updated with the latest pet food recalls, health warnings, and heartwarming stories from around the globe.
                </p>
             </div>
             
             <div className="relative z-10">
                <button 
                  onClick={() => setView(AppView.NEWS)}
                  className="w-full bg-white text-slate-900 py-3 rounded-xl text-sm font-bold hover:bg-slate-100 transition-colors shadow-lg"
                >
                    Read Latest News
                </button>
             </div>

             {/* Abstract Shapes */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500 rounded-full blur-[80px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
             <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500 rounded-full blur-[60px] opacity-20 transform -translate-x-1/3 translate-y-1/3"></div>
         </div>
      </div>
    </div>
  );
};