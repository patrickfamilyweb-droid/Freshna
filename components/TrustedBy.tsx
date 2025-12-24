
import React from 'react';

export const TrustedBy: React.FC = () => {
  const brands = ['TechDaily', 'SmartHome', 'EcoLife', 'ModernLiving'];
  
  return (
    <div className="w-full bg-white dark:bg-[#102216] border-y border-[#f0f5f1] dark:border-[#1e2e23] py-8">
      <div className="flex flex-col items-center gap-6 px-10">
        <p className="text-[#6b7280] dark:text-[#9ca3af] text-sm font-medium uppercase tracking-wider">Trusted by modern homes everywhere</p>
        <div className="flex flex-wrap justify-center gap-10 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand) => (
            <div key={brand} className="text-xl font-bold text-gray-400 dark:text-gray-500 hover:text-primary transition-colors cursor-default">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
