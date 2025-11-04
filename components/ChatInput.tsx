
import React, { useRef } from 'react';
import { BrainCircuitIcon, PaperclipIcon, SendIcon } from './icons';

interface ChatInputProps {
  userInput: string;
  setUserInput: (text: string) => void;
  imageFile: File | null;
  setImageFile: (file: File | null) => void;
  useProModel: boolean;
  setUseProModel: (usePro: boolean) => void;
  isSending: boolean;
  onSend: () => void;
  imagePreviewUrl: string | null;
}

const ChatInput: React.FC<ChatInputProps> = ({
  userInput,
  setUserInput,
  // FIX: Added `imageFile` to the destructured props. It was missing, causing a reference error.
  imageFile,
  setImageFile,
  useProModel,
  setUseProModel,
  isSending,
  onSend,
  imagePreviewUrl,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setImageFile(event.target.files[0]);
    }
  };
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if(!isSending) onSend();
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm p-4 border-t border-slate-200">
      <div className="max-w-3xl mx-auto">
        {imagePreviewUrl && (
          <div className="mb-2 relative w-24 h-24">
            <img src={imagePreviewUrl} alt="Preview" className="rounded-lg w-full h-full object-cover" />
            <button
              onClick={() => setImageFile(null)}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
            >
              &times;
            </button>
          </div>
        )}
        <div className="flex items-center bg-slate-100 rounded-xl p-2">
          <textarea
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your question or describe your problem..."
            className="flex-grow bg-transparent focus:outline-none resize-none p-2"
            rows={1}
            disabled={isSending}
          />
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/*"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-slate-500 hover:text-sky-600 disabled:opacity-50"
            disabled={isSending}
          >
            <PaperclipIcon className="w-6 h-6" />
          </button>
          <button
            onClick={onSend}
            className="p-2 text-white bg-sky-500 rounded-full hover:bg-sky-600 disabled:bg-sky-300 transition-colors"
            disabled={isSending || (!userInput.trim() && !imageFile)}
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </div>
        <div className="flex items-center justify-center mt-3">
          <label htmlFor="thinking-mode" className="flex items-center cursor-pointer">
            <div className="relative">
              <input 
                id="thinking-mode" 
                type="checkbox" 
                className="sr-only" 
                checked={useProModel}
                onChange={(e) => setUseProModel(e.target.checked)}
              />
              <div className="block bg-slate-300 w-14 h-8 rounded-full"></div>
              <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${useProModel ? 'transform translate-x-6 bg-sky-500' : ''}`}></div>
            </div>
            <div className="ml-3 text-slate-600 text-sm font-medium flex items-center">
              <BrainCircuitIcon className={`w-5 h-5 mr-2 ${useProModel ? 'text-sky-600' : 'text-slate-400'}`} />
              Thinking Mode <span className="text-xs text-slate-500 ml-1">(for complex problems)</span>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
