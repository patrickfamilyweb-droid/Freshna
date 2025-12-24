
import React from 'react';
import { Step } from '../types';

export const HowItWorks: React.FC = () => {
  const steps: Step[] = [
    {
      id: 1,
      icon: 'settings_remote',
      title: 'Plug & Play',
      description: 'Connect the device to any standard outlet and sync with your WiFi.'
    },
    {
      id: 2,
      icon: 'display_settings',
      title: 'Set Preferences',
      description: 'Use the Freshna app to define your ideal scent profile and schedules.'
    },
    {
      id: 3,
      icon: 'sentiment_satisfied',
      title: 'Breathe Easy',
      description: 'Enjoy a consistently fresh environment that adapts to your life.'
    }
  ];

  return (
    <div className="layout-container flex w-full flex-col bg-white dark:bg-[#102216] border-t border-[#f0f5f1] dark:border-[#1e2e23]">
      <div className="px-4 md:px-40 flex flex-1 justify-center py-20">
        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
          <div className="flex flex-col gap-4 text-center items-center mb-16">
            <h2 className="text-text-dark dark:text-white tracking-tight text-[32px] font-bold leading-tight @[480px]:text-4xl max-w-[720px]">
              Freshness in three simple steps
            </h2>
            <p className="text-[#4b5563] dark:text-[#9ca3af] text-lg font-normal leading-normal max-w-[720px]">
              We've made it effortless to maintain a healthy, tidy atmosphere in your home.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent z-0"></div>
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center text-center gap-6 relative z-10 group">
                <div className="size-16 rounded-2xl bg-white dark:bg-[#15281d] border border-[#e5e7eb] dark:border-[#1e2e23] text-primary flex items-center justify-center shadow-sm group-hover:border-primary group-hover:shadow-md transition-all duration-300">
                  <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>{step.icon}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-text-dark dark:text-white text-xl font-bold">{step.id}. {step.title}</h3>
                  <p className="text-[#6b7280] dark:text-[#9ca3af] text-sm leading-relaxed px-4">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
