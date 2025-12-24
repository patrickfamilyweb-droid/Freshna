
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#f0f5f1] dark:border-[#1e2e23] bg-[#f9fafb] dark:bg-[#102216] py-10 px-10">
      <div className="max-w-[960px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 text-text-dark dark:text-white font-bold">
          <div className="size-6 text-primary">
            <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
            </svg>
          </div>
          Freshna
        </div>
        <div className="flex gap-8 text-sm text-[#6b7280] dark:text-[#9ca3af]">
          <a className="hover:text-primary transition-colors" href="#">Privacy</a>
          <a className="hover:text-primary transition-colors" href="#">Terms</a>
          <a className="hover:text-primary transition-colors" href="#">Support</a>
        </div>
        <div className="text-sm text-[#9ca3af] dark:text-[#4b5563]">
          © 2023 Freshna Inc.
        </div>
      </div>
    </footer>
  );
};
