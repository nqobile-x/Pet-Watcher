import React, { useState, useEffect } from 'react';
import { searchPetNews } from '../services/gemini';
import { GroundingChunk } from '../types';

export const NewsFeed: React.FC = () => {
  const [news, setNews] = useState<{text: string, chunks?: GroundingChunk[]} | null>(null);
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Initial fetch on mount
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
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
           <h2 className="text-2xl font-bold text-slate-800">Pet Health News & Recalls</h2>
           <p className="text-slate-500 text-sm">Real-time updates via Google Search Grounding</p>
        </div>
        <button 
            onClick={handleRefresh}
            disabled={loading}
            className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium"
        >
            {loading ? 'Refreshing...' : '🔄 Refresh News'}
        </button>
      </div>

      {loading && !news && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
            <div className="h-40 bg-slate-200 rounded-xl"></div>
            <div className="h-40 bg-slate-200 rounded-xl"></div>
            <div className="h-40 bg-slate-200 rounded-xl"></div>
        </div>
      )}

      {news && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-lg text-slate-800 mb-4 border-b pb-2">Latest Summary</h3>
                <div className="prose prose-slate max-w-none">
                    <p className="whitespace-pre-wrap">{news.text}</p>
                </div>
            </div>

            <div className="lg:col-span-1 flex flex-col gap-4">
                <h3 className="font-bold text-lg text-slate-800">Sources</h3>
                {news.chunks?.filter(c => c.web).map((chunk, i) => (
                    <a 
                        key={i} 
                        href={chunk.web?.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="block bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-teal-300 transition-all group"
                    >
                        <h4 className="font-bold text-teal-700 text-sm mb-1 group-hover:underline line-clamp-2">
                            {chunk.web?.title}
                        </h4>
                        <p className="text-xs text-slate-400 truncate">{chunk.web?.uri}</p>
                    </a>
                ))}
                {(!news.chunks || news.chunks.length === 0) && (
                    <div className="text-slate-400 text-sm italic">No direct sources linked.</div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};