import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const faqs = [
    {
      question: 'Is Ronix Hub safe to use?',
      answer: 'Yes, Ronix Hub uses advanced anti-detection technology and is regularly updated to ensure maximum safety and security for all users.',
    },
    {
      question: 'Which platforms are supported?',
      answer: 'Ronix Hub supports Windows, macOS, iOS, and Android. Download the appropriate version for your device from the download page.',
    },
    {
      question: 'Do I need to pay for Ronix Hub?',
      answer: 'Ronix Hub offers both free and premium tiers. The free version includes core functionality, while premium unlocks advanced features and priority support.',
    },
    {
      question: 'How do I get support?',
      answer: 'Join our Discord community for instant support, updates, and to connect with other users. Our team is active and ready to help!',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 px-4 sm:px-6 relative">
      <div className="absolute top-8 left-6 text-xl opacity-15 animate-float" style={{ animationDelay: '0s' }}>
        🕸️
      </div>
      <div className="absolute top-12 right-10 text-lg opacity-20 animate-float" style={{ animationDelay: '2s' }}>
        🦇
      </div>
      <div className="absolute bottom-10 left-12 text-xl opacity-12 animate-float" style={{ animationDelay: '4s' }}>
        👻
      </div>
      
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 font-orbitron"
            style={{
              color: colors.primary,
              textShadow: `0 0 30px ${colors.primary}50`,
            }}
          >
            Frequently Asked Questions
            <span className="inline-block ml-3 text-lg animate-pulse opacity-40">
              🎃
            </span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            Got questions? We've got answers. Find everything you need to know about Ronix.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`group relative bg-black/30 backdrop-blur-sm rounded-xl border transition-all duration-500 overflow-hidden ${
                openIndex === index ? 'shadow-lg' : ''
              }`}
              style={{
                borderColor: openIndex === index ? colors.primary : `${colors.primary}20`,
                boxShadow: openIndex === index ? `0 10px 25px ${colors.primary}20` : undefined,
              }}
            >
              <div 
                className={`absolute inset-0 transition-all duration-500 ${
                  openIndex === index ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background: `linear-gradient(135deg, ${colors.primary}03, transparent, ${colors.primaryLight}03)`,
                }}
              ></div>
              
              <button
                onClick={() => toggleFAQ(index)}
                className="relative w-full flex items-center justify-between p-4 text-left transition-all duration-300"
              >
                <h3 className="text-sm sm:text-base font-semibold pr-4 text-white">
                  {faq.question}
                </h3>
                
                <div 
                  className={`flex items-center justify-center w-7 h-7 rounded-lg border transition-all duration-500 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  style={{
                    borderColor: openIndex === index ? colors.primary : `${colors.primary}30`,
                    backgroundColor: openIndex === index ? `${colors.primary}15` : 'transparent',
                  }}
                >
                  {openIndex === index ? (
                    <Minus size={14} style={{ color: colors.primary }} />
                  ) : (
                    <Plus size={14} style={{ color: colors.primaryLight }} />
                  )}
                </div>
              </button>
              
              <div 
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  openIndex === index 
                    ? 'max-h-40 opacity-100' 
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-4 pb-4">
                  <div 
                    className="border-t pt-3"
                    style={{ borderColor: `${colors.primary}15` }}
                  >
                    <div className={`transform transition-all duration-500 ${
                      openIndex === index ? 'translate-y-0 scale-100' : 'translate-y-2 scale-95'
                    }`}>
                      <p className="text-gray-300 leading-relaxed text-xs sm:text-sm">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;