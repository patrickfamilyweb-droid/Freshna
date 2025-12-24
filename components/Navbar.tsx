
import React from 'react';

interface NavbarProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDarkMode, onToggleDarkMode }) => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e5e7eb] dark:border-b-[#1e2e23] px-4 md:px-10 py-3 bg-white dark:bg-[#102216] sticky top-0 z-50">
      <div className="flex items-center gap-4 text-text-dark dark:text-text-light">
        <div className="size-8 text-primary">
          <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
          </svg>
        </div>
        <h2 className="text-text-dark dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Freshna</h2>
      </div>

      <div className="flex flex-1 justify-end gap-4 md:gap-8 items-center">
        <div className="hidden md:flex items-center gap-9">
          <a className="text-text-dark dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Features</a>
          <a className="text-text-dark dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">How it Works</a>
          <a className="text-text-dark dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Pricing</a>
        </div>
        
        <button 
          onClick={onToggleDarkMode}
          className="p-2 rounded-lg text-[#4b5563] dark:text-[#9ca3af] hover:bg-gray-100 dark:hover:bg-[#1a2e24] transition-colors"
        >
          <span className="material-symbols-outlined">
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-[#111813] text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary-dark transition-colors">
          <span className="truncate">Get Started</span>
        </button>
      </div>
    </header>
  );
};
