import React from 'react';
import { Shield, Zap, Users, Gamepad2, Star, Lock, Gauge, Code } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Features: React.FC = () => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const features = [
    {
      icon: <Shield size={20} />,
      title: 'Undetected',
      description: 'Fully undetected by games and the platform itself, giving you a safe experience with our utilities. Thanks to our dedicated developers constantly monitoring for detections and working proactively to maintain security, you can use our tools with confidence and peace of mind.',
    },
    {
      icon: <Zap size={20} />,
      title: 'Stable',
      description: 'A stable experience is provided by our utilities, with minimal crashes or issues. Our responsive support team actively receives reports of any problems to immediately notify our developers, ensuring quick resolutions and maintaining the highest quality standards for all users.',
    },
    {
      icon: <Gauge size={20} />,
      title: 'Performant',
      description: 'Lightning-fast execution with exceptional performance optimization. Our utilities are engineered for speed and efficiency, delivering rapid results while maintaining minimal resource usage, so you can enjoy smooth operation without compromising your devices performance.',
    },
    {
      icon: <Code size={20} />,
      title: 'Script Support',
      description: 'Amazing script support which allows you to run nearly every script available, with limitations only being the script itself and its current status. Any reports of scripts not working are addressed actively by our development team, ensuring maximum compatibility and functionality.',
    },
  ];

  return (
    <section id="features" className="py-16 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 font-orbitron"
            style={{
              color: colors.primary,
              textShadow: `0 0 30px ${colors.primary}50`,
            }}
          >
            Why Choose Ronix Hub?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            Here are some feautes, why you should choose Ronix.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-black/30 backdrop-blur-sm rounded-2xl p-4 sm:p-6 transition-all duration-300 border overflow-hidden hover:scale-[1.02]"
                style={{
                  borderColor: `${colors.primary}20`,
                  background: `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2))`,
                }}
                onMouseEnter={(e) => {
                  if (window.innerWidth < 768) return; // Skip hover effects on mobile
                  e.currentTarget.style.borderColor = colors.primary;
                  e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}08, rgba(0,0,0,0.3))`;
                  e.currentTarget.style.boxShadow = `0 20px 40px ${colors.primary}25`;
                }}
                onMouseLeave={(e) => {
                  if (window.innerWidth < 768) return; // Skip hover effects on mobile
                  e.currentTarget.style.borderColor = `${colors.primary}20`;
                  e.currentTarget.style.background = `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2))`;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                  style={{
                    background: `linear-gradient(135deg, ${colors.primary}10, transparent, ${colors.primaryLight}10)`,
                    filter: 'blur(1px)',
                  }}
                ></div>
                
                <div className="relative z-10">
                  <div className="relative mb-5">
                    <div 
                      className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 border rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                      style={{
                        backgroundColor: `${colors.primary}10`,
                        borderColor: `${colors.primary}30`,
                      }}
                      onMouseEnter={(e) => {
                        if (window.innerWidth < 768) return; // Skip hover effects on mobile
                        e.currentTarget.style.backgroundColor = `${colors.primary}20`;
                        e.currentTarget.style.borderColor = colors.primary;
                        e.currentTarget.style.boxShadow = `0 0 20px ${colors.primary}40`;
                      }}
                      onMouseLeave={(e) => {
                        if (window.innerWidth < 768) return; // Skip hover effects on mobile
                        e.currentTarget.style.backgroundColor = `${colors.primary}10`;
                        e.currentTarget.style.borderColor = `${colors.primary}30`;
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <div 
                        style={{ color: colors.primaryLight }} 
                        className="group-hover:text-white transition-colors duration-300"
                      >
                        {feature.icon}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-base sm:text-lg font-bold text-white mb-3 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors duration-300 text-xs sm:text-sm">
                    {feature.description}
                  </p>
                </div>

                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"
                  style={{
                    boxShadow: `0 25px 50px ${colors.primary}20`,
                  }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
