
import React from 'react';
import { Feature } from '../types';

export const Features: React.FC = () => {
  const features: Feature[] = [
    {
      id: 'sensing',
      icon: 'sensors',
      title: 'Smart Sensing',
      description: 'Detects stale air instantly and adjusts circulation patterns.'
    },
    {
      id: 'fresh',
      icon: 'air',
      title: 'Auto-Fresh',
      description: 'Releases natural scents on demand to neutralize odors.'
    },
    {
      id: 'tidy',
      icon: 'cleaning_services',
      title: 'Tidy Alerts',
      description: 'Intelligent reminders to declutter when things get messy.'
    }
  ];

  return (
    <div className="layout-container flex w-full flex-col bg-white dark:bg-[#102216]">
      <div className="px-4 md:px-40 flex flex-1 justify-center py-10">
        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
          <div className="flex flex-col gap-10 px-4 py-10 @container">
            <div className="flex flex-col gap-4 text-center items-center">
              <h2 className="text-text-dark dark:text-white tracking-tight text-[32px] font-bold leading-tight @[480px]:text-4xl max-w-[720px]">
                Smart features for a fresher home
              </h2>
              <p className="text-[#4b5563] dark:text-[#9ca3af] text-lg font-normal leading-normal max-w-[720px]">
                Experience the difference of a home that actively works to keep itself fresh and organized.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-0">
              {features.map((feature) => (
                <div key={feature.id} className="flex flex-1 gap-4 rounded-xl border border-[#e5e7eb] dark:border-[#1e2e23] bg-[#f9fafb] dark:bg-[#15281d] p-6 flex-col hover:border-primary transition-colors cursor-default group">
                  <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center text-primary dark:text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>{feature.icon}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-text-dark dark:text-white text-lg font-bold leading-tight">{feature.title}</h3>
                    <p className="text-[#6b7280] dark:text-[#9ca3af] text-sm font-normal leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
