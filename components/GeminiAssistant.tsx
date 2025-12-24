
import React, { useState, useRef, useEffect } from 'react';
import { getSmartHomeAdvice } from '../services/geminiService';

export const GeminiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'bot'; text: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const toggleAssistant = () => setIsOpen(!isOpen);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setChatHistory(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await getSmartHomeAdvice(userMessage);
      setChatHistory(prev => [...prev, { role: 'bot', text: response }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'bot', text: "Error connecting to service." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 md:w-96 h-[450px] bg-white dark:bg-[#15281d] rounded-2xl shadow-2xl border border-[#e5e7eb] dark:border-[#1e2e23] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-primary p-4 flex justify-between items-center text-[#111813]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined font-bold">auto_awesome</span>
              <span className="font-bold">Freshna AI Assistant</span>
            </div>
            <button onClick={toggleAssistant} className="hover:bg-primary-dark/20 rounded-full p-1 transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {chatHistory.length === 0 && (
              <div className="text-center text-[#6b7280] dark:text-[#9ca3af] mt-8 text-sm">
                Ask me anything about air quality or keeping your home fresh!
              </div>
            )}
            {chatHistory.map((chat, idx) => (
              <div key={idx} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${chat.role === 'user' ? 'bg-primary text-[#111813] rounded-tr-none' : 'bg-gray-100 dark:bg-[#1a2e24] text-text-dark dark:text-white rounded-tl-none'}`}>
                  {chat.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 dark:bg-[#1a2e24] p-3 rounded-2xl rounded-tl-none flex gap-1">
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:-.5s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-[#e5e7eb] dark:border-[#1e2e23]">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask advice..."
                className="flex-1 h-10 bg-gray-50 dark:bg-[#1a2e24] border-none rounded-lg px-4 text-sm focus:ring-2 focus:ring-primary focus:outline-none dark:text-white"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-primary text-[#111813] p-2 rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-colors flex items-center justify-center"
              >
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={toggleAssistant}
        className="size-14 rounded-full bg-primary text-[#111813] shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center group"
      >
        <span className={`material-symbols-outlined text-3xl transition-transform duration-300 ${isOpen ? 'rotate-90' : 'group-hover:rotate-12'}`}>
          {isOpen ? 'close' : 'auto_awesome'}
        </span>
      </button>
    </div>
  );
};
