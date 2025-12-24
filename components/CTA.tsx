
import React, { useState } from 'react';

export const CTA: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you for your interest, ${email}! We'll be in touch.`);
    setEmail('');
  };

  return (
    <div className="layout-container flex w-full flex-col bg-white dark:bg-[#102216]">
      <div className="px-4 md:px-40 flex flex-1 justify-center py-20">
        <div className="layout-content-container flex flex-col items-center max-w-[960px] flex-1 text-center gap-8">
          <h2 className="text-text-dark dark:text-white text-3xl font-black leading-tight tracking-[-0.033em] md:text-5xl">
            Ready to freshen up?
          </h2>
          <p className="text-[#4b5563] dark:text-[#9ca3af] text-lg max-w-[600px]">
            Join thousands of tidy homes. Order your Freshna starter kit today and breathe the difference.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md">
            <input 
              className="h-12 rounded-lg border border-[#d1d5db] dark:border-[#374151] bg-white dark:bg-[#15281d] px-4 text-text-dark dark:text-white w-full focus:ring-2 focus:ring-primary focus:outline-none transition-all" 
              placeholder="Enter your email" 
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button 
              type="submit"
              className="h-12 px-8 bg-primary hover:bg-primary-dark text-[#111813] font-bold rounded-lg whitespace-nowrap transition-colors shadow-sm"
            >
              Get Started
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
