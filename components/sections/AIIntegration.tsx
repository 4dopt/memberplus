
import React, { useState } from 'react';
import { Sparkles, MessageSquare, Wand2, RefreshCcw } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

export const AIIntegration: React.FC = () => {
  const [prompt, setPrompt] = useState('Write a polite invitation for the upcoming Member-Guest Invitational tournament next month.');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const generateContent = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction: 'You are the General Manager of a prestigious, world-class private golf club. Your tone is sophisticated, welcoming, and slightly modern. Use refined vocabulary.',
          temperature: 0.7,
        }
      });
      setResponse(result.text || 'Failed to generate response.');
    } catch (err) {
      setResponse('Error: Please ensure API_KEY is configured in the environment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 animate-fadeIn">
      <div className="bg-luxe-50 border border-luxe-200 p-8 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-luxe-500 rounded-lg flex items-center justify-center text-white shadow-lg">
            <Sparkles size={24} />
          </div>
          <div>
            <h3 className="text-xl font-display font-bold text-neutral-900 tracking-tight">AI Membership Assistant</h3>
            <p className="text-sm font-medium text-luxe-700">Drafting communications with the perfect club voice.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-luxe-800 uppercase tracking-[0.15em] mb-3">Generation Objective</label>
            <div className="flex flex-col sm:flex-row gap-4">
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="flex-1 bg-white border border-luxe-200 rounded-xl p-4 text-sm font-medium focus:ring-4 focus:ring-luxe-500/10 outline-none min-h-[100px] shadow-subtle"
                placeholder="What should the assistant write?"
              />
              <button 
                onClick={generateContent}
                disabled={loading}
                className="bg-forest-500 hover:bg-forest-600 text-white px-8 rounded-xl flex flex-col items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 shadow-medium"
              >
                {loading ? <RefreshCcw className="animate-spin" /> : <Wand2 />}
                <span className="text-xs font-bold uppercase tracking-wider">Generate</span>
              </button>
            </div>
          </div>

          {response && (
            <div className="animate-fadeIn">
              <label className="block text-xs font-bold text-luxe-800 uppercase tracking-[0.15em] mb-3">Proposed Content</label>
              <div className="bg-white border border-luxe-100 rounded-xl p-8 shadow-medium relative group">
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 bg-neutral-50 rounded-lg hover:bg-neutral-100 text-neutral-500"><MessageSquare size={16} /></button>
                </div>
                <div className="font-sans italic text-neutral-800 leading-relaxed whitespace-pre-wrap text-base">
                  {response}
                </div>
                <div className="mt-8 flex flex-wrap justify-end gap-3">
                   <button className="text-xs font-bold text-neutral-400 hover:text-neutral-600 px-4">Discard</button>
                   <button className="text-xs font-bold text-luxe-600 bg-luxe-100 px-4 py-3 rounded-lg hover:bg-luxe-200 transition-colors uppercase tracking-wider">Apply Tone Polish</button>
                   <button className="text-xs font-bold text-white bg-forest-500 px-6 py-3 rounded-lg shadow-subtle hover:bg-forest-600 transition-colors uppercase tracking-widest">Approve & Send</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white border border-neutral-100 rounded-xl shadow-subtle hover:border-forest-200 cursor-default">
           <h4 className="text-sm font-bold text-neutral-900 mb-2 flex items-center gap-2">
             <span className="w-2 h-2 bg-luxe-500 rounded-full"></span>
             Heritage Tone
           </h4>
           <p className="text-xs text-neutral-500 font-medium leading-relaxed">Focuses on history, prestige, and classical golfing values. Ideal for long-term equity members.</p>
        </div>
        <div className="p-6 bg-white border border-neutral-100 rounded-xl shadow-subtle hover:border-forest-200 cursor-default">
           <h4 className="text-sm font-bold text-neutral-900 mb-2 flex items-center gap-2">
             <span className="w-2 h-2 bg-forest-500 rounded-full"></span>
             Executive Tone
           </h4>
           <p className="text-xs text-neutral-500 font-medium leading-relaxed">Concise, professional, and efficient. Perfect for business-focused corporate memberships.</p>
        </div>
        <div className="p-6 bg-white border border-neutral-100 rounded-xl shadow-subtle hover:border-forest-200 cursor-default">
           <h4 className="text-sm font-bold text-neutral-900 mb-2 flex items-center gap-2">
             <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
             Lifestyle Tone
           </h4>
           <p className="text-xs text-neutral-500 font-medium leading-relaxed">Casual, vibrant, and event-focused. Best for social and junior member announcements.</p>
        </div>
      </div>
    </div>
  );
};
