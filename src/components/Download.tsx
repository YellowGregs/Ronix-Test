import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Download as DownloadIcon, ChevronDown, Shield, Zap, Users, Star, Lock, Gamepad2, AlertTriangle, X, Terminal, Copy } from 'lucide-react';
import { FaWindows, FaApple, FaAndroid } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import Footer from './Footer';
import Notification from './Notification';

const Download: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [selectedPlatform, setSelectedPlatform] = useState('android');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [userCountry, setUserCountry] = useState<string | null>(null);
  const [showCopyNotification, setShowCopyNotification] = useState(false);
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const platforms = [
    { 
      id: 'windows', 
      name: 'Windows', 
      icon: <FaWindows size={18} />, 
      version: 'v.1.0.0',
      url: 'https://rekonise.com/ronix-utility-download-5qtng', // Empty URL = W.I.P automatically
      manualStatus: null, // Can override: 'Released', 'W.I.P', 'Discontinued', or null for auto-detection
    },
    { 
      id: 'macos', 
      name: 'macOS', 
      icon: <FaApple size={18} />, 
      version: 'v.1.0.0',
      url: 'https://rekonise.com/ronix-utility-download-5qtng',
      manualStatus: 'Released',
    },
    { 
      id: 'ios', 
      name: 'iOS', 
      icon: <FaApple size={18} />, 
      version: 'v.1.0.0',
      url: '',
      manualStatus: null,
    },
    { 
      id: 'android', 
      name: 'Android', 
      icon: <FaAndroid size={18} />, 
      version: 'v.1.0.0',
      url: 'https://rekonise.com/ronix-utility-download-5qtng',
      manualStatus: null,
    },
    { 
      id: 'vietnam', 
      name: 'Vietnam', 
      icon: <span className="text-lg">🇻🇳</span>, 
      version: 'v.1.0.0',
      url: 'https://rekonise.com/ronix-utility-download-5qtng',
      manualStatus: null,
      flag: null,
    },
  ];

  const _PlatformStatus = (platform: typeof platforms[0]) => {
    //manual status
    if (platform.manualStatus) {
      const statusColors = {
        'Released': '#10B981',
        'W.I.P': '#F59E0B',
        'Discontinued': '#EF4444',
        'Beta': '#3B82F6',
        'Coming Soon': '#8B5CF6'
      };
      return {
        status: platform.manualStatus,
        statusColor: statusColors[platform.manualStatus] || '#6B7280'
      };
    }
    
    if (platform.url && platform.url.trim() !== '') {
      return {
        status: 'Released',
        statusColor: '#10B981'
      };
    } else {
      return {
        status: 'W.I.P',
        statusColor: '#F59E0B'
      };
    }
  };

  useEffect(() => {
    const detectCountry = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        setUserCountry(data.country_code);
        
        // Auto-select Vietnam if user is from Vietnam
        if (data.country_code === 'VN' && !searchParams.get('platform')) {
          setSearchParams({ platform: 'vietnam' });
          setSelectedPlatform('vietnam');
        }
      } catch (error) {
        console.log('Could not detect country');
      }
    };
    
    detectCountry();
  }, []);

  useEffect(() => {
    const platformParam = searchParams.get('platform');
    if (platformParam && platforms.some(p => p.id === platformParam)) {
      setSelectedPlatform(platformParam);
    } else if (!platformParam) {
      setSearchParams({ platform: 'android' });
    }
  }, [searchParams, setSearchParams]);

  const selectedPlatformData = platforms.find(p => p.id === selectedPlatform);
  const selectedPlatformStatus = selectedPlatformData ? _PlatformStatus(selectedPlatformData) : null;
  const availablePlatforms = platforms.filter(p => p.id !== selectedPlatform);


  const handlePlatformChange = (newPlatform: string) => {
    setIsTransitioning(true);
    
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
    if (!selectedPlatformData || !selectedPlatformStatus) return;
    
    const isAvailable = selectedPlatformStatus.status === 'Released';
    
    if (!isAvailable) {
      return;
    }

    if (selectedPlatformData?.url) {
      window.open(selectedPlatformData.url, '_blank');
    }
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
      case 'vietnam':
        return [
          { icon: <Shield size={16} />, text: '100% UNC' },
          { icon: <Zap size={16} />, text: '100% rUNC' },
          { icon: <Star size={16} />, text: 'Vietnam Optimized' },
          { icon: <Lock size={16} />, text: 'Region Specific' },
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
        message="Bash command copied to clipboard!"
        isVisible={showCopyNotification}
        onClose={() => setShowCopyNotification(false)}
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
                        <span className="text-white font-medium text-sm">
                          {selectedPlatformData?.name}
                        </span>
                          <span 
                            className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{ 
                              backgroundColor: `${selectedPlatformStatus?.statusColor}20`,
                              color: selectedPlatformStatus?.statusColor
                            }}
                          >
                            {selectedPlatformStatus?.status}
                          </span>
                        </div>
                        <div className="text-gray-400 text-xs">
                          {selectedPlatformData?.version}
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
                      className="absolute bottom-full left-0 right-0 mb-2 bg-black/95 backdrop-blur-sm border rounded-xl overflow-hidden z-20 animate-dropdown"
                      style={{ borderColor: `${colors.primary}30` }}
                    >
                      {availablePlatforms.map((platform) => (
                        (() => {
                          const platformStatus = _PlatformStatus(platform);
                          return (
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
                                  <span className="text-white font-medium text-sm">
                                    {platform.name}
                                  </span>
                                  <span 
                                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                                    style={{ 
                                      backgroundColor: `${platformStatus.statusColor}20`,
                                      color: platformStatus.statusColor
                                    }}
                                  >
                                    {platformStatus.status}
                                  </span>
                                </div>
                                <div className="text-gray-400 text-xs">{platform.version}</div>
                              </div>
                            </button>
                          );
                        })()
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {selectedPlatform === 'vietnam' && selectedPlatformStatus?.status === 'Released' && (
                <div className={`mb-6 p-4 bg-orange-500/10 border border-orange-500/30 rounded-xl transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                  <div className="flex items-start gap-3">
                    <div 
                      className="flex items-center justify-center w-8 h-8 rounded-lg mt-0.5"
                      style={{ 
                        backgroundColor: '#F59E0B15',
                        color: '#F59E0B'
                      }}
                    >
                      <AlertTriangle size={16} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-orange-400 font-semibold text-sm mb-2">Warning</h4>
                      <p className="text-orange-200 text-sm leading-relaxed">
                        "Roblox VNG" is intended for Vietnam residents only. Downloading this version may permanently change your account localization, limiting or locking access to the global version of Roblox.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {selectedPlatform === 'macos' && selectedPlatformStatus?.status === 'Released' && (
                <div className={`mb-6 transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                  <div 
                    className="bg-black/60 p-3 rounded-lg border font-mono text-sm text-gray-300 mb-3 relative group max-h-20 overflow-y-auto custom-scrollbar"
                    style={{ borderColor: `${colors.primary}20` }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 overflow-x-auto custom-scrollbar py-1">
                        <code className="whitespace-nowrap block leading-relaxed select-text">
                          bash -c "$(curl -fsSL https://www.ronixmac.lol/install)"
                        </code>
                      </div>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText('bash -c "$(curl -fsSL https://www.ronixmac.lol/install)"');
                          setShowCopyNotification(true);
                        }}
                        className="flex items-center justify-center w-8 h-8 rounded-lg border transition-all duration-200 hover:scale-110 flex-shrink-0"
                        style={{ 
                          borderColor: `${colors.primary}40`,
                          backgroundColor: `${colors.primary}10`,
                          color: colors.primaryLight
                        }}
                      >
                        <Copy size={14} />
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-gray-400 text-xs">
                    Copy and paste this command into your Terminal to install Ronix
                  </p>
                </div>
              )}

              <button
                onClick={handleDownload}
                disabled={!selectedPlatformStatus || selectedPlatformStatus.status !== 'Released' || selectedPlatform === 'macos'}
                className="w-full flex items-center justify-center gap-3 text-white px-6 py-3 rounded-xl font-semibold text-base transition-all duration-500 group relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: !selectedPlatformStatus || selectedPlatformStatus.status !== 'Released' || selectedPlatform === 'macos'
                    ? '#6B7280' 
                    : `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`,
                  boxShadow: !selectedPlatformStatus || selectedPlatformStatus.status !== 'Released' || selectedPlatform === 'macos'
                    ? 'none' 
                    : `0 8px 25px ${colors.primary}30`,
                }}
              >
                {selectedPlatformStatus && selectedPlatformStatus.status === 'Released' && selectedPlatform !== 'macos' && (
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primaryLight}, ${colors.primary}, ${colors.primaryLight})`,
                    }}
                  ></div>
                )}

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
                    {selectedPlatformStatus?.status === 'Discontinued' ? 'Discontinued' :
                     selectedPlatformStatus?.status === 'W.I.P' ? 'In Development' :
                     selectedPlatform === 'macos' ? 'Use Terminal Command Above' :
                     `Download for ${selectedPlatformData?.name}`}
                  </span>
                </div>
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
