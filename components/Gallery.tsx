
import React from 'react';
import { GalleryItem } from '../types';

export const Gallery: React.FC = () => {
  const items: GalleryItem[] = [
    {
      id: '1',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARO3yYoJDQ7ZO4sXpccDnjtrMF9UtkiJDsd87g9CKvqAopKRYIlllyldzCQcyVClOr1Evympl3wpMca6Um-UkwSbLB4WPtQIcuqFT_mQ6R5omkfg6kUJ3Uvzrgemcahx6udbrJgJyukZKO_PcGBh42jooQSngfr_-JP-RP5LwXzoXcAJKk_vmuAj9qUZam9xvy1gg-qkqcHrAoZr8eb97myGEgiklLznrKonwOAVmBE8g3FV8uduc34eAcLYSa-KGYJFmQ5MGR2UI',
      alt: 'Minimalist bedroom'
    },
    {
      id: '2',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOE8vv-0xvzmNqLTddL2VTYP1ARslyekCRkGRyEdiDGUMYfg7Hi9ZA5hvd0sLia728FR2EvFR9SW_XFX4q5wFovbP3NM3M8m19oar0dWc8K9QWULnfTIixR3GLZ4YeWUlFPFru4P-PxWShxHhRSM_xMac74s0LP1Ymw4eXEXtU7tfm5T9xqZTZ_hAaCpIe3DgW3Le8Q320nmIMlqgMMsaRpXYI1WIjob9HZTxQypw4qYJVYna19al4EPN7Cb7HIATJ5jijjNoGi1s',
      alt: 'Clean kitchen'
    },
    {
      id: '3',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMR_F6ar8VUt7gWtmKMCcub5ok6-yLQ3SZDd_mrHF8cXg1tu-uFdv0ImiNYsP4yWPVc7p3-bVlD65Gou5N7h4RaAuYMwihgwdlv1d8fSQCUlfN9kfklx4bf9y1XnqSKrp0p1aKg1FhaSActn-P5Mic-mRwosm8NBrRlLoBfAh2OHdtvxiQJhvx5oSKIjLHQOsFRfAa7jNdk2fh4TqTU2Z-l64YfKoYtngp1CANnkxSJ0E15Db-QF7jA1zeceYcwslMZAy6Y3JSUII',
      alt: 'Bright living room'
    }
  ];

  return (
    <div className="layout-container flex w-full flex-col">
      <div className="px-4 md:px-40 flex flex-1 justify-center py-5">
        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
          <div className="px-4 pb-3 pt-5">
            <h2 className="text-text-dark dark:text-white text-[28px] font-bold leading-tight tracking-[-0.015em] mb-2">See Freshna in Action</h2>
            <p className="text-[#6b7280] dark:text-[#9ca3af]">Designed to blend seamlessly into your modern lifestyle.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col gap-3 group cursor-pointer">
                <div 
                  className="w-full bg-center bg-no-repeat aspect-[4/3] bg-cover rounded-lg overflow-hidden relative" 
                  style={{ backgroundImage: `url("${item.imageUrl}")` }}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
