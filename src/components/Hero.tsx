import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Sparkles, Zap, Ghost, Flame } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Hero: React.FC = () => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 px-4 sm:px-6">


      <div className="text-center z-10 max-w-5xl mx-auto w-full flex flex-col items-center justify-center">
        <div className="mb-10 relative">
          <div className="inline-block relative group">
            <div
              className="absolute -inset-8 rounded-full blur-3xl opacity-30 group-hover:opacity-40 transition-opacity duration-700"
              style={{
                background: `radial-gradient(circle, ${colors.primary}60, ${colors.primaryLight}40, transparent)`,
              }}
            />

            <h1
              className="font-orbitron font-black text-6xl sm:text-7xl md:text-8xl mb-5 relative inline-block"
              style={{
                color: colors.primary,
                textShadow: `0 0 40px ${colors.primary}70, 0 0 80px ${colors.primary}40, 0 5px 15px rgba(0,0,0,0.5)`,
              }}
            >
              RONIX
              {/* <span className="absolute -top-6 -right-10 text-3xl animate-bounce opacity-70" style={{ animationDelay: '0.5s', animationDuration: '2s' }}>
                🎃
              </span> */} 
              <div
                className="absolute -inset-2 opacity-20 blur-md -z-10 animate-pulse"
                style={{
                  color: colors.primaryLight,
                  animationDuration: '3s'
                }}
              >
                <span className="font-orbitron font-black text-6xl sm:text-7xl md:text-8xl">RONIX</span>
              </div>
            </h1>
          </div>

          <div className="flex items-center justify-center gap-3 mt-4">
            <div
              className="w-24 sm:w-32 h-1 rounded-full animate-pulse"
              style={{
                background: `linear-gradient(to right, transparent, ${colors.primary}, ${colors.primaryLight}, ${colors.primary}, transparent)`,
                boxShadow: `0 0 20px ${colors.primary}60`,
                animationDuration: '2s'
              }}
            />
            <Ghost className="animate-bounce" style={{ color: colors.primaryLight, opacity: 0.6 }} size={20} />
            <div
              className="w-24 sm:w-32 h-1 rounded-full animate-pulse"
              style={{
                background: `linear-gradient(to right, transparent, ${colors.primary}, ${colors.primaryLight}, ${colors.primary}, transparent)`,
                boxShadow: `0 0 20px ${colors.primary}60`,
                animationDuration: '2s',
                animationDelay: '1s'
              }}
            />
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6 animate-fadeInUp leading-tight">
          The Ultimate Roblox Utility
        </h2>

        <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed animate-fadeInUp font-light">
          The ultimate solution for undetected, stable, and performant automation
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fadeInUp">
          <Link
            to="/download"
            className="group relative flex items-center gap-3 text-white px-7 py-3.5 rounded-2xl font-semibold text-base transition-all duration-500 hover:scale-105 overflow-hidden shadow-2xl"
            style={{
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`,
              boxShadow: `0 10px 40px ${colors.primary}50, inset 0 1px 0 rgba(255,255,255,0.2)`,
              border: `2px solid ${colors.primary}80`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primaryLight}, ${colors.primary})`;
              e.currentTarget.style.boxShadow = `0 15px 50px ${colors.primary}70, 0 0 60px ${colors.primary}40, inset 0 1px 0 rgba(255,255,255,0.3)`;
              e.currentTarget.style.border = `2px solid ${colors.primaryLight}`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`;
              e.currentTarget.style.boxShadow = `0 10px 40px ${colors.primary}50, inset 0 1px 0 rgba(255,255,255,0.2)`;
              e.currentTarget.style.border = `2px solid ${colors.primary}80`;
            }}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700"
              style={{
                background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)`,
                animation: 'shimmer 2s ease-in-out infinite',
              }}
            />

            <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Sparkles size={16} style={{ color: 'rgba(255,255,255,0.8)' }} className="animate-pulse" />
            </div>

            <div className="relative z-10 flex items-center gap-3">
              <div
                className="flex items-center justify-center w-7 h-7 rounded-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-12"
                style={{
                  background: `linear-gradient(135deg, rgba(255,255,255,0.25), rgba(255,255,255,0.15))`,
                  boxShadow: `0 0 20px ${colors.primary}80, inset 0 1px 0 rgba(255,255,255,0.4)`,
                  border: `1px solid rgba(255,255,255,0.3)`,
                }}
              >
                <Download size={16} className="text-white drop-shadow-lg" />
              </div>
              <span className="font-bold tracking-wide">Download Now</span>
            </div>
          </Link>

          <Link
            to="/premium"
            className="group relative flex items-center gap-3 text-white px-7 py-3.5 rounded-2xl font-semibold text-base transition-all duration-500 hover:scale-105 overflow-hidden"
            style={{
              background: `linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.4))`,
              boxShadow: `0 10px 30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)`,
              border: `2px solid ${colors.primary}40`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}20, rgba(0,0,0,0.5))`;
              e.currentTarget.style.boxShadow = `0 15px 40px ${colors.primary}40, inset 0 1px 0 rgba(255,255,255,0.2)`;
              e.currentTarget.style.border = `2px solid ${colors.primary}80`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.4))`;
              e.currentTarget.style.boxShadow = `0 10px 30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)`;
              e.currentTarget.style.border = `2px solid ${colors.primary}40`;
            }}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                background: `radial-gradient(circle at center, ${colors.primary}10, transparent 70%)`,
              }}
            />

            <div className="relative z-10 flex items-center gap-3">
              <Sparkles size={16} style={{ color: colors.primaryLight }} className="group-hover:animate-spin" />
              <span className="font-bold tracking-wide">View Premium</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}; 

export default Hero;
