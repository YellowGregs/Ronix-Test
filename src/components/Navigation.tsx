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

  // Home, Download, Script, and Get Key nav items
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Download', path: '/download' },
    { name: 'Script', path: '/script' },
    { name: 'Get Key', path: '/get-key' },
  ];

  const themes: { name: string; value: Theme; color: string }[] = [
    { name: 'Purple', value: 'purple', color: '#8B5CF6' },
    { name: 'Gray', value: 'gray', color: '#6B7280' },
    { name: 'Green', value: 'green', color: '#10B981' },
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
        className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-effect-nav shadow-xl scale-95'
            : 'bg-black/30 border backdrop-blur-md'
        } rounded-2xl px-8 py-4`}
        style={{
          borderColor: isScrolled ? `${colors.primary}40` : `${colors.primary}20`,
          boxShadow: isScrolled ? `0 25px 50px ${colors.primary}20` : undefined,
          minWidth: '750px',
          maxWidth: '850px',
        }}
      >
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <h1 
              className="font-orbitron font-black text-xl transition-all duration-200 hover:scale-105 cursor-pointer"
              style={{
                color: colors.primary,
                textShadow: `0 0 20px ${colors.primary}50`,
              }}
            >
              RONIX
            </h1>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden sm:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => handleNavClick(item.path)}
                className="relative text-gray-300 hover:text-white transition-all duration-300 font-medium text-sm tracking-wide group py-2 font-orbitron"
              >
                {item.name}
                {/* Clean underline effect */}
                <span 
                  className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${colors.primaryLight}, ${colors.primary}, ${colors.primaryLight}, transparent)`,
                    boxShadow: `0 0 8px ${colors.primary}60`,
                  }}
                ></span>
                {/* Secondary glow layer */}
                <span 
                  className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-0 h-1 transition-all duration-300 group-hover:w-3/4 rounded-full blur-sm opacity-0 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${colors.primary}80, transparent)`,
                  }}
                ></span>
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-3">
            {/* Theme Selector */}
            <div className="relative">
              <button
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className="flex items-center justify-center w-10 h-10 bg-black/30 border rounded-xl transition-all duration-200 hover:scale-105"
                style={{
                  borderColor: `${colors.primary}30`,
                  backgroundColor: showThemeMenu ? `${colors.primary}15` : undefined,
                }}
              >
                <Palette size={16} style={{ color: colors.primaryLight }} />
              </button>

              {showThemeMenu && (
                <div className="absolute top-12 right-0 bg-black/95 backdrop-blur-md border rounded-xl p-3 min-w-[140px] animate-slideDown"
                     style={{ borderColor: `${colors.primary}30` }}>
                  {themes.map((themeOption) => (
                    <button
                      key={themeOption.value}
                      onClick={() => {
                        setTheme(themeOption.value);
                        setShowThemeMenu(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-all duration-150 font-orbitron ${
                        theme === themeOption.value ? 'bg-white/10' : 'hover:bg-white/5'
                      }`}
                    >
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: themeOption.color }}
                      ></div>
                      <span className="text-gray-300">{themeOption.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Discord Button */}
            <button 
              className="flex items-center justify-center w-10 h-10 bg-black/30 border rounded-xl transition-all duration-200 hover:scale-105 group"
              style={{
                borderColor: `${colors.primary}30`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = `${colors.primary}15`;
                e.currentTarget.style.borderColor = `${colors.primary}60`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.3)';
                e.currentTarget.style.borderColor = `${colors.primary}30`;
              }}
            >
              <FaDiscord 
                className="text-gray-300 group-hover:text-white transition-colors duration-200" 
                size={14}
              />
            </button>

            {/* Mobile Menu Button */}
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

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 sm:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
          
          {/* Menu Content */}
          <div 
            className="absolute top-20 left-4 right-4 bg-black/95 backdrop-blur-md border rounded-2xl p-6 animate-slideDown"
            style={{ 
              borderColor: `${colors.primary}40`,
              boxShadow: `0 25px 50px ${colors.primary}30`,
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 
                className="font-orbitron font-bold text-lg"
                style={{
                  color: colors.primary,
                  textShadow: `0 0 15px ${colors.primary}50`,
                }}
              >
                Menu
              </h3>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200 hover:bg-white/10"
              >
                <X size={16} style={{ color: colors.primaryLight }} />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="space-y-3 mb-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className="flex items-center justify-between p-4 rounded-xl transition-all duration-200 group border font-orbitron"
                  style={{
                    borderColor: `${colors.primary}20`,
                    background: `linear-gradient(135deg, ${colors.primary}05, transparent)`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${colors.primary}60`;
                    e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}15, ${colors.primaryLight}05)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `${colors.primary}20`;
                    e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}05, transparent)`;
                  }}
                >
                  <span className="text-white font-medium text-base">{item.name}</span>
                  <div 
                    className="w-2 h-2 rounded-full transition-all duration-200 group-hover:scale-125"
                    style={{ backgroundColor: colors.primary }}
                  ></div>
                </Link>
              ))}
            </div>

            {/* Theme Selector in Mobile */}
            <div className="border-t pt-4" style={{ borderColor: `${colors.primary}20` }}>
              <h4 className="text-gray-300 font-medium mb-3 text-sm font-orbitron">Choose Theme</h4>
              <div className="grid grid-cols-5 gap-2">
                {themes.map((themeOption) => (
                  <button
                    key={themeOption.value}
                    onClick={() => {
                      setTheme(themeOption.value);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex flex-col items-center p-3 rounded-xl transition-all duration-200 border font-orbitron ${
                      theme === themeOption.value 
                        ? 'border-white/30 bg-white/10' 
                        : 'border-transparent hover:bg-white/5'
                    }`}
                  >
                    <div
                      className="w-4 h-4 rounded-full mb-1"
                      style={{ backgroundColor: themeOption.color }}
                    ></div>
                    <span className="text-gray-300 text-xs">{themeOption.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;