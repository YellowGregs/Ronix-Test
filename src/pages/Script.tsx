import React from 'react';
import { FaPlay, FaHammer, FaClock, FaLeaf, FaBrain, FaGamepad, FaTree, FaCode } from 'react-icons/fa';

const Script: React.FC = () => {
  const supportedGames = [
    {
      name: 'Grow A Garden',
      thumbnail: 'https://tr.rbxcdn.com/180DAY-13e553128d0d57d55249555a37870fb5/768/432/Image/Webp/noFilter',
      status: 'in-development',
      statusColor: 'text-orange-400',
      statusBg: 'bg-orange-400/10',
      statusBorder: 'border-orange-400/20'
    },
    {
      name: 'Steal A Brainrot',
      thumbnail: 'https://tr.rbxcdn.com/180DAY-a5434f50e5846e446aab631fbf0a92e7/768/432/Image/Webp/noFilter',
      status: 'in-development',
      statusColor: 'text-orange-400',
      statusBg: 'bg-orange-400/10',
      statusBorder: 'border-orange-400/20'
    },
    {
      name: 'Ink Games',
      thumbnail: 'https://tr.rbxcdn.com/180DAY-eeb754830041c5f9ddfd168242949f14/768/432/Image/Webp/noFilter',
      status: 'in-development',
      statusColor: 'text-orange-400',
      statusBg: 'bg-orange-400/10',
      statusBorder: 'border-orange-400/20'
    },
    {
      name: '99 Nights In The Forest',
      thumbnail: 'https://tr.rbxcdn.com/180DAY-643b9b9285f3bd9b63cf392db12a4d87/768/432/Image/Webp/noFilter',
      status: 'in-development',
      statusColor: 'text-orange-400',
      statusBg: 'bg-orange-400/10',
      statusBorder: 'border-orange-400/20'
    }
  ];

  return (
    <div className="min-h-screen pt-28 pb-16 animate-fade-in relative overflow-hidden">
      <div className="fixed inset-0 -z-20 overflow-hidden">
        <div className="absolute -top-96 -left-96 w-[700px] h-[700px] bg-gradient-to-br from-yellow-500/12 via-orange-500/8 to-red-500/10 rounded-full blur-3xl animate-blob-slow opacity-50"></div>
        <div className="absolute -bottom-96 -right-96 w-[800px] h-[800px] bg-gradient-to-tr from-purple-500/10 via-pink-500/8 to-blue-500/12 rounded-full blur-3xl animate-blob-slower opacity-40"></div>
        <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-gradient-to-bl from-cyan-400/8 via-blue-500/6 to-indigo-500/10 rounded-full blur-3xl animate-blob-medium opacity-35"></div>

        {[...Array(45)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() > 0.8 ? '2px' : '1px',
              height: Math.random() > 0.8 ? '2px' : '1px',
              opacity: 0.2 + Math.random() * 0.5,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <div className="mb-16">
            <div className="inline-flex items-center space-x-3 mb-6 group">
              <div className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-primary/30 group-hover:ring-primary/50 transition-all duration-300">
                <div className="w-full h-full bg-primary-glow border border-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <FaCode className="w-8 h-8 text-primary-gradient" />
                </div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 hover:scale-105 transition-transform duration-500">
              <span className="text-primary-gradient">
                Scripts
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12 hover:text-gray-200 transition-colors duration-300">
              Our Scripts
            </p>
          </div>

          <div className="max-w-2xl mx-auto mb-16">
            <div className="relative group hover:scale-105 transition-transform duration-500">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600/20 to-orange-500/20 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
              
              <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-800/50 rounded-3xl p-12">
                <div className="flex flex-col items-center space-y-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                    <FaHammer className="w-12 h-12 text-yellow-400" />
                  </div>
                  
                  <div className="text-center">
                    <h2 className="text-3xl font-bold mb-4 text-white">
                      Work in Progress
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                      Our script page is currently under development.
                    </p>
                    
                    <div className="inline-flex items-center space-x-3 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-6 py-3 hover:bg-yellow-500/15 hover:border-yellow-500/30 transition-all duration-300">
                      <FaClock className="w-4 h-4 text-yellow-400 animate-pulse" />
                      <span className="text-sm text-yellow-300 font-medium">Coming Soon</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300">
              SUPPORTED GAMES
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {supportedGames.map((game, index) => (
                <div key={index} className="group relative hover:scale-105 transition-transform duration-300">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-from/20 to-primary-to/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  
                  <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 hover:border-primary rounded-2xl p-6 transition-all duration-300 hover:bg-gray-900/70">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-10 rounded-lg overflow-hidden border border-gray-700/50 group-hover:border-primary transition-colors duration-300">
                          <img 
                            src={game.thumbnail} 
                            alt={game.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white mb-1 group-hover:text-primary-gradient transition-colors duration-300">{game.name}</h3>
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded-full ${game.statusBg} ${game.statusBorder} border flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <div className={`w-2 h-2 rounded-full ${game.statusColor.replace('text-', 'bg-')}`}></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 flex justify-center">
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 rounded-xl p-4">
                <div className="flex items-center space-x-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <span className="text-gray-300">Working</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-orange-400"></div>
                    <span className="text-gray-300">In Development / Updating</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <span className="text-gray-300">Down</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Script;
