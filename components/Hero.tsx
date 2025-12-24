
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="px-4 md:px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="@container">
          <div className="flex flex-col gap-6 px-4 py-10 @[480px]:gap-8 @[864px]:flex-row items-center">
            <div className="flex flex-col gap-6 @[480px]:min-w-[400px] @[480px]:gap-8 @[864px]:justify-center flex-1">
              <div className="flex flex-col gap-4 text-left">
                <h1 className="text-text-dark dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-6xl">
                  Breathe Easy. <span className="text-primary">Live Tidier.</span>
                </h1>
                <h2 className="text-[#4b5563] dark:text-[#9ca3af] text-lg font-normal leading-relaxed">
                  Freshna is the smart home companion that monitors air quality and automates room freshness, ensuring your sanctuary stays pristine.
                </h2>
              </div>
              <div className="flex gap-4">
                <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-[#111813] text-base font-bold leading-normal tracking-[0.015em] hover:shadow-lg hover:bg-primary-dark transition-all">
                  <span className="truncate">Get Freshna</span>
                </button>
                <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-transparent border border-[#d1d5db] dark:border-[#374151] text-text-dark dark:text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-gray-100 dark:hover:bg-[#1a2e24] transition-all">
                  <span className="truncate">Watch Demo</span>
                </button>
              </div>
            </div>
            <div 
              className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl shadow-2xl @[480px]:h-auto @[480px]:min-w-[400px] @[864px]:w-1/2 overflow-hidden relative group" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDsJMeCmPv2i1oGVWy_lLLdd8w-TLH1W238f427nTNkA1yUEYgJsKtICs--i_udUYvU_YSY1BRAR799ZYPYHDcAsQMq8AhFtuLue8Km0c4_BJYK5zMn2cn39sKUQGjnDYKoSNGHZdbxNTtLWwnpP_zePdU1TFuw4V5g9SY5a2i5eGczQ2avlxO5Xa8REBF1osCfNA5ihBpH00ttB8qH1cY9RrLt98VCe_zQN3NOunmio6f3S8KhCNRAwq6ylpJNe-Jbwh828YwIWJE")' }}
            >
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
