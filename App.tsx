import React, { useState } from 'react';
import ChatPanel from './components/ChatPanel';
import BrowserView from './components/BrowserView';
import type { Message } from './types';
import { sendMessageToAI } from './services/geminiService';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: "Hello! I am Aczen, your AI Web Explorer. How can I help you today?",
      sources: [] 
    },
  ]);
  const [chatInput, setChatInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [viewUrl, setViewUrl] = useState<string>('');
  
  const handleSendMessage = async () => {
    if (!chatInput.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text: chatInput };
    setMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsLoading(true);

    try {
      const { text, sources } = await sendMessageToAI(chatInput, messages);
      const modelMessage: Message = { role: 'model', text, sources };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error('Error sending message to AI:', error);
      const errorMessage: Message = { role: 'model', text: 'Sorry, I encountered an error. Please try again.', sources: [] };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewSource = (url: string) => {
    setViewUrl(url);
  };

  const handleCloseBrowser = () => {
    setViewUrl('');
  };

  return (
    <div className="flex h-screen font-sans bg-gray-900 text-white overflow-hidden">
      <div className={`transition-all duration-300 ${viewUrl ? 'w-1/2' : 'w-full'}`}>
        <ChatPanel 
          messages={messages}
          chatInput={chatInput}
          setChatInput={setChatInput}
          handleSendMessage={handleSendMessage}
          isLoading={isLoading}
          onViewSource={handleViewSource}
        />
      </div>
      {viewUrl && (
        <div className="w-1/2 border-l-2 border-gray-700">
          <BrowserView 
            url={viewUrl} 
            onClose={handleCloseBrowser} 
          />
        </div>
      )}
    </div>
  );
};

export default App;