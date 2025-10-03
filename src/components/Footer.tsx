import React from 'react';
import { FaDiscord, FaReact } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const Footer: React.FC = () => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const handleDiscordClick = () => {
    window.open('https://discord.com/invite/ronix', '_blank');
  };

  const footerLinks = {
    'Quick Links': ['Download', 'Premium', 'Contributors'],
  }; 

  return ( 
    <footer className="bg-black/95 border-t-2 py-10 px-4 sm:px-6 relative overflow-hidden"
            style={{
              borderColor: `${colors.primary}30`,
              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.05)`,
            }}>
      <div className="absolute top-8 left-[3%] text-xl opacity-8 animate-float" style={{ animationDelay: '0s' }}>
        🕷️
      </div>
      <div className="absolute top-6 right-[4%] text-lg opacity-10 animate-float" style={{ animationDelay: '2s' }}>
        🦇
      </div>
      <div className="absolute bottom-6 left-[6%] text-base opacity-6 animate-float" style={{ animationDelay: '4s' }}>
        👻
      </div>
      <div className="absolute bottom-8 right-[5%] text-xl opacity-9 animate-float" style={{ animationDelay: '6s' }}>
        🎃
      </div>
      
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `linear-gradient(135deg, ${colors.primary}05, transparent, ${colors.primaryLight}05)`,
        }}
      ></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-1">
            <h3 
              className="font-orbitron font-black text-2xl sm:text-3xl mb-3"
              style={{
                color: colors.primary,
                textShadow: `0 0 20px ${colors.primary}50`,
              }}
            >
              RONIX
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed text-sm font-orbitron">
              A Roblox Utility 
            </p>
            <div className="flex space-x-3">
              <button
                onClick={handleDiscordClick}
                className="flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-300 hover:scale-110 border-2 group relative overflow-hidden"
                style={{
                  backgroundColor: `${colors.primary}15`,
                  borderColor: `${colors.primary}35`,
                  boxShadow: `0 0 15px ${colors.primary}10`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = colors.primary;
                  e.currentTarget.style.borderColor = colors.primaryLight;
                  e.currentTarget.style.boxShadow = `0 0 25px ${colors.primary}60, inset 0 1px 0 rgba(255,255,255,0.2)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = `${colors.primary}15`;
                  e.currentTarget.style.borderColor = `${colors.primary}35`;
                  e.currentTarget.style.boxShadow = `0 0 15px ${colors.primary}10`;
                }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at center, rgba(255,255,255,0.2), transparent 70%)`,
                  }}
                ></div>
                <FaDiscord className="text-gray-300 group-hover:text-white transition-colors duration-300 relative z-10" size={18} />
              </button>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 
                className="text-white font-semibold mb-3 text-sm uppercase tracking-wide font-orbitron"
                style={{ color: colors.primaryLight }}
              >
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={link === 'Discord' ? handleDiscordClick : undefined}
                      className="text-gray-400 hover:text-white transition-all duration-500 text-sm relative group inline-block font-orbitron cursor-pointer"
                    >
                      <span className="relative z-10 transition-all duration-500">{link}</span>
                      <span 
                        className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 transition-all duration-500 group-hover:w-full rounded-full"
                        style={{ 
                          background: `linear-gradient(90deg, transparent, ${colors.primaryLight}, ${colors.primary}, ${colors.primaryLight}, transparent)`,
                          boxShadow: `0 0 8px ${colors.primary}80, 0 0 16px ${colors.primary}40`,
                        }}
                      ></span>
                      <span 
                        className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-1 transition-all duration-500 group-hover:w-3/4 rounded-full blur-sm opacity-0 group-hover:opacity-100"
                        style={{ 
                          background: `linear-gradient(90deg, transparent, ${colors.primary}60, transparent)`,
                        }}
                      ></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="border-t pt-5 flex flex-col lg:flex-row justify-between items-center gap-3"
          style={{
            borderColor: `${colors.primary}30`,
            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.03)`,
          }}
        >
          <div className="text-gray-400 text-sm font-orbitron text-center lg:text-left">
            © 2025 Ronix Hub. All rights reserved.
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <div className="text-gray-400 text-sm font-orbitron text-center">
              Designed by{' '}
              <a 
                href="https://github.com/AdvanceFTeam" 
                target="_blank" 
                rel="noopener noreferrer"
                className="transition-all duration-300 hover:scale-105 relative group"
                style={{ color: colors.primary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = colors.primaryLight;
                  e.currentTarget.style.textShadow = `0 0 10px ${colors.primary}60`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.primary;
                  e.currentTarget.style.textShadow = 'none';
                }}
              >
                AdvanceFalling Team
                <span 
                  className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 transition-all duration-500 group-hover:w-full rounded-full"
                  style={{ 
                    background: `linear-gradient(90deg, transparent, ${colors.primaryLight}, ${colors.primary}, ${colors.primaryLight}, transparent)`,
                    boxShadow: `0 0 8px ${colors.primary}80, 0 0 16px ${colors.primary}40`,
                  }}
                ></span>
              </a>
            </div>
            
            <div className="flex items-center gap-2">
              <div 
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: colors.primary }}
              ></div>
              <div className="flex items-center space-x-2 text-gray-400 text-sm font-orbitron">
                <FaReact 
                  className="animate-spin" 
                  style={{ 
                    color: colors.primaryLight,
                    animationDuration: '3s',
                  }} 
                  size={16} 
                />
                <span>React</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
