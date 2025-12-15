import React from 'react';
import { LoadingState, EditorProps } from '../types';

const Editor: React.FC<EditorProps> = ({ value, onChange, onGenerate, loadingState }) => {
  const isGenerating = loadingState === LoadingState.LOADING;

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
        <h2 className="font-semibold text-slate-700 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          Input Text
        </h2>
        <span className="text-xs text-slate-400 font-medium px-2 py-1 bg-slate-200 rounded">Markdown Supported</span>
      </div>
      
      <textarea
        className="flex-1 w-full p-4 resize-none outline-none text-slate-700 font-mono text-sm leading-relaxed"
        placeholder="Paste your rough draft here. The AI will clean, structure, and format it for WeChat..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={isGenerating}
      />

      <div className="p-4 border-t border-slate-100 bg-white">
        <button
          onClick={onGenerate}
          disabled={!value.trim() || isGenerating}
          className={`w-full py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-semibold transition-all shadow-md
            ${!value.trim() || isGenerating 
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-lg hover:translate-y-[-1px] active:translate-y-[1px]'
            }`}
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Thinking & Formatting...
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
              AI Magic Format
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Editor;
