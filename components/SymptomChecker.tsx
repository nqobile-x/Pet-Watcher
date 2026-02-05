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
      // Parallel execution: Fast title generation vs Deep Thinking analysis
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
    <div className="max-w-3xl mx-auto p-4 md:p-8">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Deep Symptom Analyzer</h2>
        <p className="text-slate-500 mb-6">
          Describe your pet's symptoms or behavior. We use Gemini's <span className="font-semibold text-purple-600">Thinking Mode</span> for a thorough analysis.
        </p>

        <div className="relative">
          <textarea
            className="w-full p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none min-h-[150px] resize-y mb-4"
            placeholder="e.g., My dog is lethargic and not eating his usual food..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isAnalyzing || isTranscribing}
          />
          
          <div className="flex gap-4 items-center">
            <button
              onClick={isRecording ? handleStopRecording : handleStartRecording}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-colors ${
                isRecording 
                  ? 'bg-red-100 text-red-600 animate-pulse border border-red-200' 
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
              disabled={isAnalyzing || isTranscribing}
            >
              {isRecording ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-red-600"></span>
                  Stop Recording
                </>
              ) : (
                <>
                  <span>🎤</span>
                  {isTranscribing ? 'Transcribing...' : 'Record Audio'}
                </>
              )}
            </button>

            <button
              onClick={handleAnalyze}
              disabled={!input.trim() || isAnalyzing || isTranscribing}
              className="ml-auto px-6 py-2 bg-teal-600 text-white rounded-full font-semibold hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-teal-100 transition-all"
            >
              {isAnalyzing ? 'Thinking Deeply...' : 'Analyze Symptoms'}
            </button>
          </div>
        </div>
      </div>

      {quickTitle && (
        <div className="mb-4">
           <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full">
            Subject: {quickTitle}
           </span>
        </div>
      )}

      {analysis && (
        <div className="bg-white rounded-2xl shadow-lg border border-teal-100 overflow-hidden animate-fade-in">
          <div className="bg-teal-50 px-6 py-4 border-b border-teal-100 flex items-center gap-2">
            <span className="text-2xl">🧠</span>
            <h3 className="font-bold text-teal-900">AI Analysis Report</h3>
          </div>
          <div className="p-6 prose prose-slate max-w-none">
            <div className="whitespace-pre-wrap">{analysis}</div>
          </div>
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 text-xs text-slate-500">
             Disclaimer: AI advice is for informational purposes only. Always consult a veterinarian for medical emergencies.
          </div>
        </div>
      )}
    </div>
  );
};