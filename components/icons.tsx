
import React from 'react';

export const BrainCircuitIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5a3 3 0 1 0-5.993.129" /><path d="M12 5a3 3 0 1 0 5.993.129" /><path d="M12 5a3 3 0 1 0-5.993-.129" /><path d="M12 5a3 3 0 1 0 5.993-.129" /><path d="M12 15a3 3 0 1 0-5.993.129" /><path d="M12 15a3 3 0 1 0 5.993.129" /><path d="M12 15a3 3 0 1 0-5.993-.129" /><path d="M12 15a3 3 0 1 0 5.993-.129" /><path d="M20 12a3 3 0 1 0-5.993.129" /><path d="M20 12a3 3 0 1 0-5.993-.129" /><path d="M4 12a3 3 0 1 0 5.993.129" /><path d="M4 12a3 3 0 1 0 5.993-.129" /><path d="M12 5v2" /><path d="M12 17v2" /><path d="M17 12h2" /><path d="M5 12H3" /><path d="M12 13V9" />
  </svg>
);

export const SendIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

export const PaperclipIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.59a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
  </svg>
);

export const LoadingDots = () => (
    <div className="flex space-x-2">
        <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse"></div>
    </div>
);
