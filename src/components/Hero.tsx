import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Sparkles, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Hero: React.FC = () => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 px-4 sm:px-6">
      <div className="absolute top-32 left-8 text-4xl opacity-20 animate-float" style={{ animationDelay: '0s' }}>
        🎃
      </div>
      <div className="absolute top-40 right-12 text-3xl opacity-15 animate-float" style={{ animationDelay: '2s' }}>
        👻
      </div>
      <div className="absolute bottom-32 left-16 text-2xl opacity-25 animate-float" style={{ animationDelay: '4s' }}>
        🦇
      </div>
      <div className="absolute bottom-40 right-20 text-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>
        🕷️
      </div>
      
      <div className="text-center z-10 max-w-4xl mx-auto w-full">
        <div className="mb-8 animate-float">
          <h1 
            className="font-orbitron font-black text-5xl sm:text-6xl md:text-7xl mb-6 relative"
            style={{
              color: colors.primary,
              textShadow: `0 0 30px ${colors.primary}50, 0 0 60px ${colors.primary}30`,
            }}
          >
            RONIX
            <span className="absolute -top-4 -right-8 text-2xl animate-bounce opacity-60" style={{ animationDelay: '0.5s' }}>
              🎃
            </span>
            <div 
              className="absolute inset-0 font-orbitron font-black text-5xl sm:text-6xl md:text-7xl opacity-30 blur-sm -z-10"
              style={{ color: colors.primary }}
            >
              RONIX
            </div>
          </h1>
          <div 
            className="w-32 sm:w-40 h-1 mx-auto rounded-full animate-pulse"
            style={{
              background: `linear-gradient(to right, ${colors.primaryLight}, ${colors.primary}, ${colors.primaryDark})`,
            }}
          ></div>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6 animate-fadeInUp leading-tight">
          The Best Roblox Utility. 🎃
        </h2>

        <p className="text-lg sm:text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed animate-fadeInUp">
          The ultimate solution for undetected, stable, and performant automation
        </p>

        <div className="flex justify-center animate-fadeInUp">
          <Link 
            to="/download"
            className="group relative flex items-center gap-3 text-white px-6 py-3 rounded-xl font-semibold text-base transition-all duration-300 hover:scale-105 overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${colors.primary}90, ${colors.primaryDark}80)`,
              boxShadow: `0 8px 25px ${colors.primary}40, inset 0 1px 0 rgba(255,255,255,0.1)`,
              border: `1px solid ${colors.primary}60`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primaryLight}95, ${colors.primary}85)`;
              e.currentTarget.style.boxShadow = `0 12px 30px ${colors.primary}60, inset 0 1px 0 rgba(255,255,255,0.2), 0 0 25px ${colors.primary}50`;
              e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)';
              e.currentTarget.style.border = `1px solid ${colors.primaryLight}80`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}90, ${colors.primaryDark}80)`;
              e.currentTarget.style.boxShadow = `0 8px 25px ${colors.primary}40, inset 0 1px 0 rgba(255,255,255,0.1)`;
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.border = `1px solid ${colors.primary}60`;
            }}
          >
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${colors.primaryLight}20, transparent 50%), radial-gradient(circle at 70% 70%, ${colors.primary}15, transparent 50%)`,
              }}
            ></div>
            
            <div className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Zap size={12} style={{ color: colors.primaryLight }} className="animate-pulse" />
            </div>
            
            <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Sparkles size={10} style={{ color: colors.primaryLight }} />
            </div>
            
            <div className="relative z-10 flex items-center gap-3">
              <div 
                className="flex items-center justify-center w-8 h-8 rounded-full"
                style={{
                  background: `linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))`,
                  boxShadow: `0 0 15px ${colors.primary}60, inset 0 1px 0 rgba(255,255,255,0.3)`,
                  border: `1px solid rgba(255,255,255,0.2)`,
                }}
              >
                <Download size={16} className="text-white drop-shadow-lg" />
              </div>
              <span className="font-semibold tracking-wide text-shadow">Download</span>
            </div>

            <div 
              className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: `linear-gradient(to right, transparent, ${colors.primaryLight}80, transparent)`,
              }}
            ></div>

            <div 
              className="absolute -left-1 top-1/2 transform -translate-y-1/2 w-0.5 h-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: `linear-gradient(to bottom, ${colors.primaryLight}, ${colors.primary})`,
                boxShadow: `0 0 8px ${colors.primary}`,
              }}
            ></div>
            <div 
              className="absolute -right-1 top-1/2 transform -translate-y-1/2 w-0.5 h-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: `linear-gradient(to bottom, ${colors.primaryLight}, ${colors.primary})`,
                boxShadow: `0 0 8px ${colors.primary}`,
              }}
            ></div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
