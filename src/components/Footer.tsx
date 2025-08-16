import React from 'react';
import { Link } from 'react-router-dom';
import { FaDiscord, FaYoutube } from 'react-icons/fa';

const Footer: React.FC = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Executor', href: '/executor' },
    { name: 'Script', href: '/script' },
    { name: 'Shop', href: '/shop' }
  ];

  const socialLinks = [
    { icon: <FaDiscord className="w-5 h-5" />, href: '#', label: 'Discord' },
    // { icon: <FaYoutube className="w-5 h-5" />, href: '#', label: 'YouTube' } 
  ];

  return (
    <footer className="relative mt-20 overflow-hidden">
      <div className="absolute inset-0 opacity-15">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-blue-200 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() > 0.6 ? '2px' : '1px',
              height: Math.random() > 0.6 ? '2px' : '1px',
              opacity: 0.4 + Math.random() * 0.6,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="absolute -bottom-60 -right-60 w-[600px] h-[600px] bg-gradient-to-tl from-cyan-500/15 via-blue-500/10 to-purple-500/8 rounded-full blur-3xl animate-blob-slow"></div>
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-blue-500/12 via-indigo-500/8 to-purple-500/10 rounded-full blur-3xl animate-blob-gentle"></div>
      
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="absolute top-10 left-10 w-8 h-8 border border-blue-500/10 rounded-lg rotate-45 opacity-20 animate-spin-slow"></div>
      <div className="absolute bottom-20 right-20 w-6 h-6 border border-cyan-500/15 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute top-1/2 right-10 w-4 h-4 bg-gradient-to-br from-blue-500/8 to-cyan-500/8 rounded-sm rotate-12 opacity-25 animate-bounce" style={{ animationDuration: '4s' }}></div>
      <div className="absolute bottom-1/3 left-20 w-10 h-10 border border-purple-500/10 rounded-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="relative glass-premium border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl overflow-hidden shadow-premium ring-1 ring-white/10">
                  <img 
                    src="https://files.catbox.moe/k7i66t.png" 
                    alt="Pluto Logo" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-2xl font-bold text-primary-gradient">
                  Pluto
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-sm transition-colors duration-300 hover:text-gray-300">
                A Roblox Executor.
              </p>
              <div className="flex items-center space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className={`transition-all duration-200 p-3 rounded-xl glass-premium group transform hover:scale-105 shadow-premium ${
                      social.label === 'Discord' 
                        ? 'text-gray-400 hover:text-[#5865F2]' 
                        : social.label === 'YouTube'
                        ? 'text-gray-400 hover:text-[#FF0000]'
                        : 'text-gray-400 hover:text-white'
                    }`}
                    aria-label={social.label}
                  >
                    <div className="relative">
                      {social.icon}
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white">Quick Links</h3>
              <div className="space-y-3">
                {quickLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="block text-gray-400 hover:text-white transition-all duration-200 hover:translate-x-2 transform relative group"
                  >
                    <span className="relative z-10">{link.name}</span>
                    <div className="absolute -left-3 top-0 w-1.5 h-full bg-primary-gradient rounded-full scale-y-0 group-hover:scale-y-100 transition-all duration-200 origin-center"></div>
                  </Link>
                ))}
              </div>
            </div>            
          </div>

          <div className="mt-12 pt-8 border-t border-white/5">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <p className="text-gray-500 text-sm transition-colors duration-200 hover:text-gray-400">
                © 2025 Pluto. All rights reserved.
              </p>
              <p className="text-gray-500 text-sm transition-colors duration-200 hover:text-gray-400">
                Design by AdvanceFalling Team
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
