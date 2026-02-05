import React, { useState, useEffect } from 'react';
import { searchPetNews } from '../services/gemini';
import { GroundingChunk } from '../types';

export const NewsFeed: React.FC = () => {
  const [news, setNews] = useState<{text: string, chunks?: GroundingChunk[]} | null>(null);
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (!initialized) {
        handleRefresh();
        setInitialized(true);
    }
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRefresh = async () => {
    setLoading(true);
    const result = await searchPetNews("What are the latest important pet food recalls and pet health news this week?");
    setNews({
        text: result.text,
        chunks: result.groundingMetadata?.groundingChunks
    });
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
        <div>
           <h2 className="text-3xl font-bold text-slate-900 mb-2">Pet Health News</h2>
           <p className="text-slate-500">Curated updates on recalls and safety alerts.</p>
        </div>
        <button 
            onClick={handleRefresh}
            disabled={loading}
            className="px-6 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all text-sm font-bold shadow-lg shadow-slate-200 active:scale-95"
        >
            {loading ? 'Refreshing...' : '🔄 Refresh Feed'}
        </button>
      </div>

      {loading && !news && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
            <div className="h-64 bg-slate-200 rounded-3xl col-span-2"></div>
            <div className="h-64 bg-slate-200 rounded-3xl"></div>
            <div className="h-40 bg-slate-200 rounded-3xl"></div>
            <div className="h-40 bg-slate-200 rounded-3xl"></div>
            <div className="h-40 bg-slate-200 rounded-3xl"></div>
        </div>
      )}

      {news && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50">
                <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-100">
                    <span className="text-3xl">📢</span>
                    <h3 className="font-bold text-2xl text-slate-900">Weekly Summary</h3>
                </div>
                <div className="prose prose-slate max-w-none prose-lg text-slate-600 prose-headings:font-bold prose-a:text-teal-600">
                    <p className="whitespace-pre-wrap leading-relaxed">{news.text}</p>
                </div>
            </div>

            <div className="lg:col-span-1 space-y-6">
                <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                    <span className="w-1 h-6 bg-teal-500 rounded-full"></span>
                    Sources & Links
                </h3>
                {news.chunks?.filter(c => c.web).map((chunk, i) => (
                    <a 
                        key={i} 
                        href={chunk.web?.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="block group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <h4 className="font-bold text-slate-800 text-base mb-2 group-hover:text-teal-600 line-clamp-2 transition-colors">
                            {chunk.web?.title}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                            <span className="bg-slate-50 px-2 py-1 rounded-md border border-slate-100 font-medium truncate max-w-[200px]">{new URL(chunk.web?.uri || '').hostname}</span>
                            <span>↗</span>
                        </div>
                    </a>
                ))}
                {(!news.chunks || news.chunks.length === 0) && (
                    <div className="p-6 bg-slate-50 rounded-2xl text-center text-slate-400 text-sm">No direct sources available.</div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};