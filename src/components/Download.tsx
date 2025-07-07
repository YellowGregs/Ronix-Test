import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Download as DownloadIcon, ChevronDown, Shield, Zap, Users, Star, Lock, Gamepad2, Copy, Terminal } from 'lucide-react';
import { FaWindows, FaApple, FaAndroid } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import Notification from './Notification';
import Footer from './Footer';

const Download: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [selectedPlatform, setSelectedPlatform] = useState('android');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const platforms = [
    { 
      id: 'windows', 
      name: 'Windows', 
      icon: <FaWindows size={18} />, 
      version: 'v.1.0.0',
      status: 'W.I.P',
      statusColor: '#F59E0B'
    },
    { 
      id: 'macos', 
      name: 'macOS', 
      icon: <FaApple size={18} />, 
      version: 'v.1.0.0',
      status: 'Released',
      statusColor: '#10B981'
    },
    { 
      id: 'ios', 
      name: 'iOS', 
      icon: <FaApple size={18} />, 
      version: 'v.1.0.0',
      status: 'W.I.P',
      statusColor: '#F59E0B'
    },
    { 
      id: 'android', 
      name: 'Android', 
      icon: <FaAndroid size={18} />, 
      version: 'v.1.0.0',
      status: 'Released',
      statusColor: '#10B981'
    },
  ];

  useEffect(() => {
    const platformParam = searchParams.get('platform');
    if (platformParam && platforms.some(p => p.id === platformParam)) {
      setSelectedPlatform(platformParam);
    } else if (!platformParam) {
      setSearchParams({ platform: 'android' });
    }
  }, [searchParams, setSearchParams]);

  const selectedPlatformData = platforms.find(p => p.id === selectedPlatform);
  const availablePlatforms = platforms.filter(p => p.id !== selectedPlatform);

  const macInstallCommand = `cd ~/ && curl -s "https://raw.githubusercontent.com/Nexus42Dev/RonixMac/refs/heads/main/install.sh" | bash </dev/tty`;

  const handlePlatformChange = (newPlatform: string) => {
    setIsTransitioning(true);
    
    // Update URL parameter
    setSearchParams({ platform: newPlatform });
    
    setTimeout(() => {
      setSelectedPlatform(newPlatform);
      setIsDropdownOpen(false);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 150);
    }, 150);
  };

  const handleDownload = () => {
    if (selectedPlatform === 'macos') {
      navigator.clipboard.writeText(macInstallCommand);
      setNotificationMessage('Installation command copied to clipboard!');
    } else if (selectedPlatform === 'android') {
      window.open('https://loot-link.com/s?wRE8XUuO', '_blank');
      setNotificationMessage('Redirecting to Android installation...');
    } else {
      setNotificationMessage(`${selectedPlatformData?.name} is currently ${selectedPlatformData?.status.toLowerCase()}`);
    }
    setShowNotification(true);
  };

  const getPlatformFeatures = () => {
    switch (selectedPlatform) {
      case 'android':
        return [
          { icon: <Shield size={16} />, text: '100% UNC' },
          { icon: <Zap size={16} />, text: '100% rUNC' },
          { icon: <Star size={16} />, text: 'Free with Key' },
          { icon: <Lock size={16} />, text: 'Undetected and Stable' },
        ];
      case 'macos':
        return [
          { icon: <Shield size={16} />, text: '98% UNC' },
        ];
      default:
        return [
          { icon: <Shield size={16} />, text: 'N/A' },
          { icon: <Zap size={16} />, text: 'N/A' },
          { icon: <Users size={16} />, text: 'N/A' },
          { icon: <Star size={16} />, text: 'N/A' },
        ];
    }
  };

  const features = getPlatformFeatures();

  return (
    <>
      <Notification 
        message={notificationMessage}
        isVisible={showNotification}
        onClose={() => setShowNotification(false)}
      />
      
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32 pb-12 px-4 sm:px-6">
        <div className="text-center z-10 max-w-4xl mx-auto w-full">
          <div className="mb-8">
            <h1 
              className="font-orbitron font-black text-3xl sm:text-4xl md:text-5xl mb-6"
              style={{
                color: colors.primary,
                textShadow: `0 0 30px ${colors.primary}50`,
              }}
            >
              Download Ronix
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Choose your platform and download the utility you want.
            </p>
          </div>

          <div className="mb-12 animate-float">
            <div className="relative max-w-2xl mx-auto">
              <img 
                src="https://files.catbox.moe/puvtcw.png" 
                alt="Ronix Banner"
                className="w-full h-auto rounded-2xl shadow-2xl border"
                style={{
                  borderColor: `${colors.primary}30`,
                  boxShadow: `0 25px 50px ${colors.primary}20, 0 0 100px ${colors.primary}10`,
                  maxHeight: '300px',
                  objectFit: 'contain'
                }}
              />
              
              <div 
                className="absolute inset-0 rounded-2xl blur-2xl opacity-30 -z-10"
                style={{
                  background: `linear-gradient(135deg, ${colors.primary}40, ${colors.primaryLight}30, ${colors.primary}40)`,
                  transform: 'scale(1.1)',
                }}
              ></div>
            </div>
          </div>

          <div className="max-w-lg mx-auto mb-12">
            <div 
              className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 hover:border-opacity-60"
              style={{ 
                borderColor: `${colors.primary}30`,
                background: `linear-gradient(135deg, rgba(0,0,0,0.5), rgba(0,0,0,0.3))`,
              }}
            >
              <div className="mb-6">
                <label className="block text-white font-medium mb-3 text-left text-sm">
                  Select Platform
                </label>
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full flex items-center justify-between p-3 bg-black/50 border rounded-xl text-left transition-all duration-300"
                    style={{
                      borderColor: `${colors.primary}30`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = `${colors.primary}60`;
                      e.currentTarget.style.backgroundColor = `${colors.primary}05`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = `${colors.primary}30`;
                      e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
                    }}
                  >
                    <div className={`flex items-center space-x-3 transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                      <div 
                        className="flex items-center justify-center w-8 h-8 rounded-lg"
                        style={{ 
                          color: colors.primaryLight,
                          backgroundColor: `${colors.primary}15`
                        }}
                      >
                        {selectedPlatformData?.icon}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-white font-medium text-sm">
                            {selectedPlatformData?.name}
                          </span>
                          <span 
                            className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{ 
                              backgroundColor: `${selectedPlatformData?.statusColor}20`,
                              color: selectedPlatformData?.statusColor
                            }}
                          >
                            {selectedPlatformData?.status}
                          </span>
                        </div>
                        <div className="text-gray-400 text-xs">
                          {selectedPlatformData?.version}
                        </div>
                      </div>
                    </div>
                    <ChevronDown 
                      className={`transform transition-transform duration-300 ${
                        isDropdownOpen ? 'rotate-180' : ''
                      }`}
                      style={{ color: colors.primaryLight }}
                      size={18}
                    />
                  </button>

                  {isDropdownOpen && (
                    <div 
                      className="absolute bottom-full left-0 right-0 mb-2 bg-black/95 backdrop-blur-sm border rounded-xl overflow-hidden z-20 animate-slideDown"
                      style={{ borderColor: `${colors.primary}30` }}
                    >
                      {availablePlatforms.map((platform) => (
                        <button
                          key={platform.id}
                          onClick={() => handlePlatformChange(platform.id)}
                          className="w-full flex items-center space-x-3 p-3 text-left transition-all duration-300 hover:bg-white/5"
                        >
                          <div 
                            className="flex items-center justify-center w-7 h-7 rounded-lg"
                            style={{ 
                              color: colors.primaryLight,
                              backgroundColor: `${colors.primary}15`
                            }}
                          >
                            {platform.icon}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <span className="text-white font-medium text-sm">{platform.name}</span>
                              <span 
                                className="text-xs px-2 py-0.5 rounded-full font-medium"
                                style={{ 
                                  backgroundColor: `${platform.statusColor}20`,
                                  color: platform.statusColor
                                }}
                              >
                                {platform.status}
                              </span>
                            </div>
                            <div className="text-gray-400 text-xs">{platform.version}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {selectedPlatform === 'macos' && (
                <div className={`mb-6 p-5 bg-black/30 rounded-xl border transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`} style={{ borderColor: `${colors.primary}20` }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div 
                      className="flex items-center justify-center w-10 h-10 rounded-xl"
                      style={{ 
                        backgroundColor: `${colors.primary}15`,
                        color: colors.primary
                      }}
                    >
                      <Terminal size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-base">Installation Setup</h4>
                      <p className="text-gray-400 text-sm">Run this command in Terminal</p>
                    </div>
                  </div>
                  
                  <div 
                    className="bg-black/60 p-4 rounded-lg border font-mono text-sm text-gray-300 cursor-pointer hover:bg-black/70 transition-all duration-200 group relative overflow-hidden max-h-32"
                    style={{ borderColor: `${colors.primary}30` }}
                    onClick={() => {
                      navigator.clipboard.writeText(macInstallCommand);
                      setNotificationMessage('Command copied to clipboard!');
                      setShowNotification(true);
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 overflow-y-auto custom-scrollbar max-h-24">
                        <code className="break-all leading-relaxed block">
                          {macInstallCommand}
                        </code>
                      </div>
                      <div 
                        className="flex items-center justify-center w-8 h-8 rounded-lg border transition-all duration-200 group-hover:scale-110 flex-shrink-0"
                        style={{ 
                          borderColor: `${colors.primary}40`,
                          backgroundColor: `${colors.primary}10`
                        }}
                      >
                        <Copy size={14} style={{ color: colors.primaryLight }} />
                      </div>
                    </div>
                    
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg"
                      style={{
                        background: `linear-gradient(135deg, ${colors.primary}05, transparent, ${colors.primaryLight}05)`,
                      }}
                    ></div>
                  </div>
                  
                  <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: colors.primary }}
                    ></div>
                    <span>Click the code block above to copy</span>
                  </div>
                </div>
              )}

              <button
                onClick={handleDownload}
                disabled={selectedPlatformData?.status === 'Discontinued' || selectedPlatformData?.status === 'W.I.P'}
                className="w-full flex items-center justify-center gap-3 text-white px-6 py-3 rounded-xl font-semibold text-base transition-all duration-500 group relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: selectedPlatformData?.status === 'Discontinued' || selectedPlatformData?.status === 'W.I.P' 
                    ? '#6B7280' 
                    : `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`,
                  boxShadow: selectedPlatformData?.status === 'Discontinued' || selectedPlatformData?.status === 'W.I.P' 
                    ? 'none' 
                    : `0 8px 25px ${colors.primary}30`,
                }}
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${colors.primaryLight}, ${colors.primary}, ${colors.primaryLight})`,
                  }}
                ></div>
                
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700"
                  style={{
                    background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)`,
                    transform: 'translateX(-100%)',
                    animation: 'shimmer 1.5s ease-in-out infinite',
                  }}
                ></div>

                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div 
                    className="absolute inset-0 rounded-xl animate-ping"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}40, transparent)`,
                      animationDuration: '2s',
                    }}
                  ></div>
                </div>

                <div className={`relative z-10 flex items-center gap-3 transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                  <div 
                    className="flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 group-hover:rotate-12"
                    style={{
                      background: `linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))`,
                      boxShadow: `0 0 15px ${colors.primary}60`,
                    }}
                  >
                    <DownloadIcon size={16} className="text-white drop-shadow-lg" />
                  </div>
                  <span className="font-semibold tracking-wide">
                    {selectedPlatform === 'macos' ? 'Copy Install Command' : 
                     selectedPlatformData?.status === 'Discontinued' ? 'Discontinued' :
                     selectedPlatformData?.status === 'W.I.P' ? 'In Development' :
                     `Download for ${selectedPlatformData?.name}`}
                  </span>
                </div>

                <div 
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(to right, transparent, ${colors.primary}, transparent)`,
                    boxShadow: `0 0 10px ${colors.primary}`,
                  }}
                ></div>
              </button>
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            <div 
              className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 border"
              style={{ borderColor: `${colors.primary}20` }}
            >
              <h3 
                className="font-semibold mb-6 text-lg text-center"
                style={{ color: colors.primary }}
              >
                Features
              </h3>
              <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3 group p-3 rounded-xl transition-all duration-300 hover:bg-white/5">
                    <div 
                      className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-300 group-hover:scale-110"
                      style={{ 
                        backgroundColor: `${colors.primary}15`,
                        color: colors.primaryLight
                      }}
                    >
                      {feature.icon}
                    </div>
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-300 text-sm font-medium">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default Download;