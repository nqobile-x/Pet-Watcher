import React, { useState, useRef } from 'react';
import { analyzeSymptomsDeeply, transcribeAudio, generateQuickTitle } from '../services/gemini';

export const SymptomChecker: React.FC = () => {
  const [input, setInput] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [quickTitle, setQuickTitle] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        await handleTranscribe(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Microphone access denied or not available.");
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleTranscribe = async (audioBlob: Blob) => {
    setIsTranscribing(true);
    try {
      const text = await transcribeAudio(audioBlob);
      setInput(prev => prev + (prev ? ' ' : '') + text);
    } catch (error) {
      alert("Failed to transcribe audio.");
    } finally {
      setIsTranscribing(false);
    }
  };

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setIsAnalyzing(true);
    setAnalysis(null);
    setQuickTitle(null);

    try {
      const [title, result] = await Promise.all([
        generateQuickTitle(input),
        analyzeSymptomsDeeply(input)
      ]);
      setQuickTitle(title);
      setAnalysis(result);
    } catch (error) {
      setAnalysis("An error occurred during analysis.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Symptom Analyzer</h2>
        <p className="text-slate-500 text-lg">Use AI Thinking Mode to analyze your pet's health.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 p-6 md:p-8 mb-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-purple-500"></div>
        
        <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">Describe Symptoms</label>
        
        <div className="relative mb-6 group">
          <textarea
            className="w-full p-5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none min-h-[160px] resize-y transition-all text-slate-700 text-lg placeholder-slate-400 leading-relaxed"
            placeholder="E.g., My dog has been lethargic since this morning and refused to eat breakfast. He is usually very active..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isAnalyzing || isTranscribing}
          />
          <div className="absolute bottom-4 right-4 text-xs text-slate-400 font-medium bg-white px-2 py-1 rounded-md shadow-sm border border-slate-100">
            {input.length} chars
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <button
            onClick={isRecording ? handleStopRecording : handleStartRecording}
            className={`flex items-center gap-3 px-6 py-3 rounded-xl font-bold transition-all w-full sm:w-auto justify-center ${
              isRecording 
                ? 'bg-red-50 text-red-600 ring-2 ring-red-100 animate-pulse' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
            disabled={isAnalyzing || isTranscribing}
          >
            {isRecording ? (
              <>
                <div className="w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                Stop Recording
              </>
            ) : (
              <>
                <span className="text-xl">🎙️</span>
                {isTranscribing ? 'Transcribing...' : 'Record Audio'}
              </>
            )}
          </button>

          <button
            onClick={handleAnalyze}
            disabled={!input.trim() || isAnalyzing || isTranscribing}
            className="w-full sm:w-auto px-8 py-3 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-teal-200 hover:shadow-xl hover:shadow-teal-300 transition-all flex items-center justify-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                Analyze Now ✨
              </>
            )}
          </button>
        </div>
      </div>

      {quickTitle && (
        <div className="mb-6 animate-fade-in-up">
           <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-full shadow-sm">
            <span className="text-teal-500">●</span> {quickTitle}
           </span>
        </div>
      )}

      {analysis && (
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden animate-fade-in-up ring-1 ring-slate-900/5">
          <div className="bg-gradient-to-r from-slate-50 to-white px-8 py-6 border-b border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center text-2xl text-teal-600">🧠</div>
            <div>
                <h3 className="font-bold text-slate-900 text-lg">Analysis Report</h3>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Generated by Gemini 3 Pro</p>
            </div>
          </div>
          <div className="p-8 prose prose-slate max-w-none prose-headings:text-slate-800 prose-p:text-slate-600 prose-strong:text-teal-700">
            <div className="whitespace-pre-wrap">{analysis}</div>
          </div>
          <div className="px-8 py-4 bg-amber-50 border-t border-amber-100 text-sm text-amber-800 flex items-center gap-3">
             <span className="text-xl">⚠️</span>
             <strong>Disclaimer:</strong> This is an AI-generated assessment. Always consult a licensed veterinarian for medical emergencies.
          </div>
        </div>
      )}
    </div>
  );
};