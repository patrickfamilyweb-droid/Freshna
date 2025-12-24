
import React from 'react';
import { PricingPlan } from '../types';

export const Pricing: React.FC = () => {
  const plans: PricingPlan[] = [
    {
      name: 'Starter Kit',
      price: '$129',
      unit: '/device',
      description: 'Perfect for studios and single rooms.',
      buttonText: 'Choose Starter',
      features: ['1 Freshna Device', 'Basic App Features', 'Standard Air Filters']
    },
    {
      name: 'Whole Home',
      price: '$249',
      unit: '/bundle',
      description: 'Complete coverage for modern living.',
      buttonText: 'Get Whole Home',
      features: ['3 Freshna Devices', 'Advanced Scheduling', 'Scent Refill Discount', 'Smart Home Integration'],
      popular: true
    },
    {
      name: 'Subscription',
      price: '$19',
      unit: '/month',
      description: 'Refills and maintenance on autopilot.',
      buttonText: 'Start Subscription',
      features: ['Monthly Scent Refills', 'Annual Device Upgrade', 'Priority 24/7 Support']
    }
  ];

  return (
    <div className="layout-container flex w-full flex-col bg-[#f5f8f6] dark:bg-[#102216]">
      <div className="px-4 md:px-40 flex flex-1 justify-center py-20">
        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
          <div className="flex flex-col gap-4 text-center items-center mb-12">
            <h2 className="text-text-dark dark:text-white tracking-tight text-[32px] font-bold leading-tight @[480px]:text-4xl">
              Choose your plan
            </h2>
            <p className="text-[#4b5563] dark:text-[#9ca3af] text-lg font-normal leading-normal max-w-[600px]">
              Flexible options for homes of all sizes. No hidden fees.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {plans.map((plan) => (
              <div 
                key={plan.name} 
                className={`flex flex-col p-8 rounded-2xl bg-white dark:bg-[#15281d] border shadow-sm hover:shadow-lg transition-all duration-300 relative ${plan.popular ? 'border-primary shadow-xl scale-100 md:scale-105 z-10' : 'border-[#e5e7eb] dark:border-[#1e2e23]'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-[#111813] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Most Popular
                  </div>
                )}
                <h3 className="text-text-dark dark:text-white text-lg font-bold">{plan.name}</h3>
                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-4xl font-black text-text-dark dark:text-white">{plan.price}</span>
                  <span className="text-[#6b7280] dark:text-[#9ca3af] text-sm font-medium">{plan.unit}</span>
                </div>
                <p className="text-[#6b7280] dark:text-[#9ca3af] text-sm mb-6 min-h-[40px]">{plan.description}</p>
                
                <button 
                  className={`w-full py-3 rounded-lg font-bold transition-colors mb-8 ${plan.popular ? 'bg-primary text-[#111813] hover:bg-primary-dark shadow-md' : 'border border-[#d1d5db] dark:border-[#374151] text-text-dark dark:text-white hover:bg-gray-50 dark:hover:bg-[#1a2e24]'}`}
                >
                  {plan.buttonText}
                </button>

                <ul className="flex flex-col gap-4">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex gap-3 text-sm text-text-dark dark:text-white items-center">
                      <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>check_circle</span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
