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
    <div className="max-w-4xl mx-auto p-4 md:p-8 h-full flex flex-col">
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Find Nearby Services</h2>
          <p className="text-slate-500">Powered by Google Maps Grounding</p>
        </div>
        
        {locationStatus === 'idle' || locationStatus === 'error' ? (
          <button 
            onClick={getLocation}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm flex items-center gap-2"
          >
            📍 Enable Location
          </button>
        ) : locationStatus === 'locating' ? (
          <span className="text-slate-400">Locating...</span>
        ) : (
          <span className="text-green-600 font-medium flex items-center gap-1">
            ✓ Location Active
          </span>
        )}
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <select 
            value={searchType}
            onChange={(e) => setSearchType(e.target.value)}
            className="p-3 border border-slate-300 rounded-lg flex-grow focus:ring-2 focus:ring-teal-500 outline-none"
          >
            <option value="Veterinarian">Veterinarians</option>
            <option value="Pet Park">Dog Parks</option>
            <option value="Pet Store">Pet Stores</option>
            <option value="Emergency Vet">Emergency Animal Hospital</option>
          </select>
          <button 
            onClick={handleSearch}
            disabled={!coords || loading}
            className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
          >
            {loading ? 'Searching...' : 'Search Map'}
          </button>
        </div>
        {!coords && locationStatus === 'idle' && (
            <p className="text-sm text-amber-600 mt-2">Please enable location to search nearby places.</p>
        )}
      </div>

      {results && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <h3 className="font-bold text-lg mb-4 text-slate-800">AI Summary</h3>
             <div className="prose prose-sm text-slate-600 whitespace-pre-wrap">
                {results.text}
             </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-lg text-slate-800">Map Results</h3>
            {results.chunks?.filter(c => c.maps).map((chunk, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <h4 className="font-bold text-teal-700 mb-1">{chunk.maps?.title}</h4>
                    {chunk.maps?.placeAnswerSources?.[0]?.reviewSnippets?.[0] && (
                        <p className="text-sm text-slate-500 italic mb-3">
                            "{chunk.maps.placeAnswerSources[0].reviewSnippets[0].content}"
                        </p>
                    )}
                    <a 
                        href={chunk.maps?.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center text-sm font-medium text-blue-600 hover:underline"
                    >
                        View on Google Maps &rarr;
                    </a>
                </div>
            ))}
            {(!results.chunks || results.chunks.length === 0) && (
                <div className="text-slate-400 italic">No specific map locations returned.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};