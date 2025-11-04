
import React from 'react';
import type { Message } from '../types';
import { Sender } from '../types';
import { LoadingDots } from './icons';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isTutor = message.sender === Sender.Tutor;

  return (
    <div className={`flex items-start gap-4 my-4 ${isTutor ? '' : 'flex-row-reverse'}`}>
      <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center ${isTutor ? 'bg-sky-500 text-white' : 'bg-slate-300 text-slate-700'}`}>
        {isTutor ? 'E' : 'U'}
      </div>
      <div className={`p-4 rounded-xl max-w-lg ${isTutor ? 'bg-white shadow-md' : 'bg-sky-100'}`}>
        {message.imagePreview && (
          <img src={message.imagePreview} alt="Problem" className="rounded-lg mb-2 max-h-60" />
        )}
        {message.text === 'loading...' ? (
          <LoadingDots />
        ) : (
          <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{__html: message.text.replace(/\n/g, '<br />')}} />
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
