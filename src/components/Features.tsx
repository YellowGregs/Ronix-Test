import React from 'react';
import { Shield, Zap, Users, Gamepad2, Star, Lock } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Features: React.FC = () => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const features = [
    {
      icon: <Shield size={20} />,
      title: 'Advanced Security',
      description: 'Military-grade encryption and anti-cheat protection to keep your gaming environment secure.',
    },
    {
      icon: <Zap size={20} />,
      title: 'Lightning Fast',
      description: 'Optimized performance with zero-latency technology for the ultimate competitive advantage.',
    },
    {
      icon: <Users size={20} />,
      title: 'Community Driven',
      description: 'Join a thriving community of gamers with exclusive access to events and tournaments.',
    },
    {
      icon: <Gamepad2 size={20} />,
      title: 'Game Integration',
      description: 'Seamless integration with popular games and platforms for enhanced gameplay experience.',
    },
    {
      icon: <Star size={20} />,
      title: 'Premium Features',
      description: 'Access exclusive premium features and customization options for personalized gaming.',
    },
    {
      icon: <Lock size={20} />,
      title: 'Privacy First',
      description: 'Your data stays private with our commitment to user privacy and security standards.',
    },
  ];

  return (
    <section id="features" className="py-16 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 font-orbitron"
            style={{
              color: colors.primary,
              textShadow: `0 0 30px ${colors.primary}50`,
            }}
          >
            Powerful Features
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            Experience gaming like never before with our cutting-edge features designed for serious gamers.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-black/30 backdrop-blur-sm rounded-2xl p-6 transition-all duration-300 border overflow-hidden hover:scale-105"
              style={{
                borderColor: `${colors.primary}20`,
                background: `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2))`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors.primary;
                e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}08, rgba(0,0,0,0.3))`;
                e.currentTarget.style.boxShadow = `0 20px 40px ${colors.primary}30`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `${colors.primary}20`;
                e.currentTarget.style.background = `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2))`;
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Animated border glow */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                style={{
                  background: `linear-gradient(135deg, ${colors.primary}15, transparent, ${colors.primaryLight}15)`,
                  filter: 'blur(1px)',
                }}
              ></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon Container */}
                <div className="relative mb-5">
                  <div 
                    className="flex items-center justify-center w-12 h-12 border rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                    style={{
                      backgroundColor: `${colors.primary}10`,
                      borderColor: `${colors.primary}30`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = `${colors.primary}20`;
                      e.currentTarget.style.borderColor = colors.primary;
                      e.currentTarget.style.boxShadow = `0 0 20px ${colors.primary}40`;
                    }}
                    onMouseLeave={(e) => {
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
                
                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-3 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors duration-300 text-sm">
                  {feature.description}
                </p>
              </div>

              {/* Hover glow effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"
                style={{
                  boxShadow: `0 25px 50px ${colors.primary}25`,
                }}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;