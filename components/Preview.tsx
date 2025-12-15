import React, { useRef, useState } from 'react';
import { LoadingState, PreviewProps } from '../types';

const Preview: React.FC<PreviewProps> = ({ content, loadingState }) => {
  const previewRef = useRef<HTMLDivElement>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleCopyToClipboard = async () => {
    if (!previewRef.current || !content) return;

    try {
      // Create a ClipboardItem with text/html for rich text pasting (WeChat needs this)
      // and text/plain as fallback.
      const htmlBlob = new Blob([content], { type: 'text/html' });
      const textBlob = new Blob([previewRef.current.innerText], { type: 'text/plain' });
      
      const data = [new ClipboardItem({ 
        'text/html': htmlBlob,
        'text/plain': textBlob 
      })];

      await navigator.clipboard.write(data);
      
      setCopyStatus('success');
      setTimeout(() => setCopyStatus('idle'), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
      // Fallback for browsers that might not strictly support ClipboardItem writing
      try {
        await navigator.clipboard.writeText(content); // Copy HTML code as fallback
        setCopyStatus('success');
        setTimeout(() => setCopyStatus('idle'), 2000);
      } catch (e) {
        setCopyStatus('error');
        setTimeout(() => setCopyStatus('idle'), 2000);
      }
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
       <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
        <h2 className="font-semibold text-slate-700 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
          WeChat Preview
        </h2>
        <button
          onClick={handleCopyToClipboard}
          disabled={!content}
          className={`text-xs font-medium px-3 py-1.5 rounded-md border transition-colors flex items-center gap-1.5
            ${copyStatus === 'success' 
              ? 'bg-emerald-100 text-emerald-700 border-emerald-200' 
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {copyStatus === 'success' ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              Copied!
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              Copy to WeChat
            </>
          )}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto bg-slate-100 p-4 md:p-8">
        <div 
          className="mx-auto max-w-[375px] bg-white min-h-[600px] shadow-xl rounded-none md:rounded-2xl overflow-hidden"
          style={{ width: '375px' }} // Simulate Mobile Width
        >
            {/* Fake WeChat Header */}
           <div className="h-12 bg-slate-50 border-b border-slate-100 flex items-center px-4 justify-between">
              <div className="text-slate-400 cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
              </div>
              <div className="text-sm font-semibold text-slate-700">Article Preview</div>
              <div className="text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
              </div>
           </div>

           {/* Content Area */}
           <div className="p-4 bg-white min-h-[500px]">
              {loadingState === LoadingState.LOADING && (
                <div className="flex flex-col items-center justify-center h-64 text-slate-400 gap-3">
                  <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-sm">Formatting your content...</p>
                </div>
              )}

              {loadingState === LoadingState.IDLE && !content && (
                 <div className="flex flex-col items-center justify-center h-64 text-slate-300 gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                    <p className="text-sm">Preview will appear here</p>
                 </div>
              )}
              
              {content && (
                <div 
                  ref={previewRef}
                  className="wechat-content"
                  dangerouslySetInnerHTML={{ __html: content }} 
                />
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Preview;
