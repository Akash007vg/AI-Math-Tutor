
import React, { useState, useEffect, useRef } from 'react';
import type { Message } from './types';
import { Sender } from './types';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import { generateTutorResponse } from './services/geminiService';

const App: React.FC = () => {
  const [chatHistory, setChatHistory] = useState<Message[]>([
    {
      id: 'initial',
      sender: Sender.Tutor,
      text: "Hello! I'm Euler, your Socratic math tutor. Please upload a photo of a math problem or ask me a question, and I'll guide you through the first step.",
    },
  ]);
  const [userInput, setUserInput] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [useProModel, setUseProModel] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isLoading]);

  useEffect(() => {
    if (imageFile) {
      const url = URL.createObjectURL(imageFile);
      setImagePreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setImagePreviewUrl(null);
    }
  }, [imageFile]);

  const handleSendMessage = async () => {
    if (!userInput.trim() && !imageFile) return;
    
    const userMessageText = userInput.trim() || 'Here is the problem.';
    
    const userMessage: Message = {
      id: Date.now().toString(),
      sender: Sender.User,
      text: userMessageText,
      imagePreview: imagePreviewUrl ?? undefined,
    };

    setChatHistory((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const currentInput = userInput;
    const currentImageFile = imageFile;

    setUserInput('');
    setImageFile(null);

    try {
      const tutorResponseText = await generateTutorResponse(
        chatHistory,
        currentInput,
        currentImageFile,
        useProModel
      );
      
      const tutorMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: Sender.Tutor,
        text: tutorResponseText,
      };

      setChatHistory((prev) => [...prev, tutorMessage]);
    } catch (error) {
        console.error("Failed to get response from tutor:", error);
        const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            sender: Sender.Tutor,
            text: "Sorry, I'm having trouble connecting right now. Please check your API key and try again.",
        };
        setChatHistory((prev) => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen font-sans">
        <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 p-4 text-center sticky top-0 z-10">
            <h1 className="text-xl font-bold text-slate-800">Socratic Math Tutor</h1>
            <p className="text-sm text-slate-500">with Euler</p>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:px-8">
            <div className="max-w-3xl mx-auto">
                {chatHistory.map((msg) => (
                    <ChatMessage key={msg.id} message={msg} />
                ))}
                {isLoading && (
                    <ChatMessage message={{id: 'loading', sender: Sender.Tutor, text: 'loading...'}} />
                )}
                <div ref={chatEndRef} />
            </div>
        </main>

        <footer className="sticky bottom-0">
            <ChatInput 
                userInput={userInput}
                setUserInput={setUserInput}
                imageFile={imageFile}
                setImageFile={setImageFile}
                useProModel={useProModel}
                setUseProModel={setUseProModel}
                isSending={isLoading}
                onSend={handleSendMessage}
                imagePreviewUrl={imagePreviewUrl}
            />
        </footer>
    </div>
  );
};

export default App;
