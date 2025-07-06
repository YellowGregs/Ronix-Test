import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const faqs = [
    {
      question: 'What is Ronix and how does it work?',
      answer: 'Ronix is a premium gaming platform designed to enhance your gaming experience with advanced features, security, and performance optimization.',
    },
    {
      question: 'Is Ronix safe to use?',
      answer: 'Absolutely! Ronix uses military-grade encryption and anti-cheat protection. Our anti-cheat protection ensures fair play.',
    },
    {
      question: 'Which games are supported?',
      answer: 'Ronix supports all major gaming platforms and popular titles. Our integration system is constantly updated to support new games.',
    },
    {
      question: 'How much does Ronix cost?',
      answer: 'We offer flexible pricing plans including a free tier with basic features. Premium plans start at competitive rates.',
    },
    {
      question: 'Can I use Ronix on multiple devices?',
      answer: 'Yes! Your Ronix account works across all your devices. You can seamlessly switch between PC, mobile, and other platforms.',
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'We provide 24/7 customer support through multiple channels including live chat, email, and our Discord community.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 px-4 sm:px-6 relative">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 font-orbitron"
            style={{
              color: colors.primary,
              textShadow: `0 0 30px ${colors.primary}50`,
            }}
          >
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            Got questions? We've got answers. Find everything you need to know about Ronix.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`group relative bg-black/30 backdrop-blur-sm rounded-xl border transition-all duration-300 overflow-hidden ${
                openIndex === index ? 'shadow-lg' : ''
              }`}
              style={{
                borderColor: openIndex === index ? colors.primary : `${colors.primary}20`,
                boxShadow: openIndex === index ? `0 10px 25px ${colors.primary}20` : undefined,
              }}
            >
              {/* Gradient background for active state */}
              <div 
                className={`absolute inset-0 transition-opacity duration-300 ${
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
                  className={`flex items-center justify-center w-7 h-7 rounded-lg border transition-all duration-300 flex-shrink-0 ${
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
              
              <div className={`transition-all duration-300 ease-in-out ${
                openIndex === index 
                  ? 'max-h-32 opacity-100' 
                  : 'max-h-0 opacity-0'
              } overflow-hidden`}>
                <div className="px-4 pb-4">
                  <div 
                    className="border-t pt-3"
                    style={{ borderColor: `${colors.primary}15` }}
                  >
                    <div className={`transform transition-all duration-300 ${
                      openIndex === index ? 'translate-y-0' : 'translate-y-2'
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