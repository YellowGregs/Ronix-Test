import React, { useState } from 'react';
import { Copy, Code, Play, Star, CheckCircle, Terminal, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import Footer from './Footer';

const Script: React.FC = () => {
  const [isCopied, setIsCopied] = useState(false);
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const loadstring = `loadstring(game:HttpGet("https://api.luarmor.net/files/v3/loaders/7d8a2a1a9a562a403b52532e58a14065.lua"))()`;

  const supported_game = [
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
    navigator.clipboard.writeText(loadstring);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleGameClick = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <>
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32 pb-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto w-full"> 
          <div className="text-center mb-12">
            
            <h1 
              className="font-orbitron font-bold text-2xl sm:text-3xl mb-4"
              style={{
                color: colors.primary,
                textShadow: `0 0 20px ${colors.primary}50`,
              }}
            >
              Ronix Script
            </h1>
            <p className="text-gray-300 leading-relaxed max-w-xl mx-auto">
              Copy our script and execute it in your Roblox executor to get started.
            </p>
          </div>

          <div className="mb-12">
            <div 
              className="bg-black/40 backdrop-blur-sm rounded-xl p-6 border transition-all duration-300"
              style={{ 
                borderColor: `${colors.primary}30`,
                background: `linear-gradient(135deg, rgba(0,0,0,0.5), rgba(0,0,0,0.3))`,
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="flex items-center justify-center w-8 h-8 rounded-lg"
                    style={{ 
                      backgroundColor: `${colors.primary}15`,
                      color: colors.primary
                    }}
                  >
                    <Code size={16} />
                  </div>
                  <h3 className="text-white font-semibold">Ronix Script</h3>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <div 
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: '#10B981' }}
                  ></div>
                  <span>Ready to Execute</span>
                </div>
              </div>

              <div 
                className="bg-black/60 p-4 rounded-lg border font-mono text-sm text-gray-300 mb-4 relative group"
                style={{ borderColor: `${colors.primary}20` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 overflow-x-auto custom-scrollbar py-1">
                    <code className="whitespace-nowrap block leading-relaxed select-text">
                      {loadstring}
                    </code>
                  </div>
                  <button
                    onClick={handleCopyScript}
                    className="flex items-center justify-center w-8 h-8 rounded-lg border transition-all duration-200 hover:scale-110 flex-shrink-0"
                    style={{ 
                      borderColor: isCopied ? '#10B981' : `${colors.primary}40`,
                      backgroundColor: isCopied ? '#10B98120' : `${colors.primary}10`,
                      color: isCopied ? '#10B981' : colors.primaryLight
                    }}
                  >
                    <Copy size={14} />
                  </button>
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: colors.primary }}
                  ></div>
                  <span>Click copy button to copy script</span>
                </div>
              </div>

              <button
                onClick={handleCopyScript}
                className="w-full flex items-center justify-center gap-3 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 group relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`,
                  boxShadow: `0 6px 20px ${colors.primary}30`,
                }}
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${colors.primaryLight}, ${colors.primary})`,
                  }}
                ></div>

                <div className="relative z-10 flex items-center gap-3">
                  <div 
                    className="flex items-center justify-center w-6 h-6 rounded-full"
                    style={{
                      background: `linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))`,
                    }}
                  >
                    <Copy size={12} className="text-white" />
                  </div>
                  <span>{isCopied ? 'Copied!' : 'Copy Script'}</span>
                </div>
              </button>
            </div>
          </div>

          <div>
            <div 
              className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border"
              style={{ borderColor: `${colors.primary}20` }}
            >
              <div className="flex items-center justify-center gap-2 mb-6">
                <Star size={18} style={{ color: colors.primary }} />
                <h3 className="font-semibold text-lg text-white text-center">
                  Supported Games
                </h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {supported_game.map((game, index) => (
                  <div 
                    key={index} 
                    className="group relative bg-black/40 rounded-lg p-4 border transition-all duration-300 hover:scale-105 overflow-hidden cursor-pointer"
                    style={{ borderColor: `${colors.primary}20` }}
                    onClick={() => handleGameClick(game.url)}
                  >
                    <div 
                      className="w-full h-24 rounded-lg mb-3 flex items-center justify-center border overflow-hidden"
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
                        className="flex items-center justify-center w-5 h-5 rounded-full transition-all duration-300 group-hover:scale-110"
                        style={{ backgroundColor: `${colors.primary}20` }}
                      >
                        <CheckCircle size={10} style={{ color: colors.primaryLight }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-black/20 rounded-lg border flex items-center gap-3" style={{ borderColor: `${colors.primary}15` }}>
                <Zap size={16} style={{ color: colors.primary }} />
                <p className="text-gray-300 text-sm">
                  Copy the script above and paste it into your executor in these support games.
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
