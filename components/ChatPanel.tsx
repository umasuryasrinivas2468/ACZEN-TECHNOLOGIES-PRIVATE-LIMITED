import React, { useEffect, useRef } from 'react';
import type { Message } from '../types';
import { PaperAirplaneIcon, SparklesIcon, LinkIcon } from './Icons';

interface ChatPanelProps {
  messages: Message[];
  chatInput: string;
  setChatInput: (value: string) => void;
  handleSendMessage: () => void;
  isLoading: boolean;
  onViewSource: (url: string) => void;
}

const ChatPanel: React.FC<ChatPanelProps> = ({ messages, chatInput, setChatInput, handleSendMessage, isLoading, onViewSource }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);
  
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto w-full p-4">
      <div className="flex items-center mb-4 pb-4 border-b border-gray-700">
        <SparklesIcon />
        <h1 className="text-xl font-bold ml-2">Aczen</h1>
      </div>
      <div className="flex-1 overflow-y-auto mb-4 pr-2">
        <div className="flex flex-col space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-prose rounded-lg p-4 text-white ${msg.role === 'user' ? 'bg-blue-600' : 'bg-gray-700'}`}>
                <p className="whitespace-pre-wrap">{msg.text}</p>
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-gray-600">
                    <h3 className="text-sm font-semibold text-gray-300 mb-2">Sources:</h3>
                    <ul className="space-y-1.5">
                      {msg.sources.map((source, i) => (
                        <li key={i}>
                          <a 
                            href={source.uri} 
                            onClick={(e) => {
                                e.preventDefault();
                                onViewSource(source.uri);
                            }}
                            className="text-blue-400 hover:text-blue-300 text-sm break-all transition-colors inline-flex items-start text-left cursor-pointer group"
                            title={source.uri}
                          >
                            <LinkIcon />
                            <span className="ml-1 group-hover:underline">{source.title}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
               <div className="bg-gray-700 rounded-lg p-3">
                 <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-75"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-150"></div>
                 </div>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <div className="flex items-center mt-auto">
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask anything..."
          className="flex-1 bg-gray-700 text-white rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow disabled:opacity-50"
          disabled={isLoading}
        />
        <button 
          onClick={handleSendMessage} 
          disabled={isLoading || !chatInput.trim()}
          className="ml-2 flex-shrink-0 p-3 rounded-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          <PaperAirplaneIcon />
        </button>
      </div>
    </div>
  );
};

export default ChatPanel;