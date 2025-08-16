import React from 'react';
import { FaShoppingBag, FaHammer, FaClock, FaShieldAlt, FaBolt, FaGift } from 'react-icons/fa';

const Shop: React.FC = () => {
  return (
    <div className="min-h-screen pt-28 pb-16 animate-fade-in relative overflow-hidden">
      <div className="fixed inset-0 -z-20 overflow-hidden">
        <div className="absolute -top-96 -right-96 w-[700px] h-[700px] bg-gradient-to-br from-purple-500/15 via-pink-500/10 to-blue-500/12 rounded-full blur-3xl animate-blob-slow opacity-55"></div>
        <div className="absolute -bottom-96 -left-96 w-[800px] h-[800px] bg-gradient-to-tr from-indigo-500/12 via-purple-500/8 to-pink-500/10 rounded-full blur-3xl animate-blob-slower opacity-45"></div>
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-gradient-to-bl from-pink-400/10 via-purple-500/6 to-indigo-500/12 rounded-full blur-3xl animate-blob-medium opacity-40"></div>

        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() > 0.75 ? '2px' : '1px',
              height: Math.random() > 0.75 ? '2px' : '1px',
              opacity: 0.2 + Math.random() * 0.6,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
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
                  <FaShoppingBag className="w-8 h-8 text-primary-gradient" />
                </div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 hover:scale-105 transition-transform duration-500">
              <span className="text-primary-gradient">
                Shop
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12 hover:text-gray-200 transition-colors duration-300">
              Our Shop
            </p>
          </div>

          <div className="max-w-2xl mx-auto mb-16">
            <div className="relative group hover:scale-105 transition-transform duration-500">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-pink-500/20 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
              
              <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-800/50 rounded-3xl p-12">
                <div className="flex flex-col items-center space-y-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                    <FaHammer className="w-12 h-12 text-purple-400" />
                  </div>
                  
                  <div className="text-center">
                    <h2 className="text-3xl font-bold mb-4 text-white">
                      Work in Progress
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                      Our shop is currently under construction.
                    </p>
                    
                    <div className="inline-flex items-center space-x-3 bg-purple-500/10 border border-purple-500/20 rounded-full px-6 py-3 hover:bg-purple-500/15 hover:border-purple-500/30 transition-all duration-300">
                      <FaClock className="w-4 h-4 text-purple-400 animate-pulse" />
                      <span className="text-sm text-purple-300 font-medium">Coming Soon</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { 
                icon: <FaGift className="w-6 h-6" />,
                title: 'N/A', 
                desc: 'N/A' 
              },
              { 
                icon: <FaShieldAlt className="w-6 h-6" />,
                title: 'N/A', 
                desc: 'N/A' 
              },
              { 
                icon: <FaBolt className="w-6 h-6" />,
                title: 'N/A', 
                desc: 'N/A' 
              }
            ].map((feature, index) => (
              <div key={index} className="group relative hover:scale-105 transition-transform duration-300">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-from/20 to-primary-to/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                
                <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 hover:border-primary rounded-2xl p-6 transition-all duration-300 hover:bg-gray-900/70">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-glow border border-primary flex items-center justify-center text-primary-gradient group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-2 group-hover:text-primary-gradient transition-colors duration-300">{feature.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">{feature.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
