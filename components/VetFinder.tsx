import React, { useState } from 'react';
import { findNearbyPlaces } from '../services/gemini';
import { GroundingChunk } from '../types';

export const VetFinder: React.FC = () => {
  const [locationStatus, setLocationStatus] = useState<'idle' | 'locating' | 'found' | 'error'>('idle');
  const [coords, setCoords] = useState<{lat: number, lng: number} | null>(null);
  const [results, setResults] = useState<{text: string, chunks?: GroundingChunk[]} | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchType, setSearchType] = useState('Veterinarian');

  const getLocation = () => {
    setLocationStatus('locating');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setLocationStatus('found');
      },
      (error) => {
        console.error(error);
        setLocationStatus('error');
      }
    );
  };

  const handleSearch = async () => {
    if (!coords) return;
    setLoading(true);
    const query = `Find top rated ${searchType}s near me. Provide a list with ratings.`;
    const response = await findNearbyPlaces(query, coords.lat, coords.lng);
    setResults({
        text: response.text,
        chunks: response.groundingMetadata?.groundingChunks
    });
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-10 h-full flex flex-col">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Nearby Services</h2>
          <p className="text-slate-500">Find the best care in your area using Maps data.</p>
        </div>
        
        {locationStatus === 'idle' || locationStatus === 'error' ? (
          <button 
            onClick={getLocation}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 flex items-center gap-2 font-semibold transition-all hover:-translate-y-0.5"
          >
            📍 Enable Location
          </button>
        ) : locationStatus === 'locating' ? (
          <span className="px-4 py-2 bg-slate-100 rounded-lg text-slate-500 animate-pulse">Finding you...</span>
        ) : (
          <span className="px-4 py-2 bg-green-50 text-green-700 border border-green-100 rounded-lg font-bold flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Location Active
          </span>
        )}
      </div>

      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm mb-8 flex flex-col sm:flex-row gap-2">
         <div className="relative flex-grow">
            <select 
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="w-full p-4 pl-12 bg-slate-50 border-0 rounded-xl appearance-none font-medium text-slate-700 focus:ring-2 focus:ring-teal-500 cursor-pointer hover:bg-slate-100 transition-colors"
            >
                <option value="Veterinarian">Veterinarians</option>
                <option value="Pet Park">Dog Parks</option>
                <option value="Pet Store">Pet Stores</option>
                <option value="Emergency Vet">Emergency Animal Hospitals</option>
            </select>
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">🔍</span>
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">▼</span>
         </div>
          <button 
            onClick={handleSearch}
            disabled={!coords || loading}
            className="px-8 py-4 bg-teal-600 text-white rounded-xl hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed font-bold shadow-md transition-all whitespace-nowrap"
          >
            {loading ? 'Searching...' : 'Search Map'}
          </button>
      </div>
      
      {!coords && locationStatus === 'idle' && (
         <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
            <div className="text-6xl mb-4 opacity-50">🗺️</div>
            <p className="text-slate-500 font-medium">Please enable location services to start searching.</p>
         </div>
      )}

      {results && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-lg h-fit">
             <div className="flex items-center gap-3 mb-6">
                 <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 text-xl">🤖</div>
                 <h3 className="font-bold text-xl text-slate-800">AI Insights</h3>
             </div>
             <div className="prose prose-slate text-slate-600 whitespace-pre-wrap leading-relaxed">
                {results.text}
             </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-bold text-lg text-slate-800 ml-1">Top Results</h3>
            {results.chunks?.filter(c => c.maps).map((chunk, idx) => (
                <div key={idx} className="group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:border-teal-100 transition-all duration-300">
                    <div className="flex justify-between items-start">
                        <div className="flex-1">
                            <h4 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">{chunk.maps?.title}</h4>
                            {chunk.maps?.placeAnswerSources?.[0]?.reviewSnippets?.[0] && (
                                <p className="text-sm text-slate-500 italic mb-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
                                    "{chunk.maps.placeAnswerSources[0].reviewSnippets[0].content}"
                                </p>
                            )}
                        </div>
                         <a 
                            href={chunk.maps?.uri} 
                            target="_blank" 
                            rel="noreferrer"
                            className="ml-4 w-10 h-10 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center hover:bg-teal-50 hover:text-teal-600 transition-colors flex-shrink-0"
                        >
                            ↗
                        </a>
                    </div>
                   
                    <a 
                        href={chunk.maps?.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center text-sm font-bold text-teal-600 hover:text-teal-800 transition-colors"
                    >
                        View Details on Maps
                    </a>
                </div>
            ))}
            {(!results.chunks || results.chunks.length === 0) && (
                <div className="text-slate-400 italic text-center py-10">No specific map locations found.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};