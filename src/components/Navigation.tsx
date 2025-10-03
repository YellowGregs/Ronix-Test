import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaDiscord } from 'react-icons/fa';
import { Palette, Menu, X } from 'lucide-react';
import { useTheme, Theme } from '../context/ThemeContext';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme, getThemeColors } = useTheme();
  const location = useLocation();
  const colors = getThemeColors();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Download', path: '/download' },
    // { name: 'Script', path: '/script' },
    // { name: 'Get Key', path: '/get-key' },
    { name: 'Premium', path: '/premium' },
    { name: 'Contributors', path: '/contribution' },
  ];

  const themes: { name: string; value: Theme; color: string }[] = [
    { name: 'Orange', value: 'purple', color: '#F97316' },
    { name: 'Purple', value: 'orange', color: '#A855F7' },
    { name: 'Gray', value: 'gray', color: '#6B7280' },
    { name: 'Phrog', value: 'green', color: '#10B981' },
    { name: 'Red', value: 'red', color: '#EF4444' },
    { name: 'Blue', value: 'blue', color: '#3B82F6' },
  ];

  const handleNavClick = (path: string) => {
    if (path.includes('#')) {
      const element = document.querySelector(path.split('#')[1]);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-effect-nav shadow-2xl scale-[0.98]'
            : 'bg-black/40 border-2 backdrop-blur-xl'
        } rounded-3xl px-6 py-3`}
        style={{
          borderColor: isScrolled ? `${colors.primary}50` : `${colors.primary}25`,
          boxShadow: isScrolled
            ? `0 20px 60px -10px ${colors.primary}30, 0 0 100px -20px ${colors.primary}20, inset 0 1px 0 rgba(255,255,255,0.1)`
            : `0 8px 32px -8px ${colors.primary}15, inset 0 1px 0 rgba(255,255,255,0.05)`,
          minWidth: '1000px',
          maxWidth: '1050px',
          background: isScrolled
            ? `linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.75) 100%)`
            : `linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.3) 100%)`,
        }}
      >
        <div className="flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center group">
            <div className="relative">
              <h1
                className="font-orbitron font-black text-2xl transition-all duration-300 cursor-pointer relative z-10"
                style={{
                  color: colors.primary,
                  textShadow: `0 0 30px ${colors.primary}60, 0 0 15px ${colors.primary}40`,
                }}
              >
                RONIX
              </h1>
              <div
                className="absolute -inset-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"
                style={{
                  background: `radial-gradient(circle, ${colors.primary}30, transparent 70%)`,
                }}
              ></div>
            </div>
          </Link>

          <div className="hidden sm:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`relative text-gray-300 hover:text-white transition-all duration-300 font-semibold text-sm tracking-wide group py-2.5 px-4 rounded-xl font-orbitron ${
                  location.pathname === item.path ? 'text-white' : ''
                }`}
                style={{
                  backgroundColor: location.pathname === item.path ? `${colors.primary}20` : 'transparent',
                  border: location.pathname === item.path ? `1px solid ${colors.primary}40` : '1px solid transparent',
                  boxShadow: location.pathname === item.path ? `0 0 20px ${colors.primary}20, inset 0 1px 0 rgba(255,255,255,0.1)` : 'none',
                }}
              >
                <span className="relative z-10">{item.name}</span>
                {location.pathname === item.path && (
                  <div
                    className="absolute inset-0 rounded-xl opacity-50"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}15, transparent)`,
                    }}
                  ></div>
                )}
                <span
                  className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${colors.primaryLight}, ${colors.primary}, ${colors.primaryLight}, transparent)`,
                    boxShadow: `0 0 8px ${colors.primary}60`,
                  }}
                ></span>
                <span
                  className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-0 h-1 transition-all duration-300 group-hover:w-3/4 rounded-full blur-sm opacity-0 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${colors.primary}80, transparent)`,
                  }}
                ></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <div className="relative group">
              <button
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className="flex items-center justify-center w-11 h-11 border-2 rounded-xl transition-all duration-300 hover:scale-105 relative overflow-hidden"
                style={{
                  borderColor: showThemeMenu ? `${colors.primary}60` : `${colors.primary}30`,
                  backgroundColor: showThemeMenu ? `${colors.primary}20` : 'rgba(0,0,0,0.4)',
                  boxShadow: showThemeMenu
                    ? `0 0 30px ${colors.primary}40, inset 0 1px 0 rgba(255,255,255,0.1)`
                    : `0 0 15px ${colors.primary}10`,
                }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  style={{
                    background: `radial-gradient(circle at center, ${colors.primary}25, transparent 70%)`,
                  }}
                ></div>
                <div className="relative z-10">
                  <Palette size={18} style={{ color: colors.primaryLight }} />
                </div>
              </button>

              {showThemeMenu && (
                <div 
                  className="absolute top-12 right-0 bg-black/95 backdrop-blur-xl border rounded-2xl p-4 min-w-[160px] shadow-2xl"
                  style={{ 
                    borderColor: `${colors.primary}40`,
                    boxShadow: `0 25px 50px ${colors.primary}30, 0 0 100px ${colors.primary}20`,
                    animation: 'dropdown 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards'
                  }}
                >
                  <div className="mb-3">
                    <h4 
                      className="text-xs font-semibold uppercase tracking-wider font-orbitron"
                      style={{ color: colors.primary }}
                    >
                      Choose Theme
                    </h4>
                  </div>
                  {themes.map((themeOption) => (
                    <button
                      key={themeOption.value}
                      onClick={() => {
                        setTheme(themeOption.value);
                        setShowThemeMenu(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-sm transition-all duration-300 font-orbitron group/theme relative overflow-hidden ${
                        theme === themeOption.value ? 'scale-105' : 'hover:scale-102'
                      }`}
                      style={{
                        background: theme === themeOption.value 
                          ? `linear-gradient(135deg, ${themeOption.color}20, ${themeOption.color}10)` 
                          : 'transparent',
                        border: theme === themeOption.value 
                          ? `1px solid ${themeOption.color}40` 
                          : '1px solid transparent',
                      }}
                      onMouseEnter={(e) => {
                        if (theme !== themeOption.value) {
                          e.currentTarget.style.background = `linear-gradient(135deg, ${themeOption.color}15, ${themeOption.color}05)`;
                          e.currentTarget.style.border = `1px solid ${themeOption.color}30`;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (theme !== themeOption.value) {
                          e.currentTarget.style.background = 'transparent';
                          e.currentTarget.style.border = '1px solid transparent';
                        }
                      }}
                    >
                      <div 
                        className="absolute inset-0 opacity-0 group-hover/theme:opacity-100 transition-all duration-300"
                        style={{
                          background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)`,
                          transform: 'translateX(-100%)',
                        }}
                      ></div>
                      <div
                        className={`w-4 h-4 rounded-full border-2 transition-all duration-300 relative ${
                          theme === themeOption.value ? 'scale-110' : 'group-hover/theme:scale-105'
                        }`}
                        style={{ 
                          backgroundColor: themeOption.color,
                          borderColor: theme === themeOption.value ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.2)',
                          boxShadow: theme === themeOption.value 
                            ? `0 0 15px ${themeOption.color}60, 0 0 30px ${themeOption.color}30` 
                            : `0 0 8px ${themeOption.color}40`,
                        }}
                      >
                        {theme === themeOption.value && (
                          <div 
                            className="absolute inset-0 rounded-full animate-ping"
                            style={{ 
                              backgroundColor: themeOption.color,
                              animationDuration: '2s'
                            }}
                          ></div>
                        )}
                      </div>
                      <span 
                        className={`transition-all duration-300 relative z-10 ${
                          theme === themeOption.value ? 'text-white font-semibold' : 'text-gray-300'
                        }`}
                      >
                        {themeOption.name}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => window.open('https://discord.com/invite/ronix', '_blank')}
              className="flex items-center justify-center w-11 h-11 border-2 rounded-xl transition-all duration-300 hover:scale-110 group relative overflow-hidden"
              style={{
                borderColor: `${colors.primary}30`,
                backgroundColor: 'rgba(0,0,0,0.4)',
                boxShadow: `0 0 15px ${colors.primary}10`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = `${colors.primary}20`;
                e.currentTarget.style.borderColor = `${colors.primary}60`;
                e.currentTarget.style.boxShadow = `0 0 25px ${colors.primary}30, inset 0 1px 0 rgba(255,255,255,0.1)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.4)';
                e.currentTarget.style.borderColor = `${colors.primary}30`;
                e.currentTarget.style.boxShadow = `0 0 15px ${colors.primary}10`;
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{
                  background: `radial-gradient(circle at center, ${colors.primary}20, transparent 70%)`,
                }}
              ></div>
              <FaDiscord
                className="text-gray-300 group-hover:text-white transition-colors duration-300 relative z-10"
                size={18}
              />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="sm:hidden flex items-center justify-center w-10 h-10 bg-black/30 border rounded-xl transition-all duration-200"
              style={{ borderColor: `${colors.primary}30` }}
            >
              {isMobileMenuOpen ? (
                <X size={16} style={{ color: colors.primaryLight }} />
              ) : (
                <Menu size={16} style={{ color: colors.primaryLight }} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 sm:hidden">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
          
          <div
            className="absolute top-20 left-4 right-4 bg-black/95 backdrop-blur-xl border rounded-2xl p-4 animate-slideDown shadow-2xl"
            style={{ 
              borderColor: `${colors.primary}40`,
              boxShadow: `0 15px 30px ${colors.primary}30, 0 0 60px ${colors.primary}20`,
              background: `linear-gradient(135deg, rgba(0,0,0,0.95), rgba(0,0,0,0.9))`,
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 
                className="font-orbitron font-bold text-lg"
                style={{
                  color: colors.primary,
                  textShadow: `0 0 20px ${colors.primary}60`,
                }}
              >
                Navigation
              </h3>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center w-8 h-8 rounded-lg border transition-all duration-300 hover:scale-110"
                style={{
                  borderColor: `${colors.primary}30`,
                  backgroundColor: `${colors.primary}10`,
                }}
              >
                <X size={14} style={{ color: colors.primaryLight }} />
              </button>
            </div>

            <div 
              className="h-px mb-4 rounded-full"
              style={{
                background: `linear-gradient(to right, transparent, ${colors.primary}60, ${colors.primaryLight}40, ${colors.primary}60, transparent)`,
                boxShadow: `0 0 10px ${colors.primary}40`,
              }}
            />

            <div className="space-y-2 mb-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className="flex items-center justify-between p-3 rounded-xl transition-all duration-300 group border font-orbitron relative overflow-hidden"
                  style={{
                    borderColor: location.pathname === item.path ? `${colors.primary}60` : `${colors.primary}25`,
                    background: location.pathname === item.path 
                      ? `linear-gradient(135deg, ${colors.primary}15, ${colors.primaryLight}08)` 
                      : `linear-gradient(135deg, ${colors.primary}08, rgba(0,0,0,0.2))`,
                    boxShadow: location.pathname === item.path 
                      ? `0 4px 15px ${colors.primary}20` 
                      : 'none',
                  }}
                  onMouseEnter={(e) => {
                    if (location.pathname !== item.path) {
                      e.currentTarget.style.borderColor = `${colors.primary}50`;
                      e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}12, ${colors.primaryLight}06)`;
                      e.currentTarget.style.boxShadow = `0 3px 10px ${colors.primary}15`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (location.pathname !== item.path) {
                      e.currentTarget.style.borderColor = `${colors.primary}25`;
                      e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}08, rgba(0,0,0,0.2))`;
                      e.currentTarget.style.boxShadow = 'none';
                    }
                  }}
                >
                  {location.pathname === item.path && (
                    <div 
                      className="absolute inset-0 opacity-30"
                      style={{
                        background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)`,
                        animation: 'shimmer 3s ease-in-out infinite',
                      }}
                    />
                  )}
                  
                  <div className="relative z-10 flex items-center gap-3">
                    <div 
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        location.pathname === item.path ? 'scale-125 animate-pulse' : 'group-hover:scale-110'
                      }`}
                      style={{ 
                        backgroundColor: location.pathname === item.path ? colors.primary : colors.primaryLight,
                        boxShadow: location.pathname === item.path ? `0 0 8px ${colors.primary}60` : 'none',
                      }}
                    />
                    <span 
                      className={`font-medium text-base transition-all duration-300 ${
                        location.pathname === item.path ? 'text-white font-semibold' : 'text-gray-200 group-hover:text-white'
                      }`}
                    >
                      {item.name}
                    </span>
                  </div>
                  
                  <div 
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all duration-300 ${
                      location.pathname === item.path ? 'scale-110' : 'group-hover:scale-105'
                    }`}
                    style={{
                      borderColor: location.pathname === item.path ? colors.primary : `${colors.primary}40`,
                      backgroundColor: location.pathname === item.path ? `${colors.primary}20` : `${colors.primary}10`,
                    }}
                  >
                    <div 
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: colors.primaryLight }}
                    />
                  </div>
                </Link>
              ))}
            </div>

            <div 
              className="border-t pt-4" 
              style={{ 
                borderColor: `${colors.primary}30`,
                borderImage: `linear-gradient(to right, transparent, ${colors.primary}60, transparent) 1`,
              }}
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <Palette size={16} style={{ color: colors.primary }} />
                <h4 
                  className="text-white font-semibold text-sm font-orbitron"
                  style={{ color: colors.primaryLight }}
                >
                  Choose Theme
                </h4>
              </div>
              
              <div className="grid grid-cols-5 gap-2">
                {themes.map((themeOption) => (
                  <button
                    key={themeOption.value}
                    onClick={() => {
                      setTheme(themeOption.value);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 border font-orbitron group relative overflow-hidden ${
                      theme === themeOption.value ? 'scale-105' : 'hover:scale-105'
                    }`}
                    style={{
                      borderColor: theme === themeOption.value ? `${themeOption.color}60` : `${themeOption.color}30`,
                      background: theme === themeOption.value 
                        ? `linear-gradient(135deg, ${themeOption.color}20, ${themeOption.color}10)` 
                        : `linear-gradient(135deg, ${themeOption.color}08, rgba(0,0,0,0.2))`,
                      boxShadow: theme === themeOption.value 
                        ? `0 4px 15px ${themeOption.color}25` 
                        : 'none',
                    }}
                  >
                    {theme === themeOption.value && (
                      <div 
                        className="absolute inset-0 opacity-40"
                        style={{
                          background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)`,
                          animation: 'shimmer 2s ease-in-out infinite',
                        }}
                      />
                    )}
                    
                    <div
                      className={`w-4 h-4 rounded-full mb-1 border-2 transition-all duration-300 relative ${
                        theme === themeOption.value ? 'scale-110' : 'group-hover:scale-105'
                      }`}
                      style={{ 
                        backgroundColor: themeOption.color,
                        borderColor: theme === themeOption.value ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.2)',
                        boxShadow: theme === themeOption.value 
                          ? `0 0 8px ${themeOption.color}50` 
                          : `0 0 8px ${themeOption.color}40`,
                      }}
                    >
                      {theme === themeOption.value && (
                        <div 
                          className="absolute inset-0 rounded-full animate-ping"
                          style={{ 
                            backgroundColor: themeOption.color,
                            animationDuration: '2s'
                          }}
                        />
                      )}
                    </div>
                    
                    <span 
                      className={`text-xs font-medium transition-all duration-300 relative z-10 ${
                        theme === themeOption.value ? 'text-white font-semibold' : 'text-gray-300 group-hover:text-white'
                      }`}
                    >
                      {themeOption.name}
                    </span>
                  </button>
                ))}
              </div>
              
              <div className="mt-3 text-center">
                <div 
                  className="inline-flex items-center gap-2 px-2 py-1 rounded-full border text-xs"
                  style={{
                    backgroundColor: `${colors.primary}15`,
                    borderColor: `${colors.primary}40`,
                    color: colors.primaryLight
                  }}
                >
                  <div 
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: colors.primary }}
                  />
                  <span>Current: {themes.find(t => t.value === theme)?.name}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
