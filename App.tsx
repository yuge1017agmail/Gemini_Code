import React, { useState, useCallback } from 'react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { generateFormattedArticle } from './services/geminiService';
import { LoadingState } from './types';

function App() {
  const [inputText, setInputText] = useState<string>('');
  const [outputText, setOutputText] = useState<string>('');
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!inputText.trim()) return;

    setLoadingState(LoadingState.LOADING);
    setErrorMessage(null);

    try {
      const formattedHtml = await generateFormattedArticle(inputText);
      setOutputText(formattedHtml);
      setLoadingState(LoadingState.SUCCESS);
    } catch (error: any) {
      setLoadingState(LoadingState.ERROR);
      setErrorMessage(error.message || "Something went wrong during generation.");
    }
  }, [inputText]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-[1600px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
            <h1 className="font-bold text-lg md:text-xl tracking-tight text-slate-800">WeChat Formatter <span className="text-emerald-500 font-normal">AI</span></h1>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://mp.weixin.qq.com/" target="_blank" rel="noreferrer" className="text-sm text-slate-500 hover:text-emerald-600 font-medium hidden md:block">
              WeChat Official Platform
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-slate-50 p-4 md:p-6 overflow-hidden">
        <div className="max-w-[1600px] mx-auto h-[calc(100vh-7rem)] flex flex-col md:flex-row gap-4 md:gap-6">
          
          {/* Left: Input */}
          <section className="flex-1 h-1/2 md:h-full min-h-[300px]">
            <Editor 
              value={inputText}
              onChange={setInputText}
              onGenerate={handleGenerate}
              loadingState={loadingState}
            />
          </section>

          {/* Right: Preview */}
          <section className="flex-1 h-1/2 md:h-full min-h-[300px]">
             {errorMessage ? (
               <div className="h-full bg-white rounded-xl shadow-sm border border-red-100 p-8 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">Generation Failed</h3>
                  <p className="text-slate-600 max-w-md">{errorMessage}</p>
                  <button 
                    onClick={() => setErrorMessage(null)}
                    className="mt-6 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium text-sm"
                  >
                    Try Again
                  </button>
               </div>
             ) : (
               <Preview 
                 content={outputText}
                 loadingState={loadingState}
               />
             )}
          </section>

        </div>
      </main>
    </div>
  );
}

export default App;
