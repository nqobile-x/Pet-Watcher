import React, { useState, useRef, useEffect } from 'react';
import { sendChatMessage, generateSpeech } from '../services/gemini';
import { Message } from '../types';

export const ChatAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'model', text: 'Hello! I am your AI Pet Assistant. Ask me anything about diet, training, or breeds.', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const responseText = await sendChatMessage(history, userMsg.text);
      
      const modelMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText || "I'm not sure how to answer that.",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        role: 'model', 
        text: "Sorry, I encountered an error. Please try again.", 
        timestamp: Date.now() 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const playTTS = async (text: string, id: string) => {
    if (isPlaying) return;
    setIsPlaying(id);
    
    try {
      const audioBuffer = await generateSpeech(text);
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
      const buffer = await audioContext.decodeAudioData(audioBuffer);
      const source = audioContext.createBufferSource();
      source.buffer = buffer;
      source.connect(audioContext.destination);
      source.onended = () => setIsPlaying(null);
      source.start();
    } catch (e) {
      console.error("TTS Error", e);
      setIsPlaying(null);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] md:h-screen bg-slate-50 relative">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md p-4 border-b border-slate-200 sticky top-0 z-10 flex items-center justify-center shadow-sm">
        <h2 className="font-bold text-slate-800">Pet Assistant</h2>
        <div className="w-2 h-2 bg-green-500 rounded-full ml-2 animate-pulse"></div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-28 md:pb-28 space-y-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} max-w-[85%] md:max-w-[75%]`}>
                 <div 
                    className={`p-5 rounded-2xl shadow-sm relative ${
                      msg.role === 'user' 
                        ? 'bg-teal-600 text-white rounded-br-sm' 
                        : 'bg-white text-slate-800 border border-slate-100 rounded-bl-sm'
                    }`}
                  >
                    <p className="whitespace-pre-wrap leading-relaxed text-[15px]">{msg.text}</p>
                  </div>
                  
                  {msg.role === 'model' && (
                    <button 
                      onClick={() => playTTS(msg.text, msg.id)}
                      disabled={isPlaying !== null}
                      className={`mt-2 ml-1 text-xs px-3 py-1 rounded-full border transition-all flex items-center gap-1.5 ${
                        isPlaying === msg.id 
                          ? 'bg-teal-50 border-teal-200 text-teal-600' 
                          : 'bg-white border-slate-200 text-slate-500 hover:border-teal-200 hover:text-teal-600'
                      }`}
                    >
                      {isPlaying === msg.id ? (
                        <>
                          <span className="flex gap-0.5">
                             <span className="w-0.5 h-2 bg-current animate-[sound_1s_infinite]"></span>
                             <span className="w-0.5 h-2 bg-current animate-[sound_1s_infinite_0.2s]"></span>
                             <span className="w-0.5 h-2 bg-current animate-[sound_1s_infinite_0.4s]"></span>
                          </span>
                          Playing...
                        </>
                      ) : (
                         <>🔊 Read Aloud</>
                      )}
                    </button>
                  )}
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white p-4 rounded-2xl rounded-bl-none border border-slate-200 shadow-sm flex gap-2 items-center">
                <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="absolute bottom-16 md:bottom-0 left-0 w-full p-4 md:p-6 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent">
        <div className="max-w-3xl mx-auto flex gap-3 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about diet, behavior, or health..."
            className="flex-1 p-4 pl-6 bg-white border border-slate-200 rounded-full focus:ring-4 focus:ring-teal-100 focus:border-teal-500 outline-none shadow-xl shadow-slate-200/50 transition-all text-slate-800 placeholder:text-slate-400"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="w-14 h-14 flex items-center justify-center bg-teal-600 text-white rounded-full hover:bg-teal-700 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all shadow-lg shadow-teal-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 ml-0.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};