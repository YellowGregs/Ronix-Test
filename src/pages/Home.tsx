import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaDownload, 
  FaRocket, 
  FaShieldAlt, 
  FaUsers, 
  FaChevronDown 
} from 'react-icons/fa';

const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // store refs for each faq item
  const faqRefs = useRef<(HTMLDivElement | null)[]>([]);

  const features = [
    {
      icon: <FaRocket className="w-6 h-6" />,
      title: 'N/A',
      description: 'N/A',
    },
    {
      icon: <FaShieldAlt className="w-6 h-6" />,
      title: 'N/A',
      description: 'N/A',
    },
    {
      icon: <FaUsers className="w-6 h-6" />,
      title: 'N/A',
      description: 'N/A',
    }
  ];

  const faqs = [
    { question: 'N/A', answer: 'N/A' },
    { question: 'N/A', answer: 'N/A' },
    { question: 'N/A', answer: 'N/A' },
    { question: 'N/A', answer: 'N/A' },
    { question: 'N/A', answer: 'N/A' }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-32 pb-20 animate-fade-in">
      <div className="fixed inset-0 -z-20 overflow-hidden">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() > 0.8 ? '2px' : '1px',
              height: Math.random() > 0.8 ? '2px' : '1px',
              opacity: 0.3 + Math.random() * 0.5,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10 space-y-16">
        <div className="inline-flex items-center space-x-3 bg-primary-glow border border-primary rounded-full px-6 py-3 backdrop-blur-sm transition-all duration-300">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-sm text-primary-gradient font-medium">Now Available</span>
        </div>

        <div>
          <img 
            src="https://files.catbox.moe/k7i66t.png" 
            alt="Pluto Logo" 
            className="w-24 h-24 mx-auto rounded-2xl ring-4 ring-primary/20 hover:ring-primary/40 transition-all duration-300 hover:scale-105 shadow-premium mb-8"
          />
        
          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
            <span className="text-primary-gradient">
              Pluto
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            A Roblox Executor
          </p>
        </div>

        <div className="flex justify-center mb-16">
          <Link 
            to="/executor"
            className="group relative px-8 py-4 bg-primary-gradient rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105 transform hover:-translate-y-0.5"
          >
            <div className="flex items-center space-x-3">
              <FaDownload className="w-5 h-5 transition-transform duration-300 group-hover:scale-105" />
              <span>Download</span>
            </div>
            <div className="absolute -inset-1 bg-primary-gradient rounded-xl blur opacity-30 -z-10 transition-all duration-300 group-hover:opacity-60 group-hover:blur-lg"></div>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-from/20 to-primary-to/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
              
              <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 hover:border-primary rounded-2xl p-6 transition-all duration-300">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-glow border border-primary flex items-center justify-center text-primary-gradient">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-white">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-gradient">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-from/10 to-primary-to/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                
                <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 hover:border-primary/30 rounded-2xl transition-all duration-300">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-800/30 rounded-2xl transition-all duration-300"
                  >
                    <h3 className="text-lg font-semibold text-white pr-4">
                      {faq.question}
                    </h3>
                    <div
                      className={`text-primary-gradient transform transition-transform duration-500 ${
                        openFaq === index ? 'rotate-180' : 'rotate-0'
                      }`}
                    >
                      <FaChevronDown className="w-5 h-5" />
                    </div>
                  </button>
                  
                  {/* Smooth expand/collapse */}
                  <div
                    ref={(el) => (faqRefs.current[index] = el)}
                    style={{
                      maxHeight: openFaq === index ? `${faqRefs.current[index]?.scrollHeight}px` : '0px',
                    }}
                    className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-in-out ${
                      openFaq === index ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-4">
                      <div className="border-t border-gray-700/50 pt-4">
                        <p className="text-gray-300 leading-relaxed">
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
      </div>
    </section>
  );
};

export default Home;
