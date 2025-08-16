import React, { useState } from 'react';
import { useTheme, Theme } from './ThemeProvider';
import { FaPalette, FaCheck } from 'react-icons/fa';

const ThemeSelector: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themes: { name: Theme; label: string; colors: string; preview: string }[] = [
    { name: 'normal', label: 'Blue', colors: 'from-blue-500 to-blue-600', preview: 'bg-gradient-to-r from-blue-500 to-blue-600' },
    { name: 'white', label: 'Gray', colors: 'from-gray-400 to-gray-500', preview: 'bg-gradient-to-r from-gray-400 to-gray-500' },
    { name: 'red', label: 'Red', colors: 'from-red-500 to-red-600', preview: 'bg-gradient-to-r from-red-500 to-red-600' },
    { name: 'purple', label: 'Purple', colors: 'from-purple-500 to-purple-600', preview: 'bg-gradient-to-r from-purple-500 to-purple-600' },
    { name: 'orange', label: 'Orange', colors: 'from-orange-500 to-orange-600', preview: 'bg-gradient-to-r from-orange-500 to-orange-600' }
  ];

  const currentTheme = themes.find(t => t.name === theme);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-gray-300 hover:text-white hover:border-gray-600/70 hover:bg-gray-800/70 transition-all duration-500 group"
      >
        <FaPalette className="w-4 h-4 transition-transform duration-500 group-hover:scale-110" />
        <span className="text-sm font-medium">Theme</span>
        <div className={`w-4 h-4 rounded-full ${currentTheme?.preview || 'bg-gradient-to-r from-blue-500 to-cyan-500'} ring-2 ring-white/20 transition-all duration-500 group-hover:scale-110`}></div>
      </button>

      <div className={`absolute top-full right-0 mt-3 w-56 bg-gray-900/95 backdrop-blur-2xl border border-gray-700/50 rounded-2xl shadow-2xl shadow-black/30 z-50 overflow-hidden transition-all duration-500 ease-out origin-top ${
        isOpen 
          ? 'opacity-100 scale-100 translate-y-0 max-h-96' 
          : 'opacity-0 scale-95 -translate-y-4 pointer-events-none max-h-0'
      }`}>
          <div className="p-3">
            <div className="text-xs font-medium text-gray-400 px-3 py-2 mb-2">Choose Theme</div>
            {themes.map((themeOption, index) => (
              <button
                key={themeOption.name}
                onClick={() => {
                  setTheme(themeOption.name);
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-gray-800/50 transition-all duration-500 group hover:scale-105 relative overflow-hidden"
                style={{ 
                  animationDelay: `${index * 50}ms`,
                  animation: isOpen ? 'slideInLeft 0.4s ease-out forwards' : 'none'
                }}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-5 h-5 rounded-full ${themeOption.preview} ring-2 ring-white/20 transition-all duration-500 group-hover:scale-110`}></div>
                  <span className="text-sm text-gray-300 group-hover:text-white font-medium transition-colors duration-500">
                    {themeOption.label}
                  </span>
                </div>
                {theme === themeOption.name && (
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-green-500/20 border border-green-500/30">
                    <FaCheck className="w-3 h-3 text-green-400" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              </button>
            ))}
          </div>
        </div>
    </div>
  );
};

export default ThemeSelector;