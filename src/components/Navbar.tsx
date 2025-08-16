import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaTerminal, FaCode, FaShoppingBag, FaDiscord, FaYoutube } from 'react-icons/fa';
import { Menu, X } from 'lucide-react';
import ThemeSelector from './ThemeSelector';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/', icon: <FaHome className="w-4 h-4" /> },
    { name: 'Executor', href: '/executor', icon: <FaTerminal className="w-4 h-4" /> },
    { name: 'Script', href: '/script', icon: <FaCode className="w-4 h-4" /> },
    { name: 'Shop', href: '/shop', icon: <FaShoppingBag className="w-4 h-4" /> }
  ];

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ease-out ${
      isScrolled 
        ? 'py-2' 
        : 'py-4'
    }`}>
      <div className={`max-w-7xl mx-auto transition-all duration-700 ease-out ${
        isScrolled 
          ? 'px-4' 
          : 'px-6'
      }`}>
        <div className={`relative transition-all duration-700 ease-out ${
          isScrolled 
            ? 'bg-gray-900/95 backdrop-blur-2xl rounded-2xl shadow-2xl shadow-black/30 border border-white/10' 
            : 'bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-white/5'
        }`}>
          <div className="flex items-center justify-between h-16 px-8">
            <Link to="/" className="flex items-center space-x-3 group relative z-10">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl overflow-hidden ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300">
                  <img 
                    src="https://files.catbox.moe/k7i66t.png" 
                    alt="Pluto Logo" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
              <span className="text-xl font-bold text-primary-gradient">
                Pluto
              </span>
            </Link>

            <div className="hidden md:flex items-center justify-center flex-1">
              <div className="flex items-center space-x-1 bg-gray-800/30 backdrop-blur-sm rounded-2xl p-2 border border-white/5">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`transition-all duration-300 relative px-4 py-2.5 rounded-xl text-sm font-medium flex items-center space-x-2 ${
                      isActive(item.href) 
                        ? 'text-white bg-primary-gradient shadow-lg' 
                        : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                    }`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <a
                  href="#"
                  className="p-3 rounded-xl bg-gray-800/30 border border-white/5 text-gray-400 hover:text-[#5865F2] hover:bg-gray-800/50 transition-all duration-300 group"
                  aria-label="Discord"
                >
                  <FaDiscord className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                </a>
                {/* <a
                  href="#"
                  className="p-3 rounded-xl bg-gray-800/30 border border-white/5 text-gray-400 hover:text-[#FF0000] hover:bg-gray-800/50 transition-all duration-300 group"
                  aria-label="YouTube"
                >
                  <FaYoutube className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                </a> */} 
              </div>
              <ThemeSelector />
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white transition-all duration-300 p-3 rounded-xl hover:bg-gray-800/50"
              >
                <div className="relative">
                  <div className={`transition-all duration-300 ${isMenuOpen ? 'rotate-180 opacity-0' : 'rotate-0 opacity-100'}`}>
                    <Menu className="w-5 h-5" />
                  </div>
                  <div className={`absolute inset-0 transition-all duration-300 ${isMenuOpen ? 'rotate-0 opacity-100' : '-rotate-180 opacity-0'}`}>
                    <X className="w-5 h-5" />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={`md:hidden transition-all duration-700 ease-out ${
        isMenuOpen 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
      }`}>
        <div className="mt-4 mx-4 transform transition-all duration-700 ease-out">
          <div className="bg-gray-900/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl shadow-black/30 overflow-hidden">
            <div className="px-6 py-6 space-y-1">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-3 px-6 py-4 rounded-xl transition-all duration-500 transform hover:scale-105 ${
                    isActive(item.href) 
                      ? 'text-white bg-primary-gradient' 
                      : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animation: isMenuOpen ? 'slideInLeft 0.6s ease-out forwards' : 'none'
                  }}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              ))}
              <div className="flex items-center justify-center space-x-4 pt-4 border-t border-white/10 mt-4">
                <a
                  href="#"
                  className="p-3 rounded-xl bg-gray-800/30 border border-white/5 text-gray-400 hover:text-[#5865F2] transition-all duration-300"
                  aria-label="Discord"
                >
                  <FaDiscord className="w-4 h-4" />
                </a>
                {/* <a
                  href="#"
                  className="p-3 rounded-xl bg-gray-800/30 border border-white/5 text-gray-400 hover:text-[#FF0000] transition-all duration-300"
                  aria-label="YouTube" 
                >
                  <FaYoutube className="w-4 h-4" />
                </a> */}
                <ThemeSelector />
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
