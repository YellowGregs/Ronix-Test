import React, { useState } from 'react';
import { Copy, Code, Play, Star, CheckCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import Notification from './Notification';
import Footer from './Footer';

const Script: React.FC = () => {
  const [showNotification, setShowNotification] = useState(false);
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const scriptCode = `loadstring(game:HttpGet("https://api.luarmor.net/files/v3/loaders/7d8a2a1a9a562a403b52532e58a14065.lua"))()`;

  const supportedGames = [
    { 
      name: 'Dead Rails', 
      thumbnail: 'https://tr.rbxcdn.com/180DAY-f1fc69ef143ef773afb49f5b9f739e77/500/280/Image/Jpeg/noFilter',
      url: 'https://www.roblox.com/games/116495829188952'
    },
    { 
      name: 'Steal a Brainrot', 
      thumbnail: 'https://tr.rbxcdn.com/180DAY-ed9d6bce77bef487c201322fd2c26812/512/512/Image/Webp/noFilter',
      url: 'https://www.roblox.com/games/109983668079237'
    },
    { 
      name: 'Grow a Garden', 
      thumbnail: 'https://tr.rbxcdn.com/180DAY-c010566cf71816eb7b727ecf935d6e67/768/432/Image/Webp/noFilter',
      url: 'https://www.roblox.com/games/126884695634066'
    },
    { 
      name: 'Bloxfruits', 
      thumbnail: 'https://tr.rbxcdn.com/180DAY-e1ce51abae5188805c3fee78ec7f4d08/768/432/Image/Webp/noFilter',
      url: 'https://www.roblox.com/games/2753915549'
    },
    { 
      name: 'DIG', 
      thumbnail: 'https://static.beebom.com/wp-content/uploads/2025/06/Roblox-Dig-Release-Date-and-Time-event-page-image.jpg?quality=75&strip=all',
      url: 'https://www.roblox.com/games/126244816328678'
    },
  ];

  const handleCopyScript = () => {
    navigator.clipboard.writeText(scriptCode);
    setShowNotification(true);
  };

  const handleGameClick = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <>
      <Notification 
        message="Script copied to clipboard!"
        isVisible={showNotification}
        onClose={() => setShowNotification(false)}
      />
      
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32 pb-12 px-4 sm:px-6">
        <div className="text-center z-10 max-w-5xl mx-auto w-full">
          <div className="mb-12">
            <h1 
              className="font-orbitron font-black text-3xl sm:text-4xl md:text-5xl mb-6"
              style={{
                color: colors.primary,
                textShadow: `0 0 30px ${colors.primary}50`,
              }}
            >
              Ronix Script
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Copy our script and execute it in your Roblox executor.
            </p>
          </div>

          <div className="max-w-3xl mx-auto mb-12">
            <div 
              className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300"
              style={{ 
                borderColor: `${colors.primary}30`,
                background: `linear-gradient(135deg, rgba(0,0,0,0.5), rgba(0,0,0,0.3))`,
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 
                  className="font-semibold text-lg flex items-center gap-2"
                  style={{ color: colors.primary }}
                >
                  <Code size={20} />
                  Ronix Script
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Play size={14} />
                  <span>Ready to Execute</span>
                </div>
              </div>

              <div 
                className="bg-black/60 p-4 rounded-lg border font-mono text-sm text-gray-300 mb-4 relative group max-h-32 overflow-hidden"
                style={{ borderColor: `${colors.primary}20` }}
              >
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div 
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: colors.primary }}
                  ></div>
                </div>
                <div className="overflow-y-auto custom-scrollbar max-h-24">
                  <code className="break-all leading-relaxed block">
                    {scriptCode}
                  </code>
                </div>
              </div>

              <button
                onClick={handleCopyScript}
                className="w-full flex items-center justify-center gap-3 text-white px-6 py-3 rounded-xl font-semibold text-base transition-all duration-700 group relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`,
                  boxShadow: `0 8px 25px ${colors.primary}30`,
                }}
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700"
                  style={{
                    background: `linear-gradient(135deg, ${colors.primaryLight}, ${colors.primary}, ${colors.primaryLight})`,
                  }}
                ></div>
                
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-1000"
                  style={{
                    background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)`,
                    transform: 'translateX(-100%)',
                    animation: 'shimmer 2s ease-in-out infinite',
                  }}
                ></div>

                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div 
                    className="absolute inset-0 rounded-xl animate-ping"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}30, transparent)`,
                      animationDuration: '2.5s',
                    }}
                  ></div>
                </div>

                <div className="relative z-10 flex items-center gap-3 group-hover:scale-105 transition-transform duration-500">
                  <div 
                    className="flex items-center justify-center w-8 h-8 rounded-full transition-all duration-500 group-hover:rotate-12"
                    style={{
                      background: `linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))`,
                      boxShadow: `0 0 15px ${colors.primary}60`,
                    }}
                  >
                    <Copy size={16} className="text-white drop-shadow-lg" />
                  </div>
                  <span className="font-semibold tracking-wide">Copy Script</span>
                </div>

                <div 
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(to right, transparent, ${colors.primary}, transparent)`,
                    boxShadow: `0 0 10px ${colors.primary}`,
                  }}
                ></div>
              </button>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div 
              className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 border"
              style={{ borderColor: `${colors.primary}20` }}
            >
              <h3 
                className="font-semibold mb-6 text-lg text-center flex items-center justify-center gap-2"
                style={{ color: colors.primary }}
              >
                <Star size={20} />
                Supported Games
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {supportedGames.map((game, index) => (
                  <div 
                    key={index} 
                    className="group relative bg-black/40 rounded-xl p-4 border transition-all duration-300 hover:scale-105 overflow-hidden cursor-pointer"
                    style={{ borderColor: `${colors.primary}20` }}
                    onClick={() => handleGameClick(game.url)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = `${colors.primary}60`;
                      e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}08, rgba(0,0,0,0.4))`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = `${colors.primary}20`;
                      e.currentTarget.style.background = 'rgba(0, 0, 0, 0.4)';
                    }}
                  >
                    <div 
                      className="w-full h-32 rounded-lg mb-3 flex items-center justify-center border overflow-hidden"
                      style={{ 
                        backgroundColor: 'rgba(0, 0, 0, 0.6)',
                        borderColor: `${colors.primary}30`
                      }}
                    >
                      {game.thumbnail ? (
                        <img 
                          src={game.thumbnail} 
                          alt={game.name}
                          className="w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-110"
                          style={{ objectFit: 'cover' }}
                        />
                      ) : (
                        <div className="text-gray-500 text-sm">No Image</div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <h4 className="text-white font-medium text-sm group-hover:text-gray-100 transition-colors duration-300">
                        {game.name}
                      </h4>
                      <div 
                        className="flex items-center justify-center w-6 h-6 rounded-full transition-all duration-300 group-hover:scale-110"
                        style={{ backgroundColor: `${colors.primary}20` }}
                      >
                        <CheckCircle size={12} style={{ color: colors.primaryLight }} />
                      </div>
                    </div>

                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"
                      style={{
                        boxShadow: `0 15px 30px ${colors.primary}20`,
                      }}
                    ></div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-black/20 rounded-xl border" style={{ borderColor: `${colors.primary}15` }}>
                <p className="text-gray-300 text-sm text-center">
                  Copy the script above and paste it into your executor that supported these games.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default Script;
