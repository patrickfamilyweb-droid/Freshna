
import React from 'react';

export const Testimonial: React.FC = () => {
  return (
    <div className="w-full bg-primary/10 dark:bg-primary/5 py-16">
      <div className="layout-container flex justify-center">
        <div className="max-w-[720px] px-6 text-center">
          <span className="material-symbols-outlined text-primary mb-6" style={{ fontSize: '48px' }}>format_quote</span>
          <h3 className="text-2xl md:text-3xl font-bold text-text-dark dark:text-white leading-relaxed mb-8 italic">
            "My living room has never felt this inviting. It's like a breath of fresh air every time I walk in."
          </h3>
          <div className="flex items-center justify-center gap-4">
            <div 
              className="w-12 h-12 bg-gray-300 rounded-full bg-cover bg-center ring-2 ring-primary/20" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuChoOZONSuDUuL1W-pqC5z6rU_TIcnrxiU_0W7EsPqxipD04qPfgTbUdOu5EvOeQ1TGlbDEvmZ8yVPikre87fZI_MGUYXjI-POx7ew8NY5tAYg2t2kHfdb3-KVyRGY8OvscQ808bwthYBfByREuk5aDvNjyejhUDBpb9ZVKwjADK7sei2aDq8l-QmU29oMGufe8Pn5xEgmrsvS1paQN3dMh1crXG0EHPTThBS9mpQaBPhjZDYIjBCYQptUpKmDiVoEKoxIXa1t0SkQ")' }}
            ></div>
            <div className="text-left">
              <div className="font-bold text-text-dark dark:text-white">Sarah Jenkins</div>
              <div className="text-sm text-[#6b7280] dark:text-[#9ca3af]">Early Adopter</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
