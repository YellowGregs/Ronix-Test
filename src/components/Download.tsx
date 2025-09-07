import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Download as DownloadIcon, ChevronDown, Shield, Zap, Users, Star, Lock, Gamepad2, AlertTriangle, X, Terminal, Copy, CheckCircle, Globe, Smartphone } from 'lucide-react';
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
      icon: <FaWindows size={20} />,  
      version: 'v1.0.0',
      url: 'https://rekonise.com/ronix-utility-download-5qtng',
      manualStatus: null,
      description: 'Window Utility',
    },
    { 
      id: 'macos', 
      name: 'macOS', 
      icon: <FaApple size={20} />, 
      version: 'v1.0.0',
      url: 'https://rekonise.com/ronix-utility-download-5qtng',
      manualStatus: null,
      description: 'MacOS Utility',
    },
    { 
      id: 'ios', 
      name: 'iOS', 
      icon: <FaApple size={20} />, 
      version: 'v1.0.0',
      url: '',
      manualStatus: null,
      description: 'iOS Utility for iPhone and iPad devices.',
    },
    { 
      id: 'android', 
      name: 'Android', 
      icon: <FaAndroid size={20} />, 
      version: 'v1.0.0',
      url: 'https://rekonise.com/ronix-utility-download-5qtng',
      manualStatus: null,
      description: 'Android Utility',
    },
    { 
      id: 'vietnam', 
      name: 'Vietnam', 
      icon: <span className="text-xl">🇻🇳</span>, 
      version: 'v1.0.0',
      url: 'https://rekonise.com/ronix-utility-download-5qtng',
      manualStatus: null,
      description: 'A Utility for vietnam region user.',
    },
  ];

  const _PlatformStatus = (platform: typeof platforms[0]) => {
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
          { icon: <Shield size={16} />, text: '100% UNC', color: '#10B981' },
          { icon: <Zap size={16} />, text: '100% rUNC', color: '#8B5CF6' },
          { icon: <Star size={16} />, text: 'Free with Key', color: '#F59E0B' },
          { icon: <Lock size={16} />, text: 'Undetected & Stable', color: '#3B82F6' },
        ];
      case 'macos':
        return [
          { icon: <Shield size={16} />, text: '98% UNC', color: '#10B981' },
        ];
      case 'vietnam':
        return [
          { icon: <Shield size={16} />, text: '100% UNC', color: '#10B981' },
          { icon: <Zap size={16} />, text: '100% rUNC', color: '#8B5CF6' },
          { icon: <Globe size={16} />, text: 'Vietnam Optimized', color: '#F59E0B' },
          { icon: <Lock size={16} />, text: 'Region Specific', color: '#3B82F6' },
        ];
      case 'windows':
        return [
          { icon: <Shield size={16} />, text: 'N/A', color: '#6B7280' },
          { icon: <Zap size={16} />, text: 'N/A', color: '#6B7280' },
          { icon: <Users size={16} />, text: 'N/A', color: '#6B7280' },
          { icon: <Star size={16} />, text: 'N/A', color: '#6B7280' },
        ];
      case 'ios':
        return [
          { icon: <Shield size={16} />, text: 'N/A', color: '#6B7280' },
          { icon: <Zap size={16} />, text: 'N/A', color: '#6B7280' },
          { icon: <Users size={16} />, text: 'N/A', color: '#6B7280' },
          { icon: <Star size={16} />, text: 'N/A', color: '#6B7280' },
        ];
      default:
        return [
          { icon: <Shield size={16} />, text: 'N/A', color: '#6B7280' },
          { icon: <Zap size={16} />, text: 'N/A', color: '#6B7280' },
          { icon: <Users size={16} />, text: 'N/A', color: '#6B7280' },
          { icon: <Star size={16} />, text: 'N/A', color: '#6B7280' },
        ];
    }
  };

  const features = getPlatformFeatures();

  return (
    <>
      <Notification
        message="Download link copied to clipboard!"
        isVisible={showCopyNotification}
        onClose={() => setShowCopyNotification(false)}
      />
      
      <section className="min-h-screen relative overflow-hidden pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div 
                className="relative p-3 rounded-xl border group"
                style={{
                  background: `linear-gradient(135deg, ${colors.primary}15, rgba(0,0,0,0.4))`,
                  borderColor: `${colors.primary}40`,
                  boxShadow: `0 10px 20px ${colors.primary}20`,
                }}
              >
                <DownloadIcon size={24} style={{ color: colors.primary }} className="group-hover:scale-110 transition-transform duration-500" />
                <div 
                  className="absolute inset-0 rounded-xl opacity-30 blur-md animate-pulse"
                  style={{
                    background: `radial-gradient(circle, ${colors.primary}40, transparent)`,
                  }}
                />
              </div>
            </div>
            
            <h1 
              className="font-orbitron font-black text-2xl sm:text-3xl md:text-4xl mb-6"
              style={{
                color: colors.primary,
                textShadow: `0 0 25px ${colors.primary}45`,
              }}
            >
              Download Ronix
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Choose your platform and download the utility you want that is avaliable to you.
            </p>
            
            <div className="mt-8 mb-8">
              <img 
                src="https://files.catbox.moe/puvtcw.png" 
                alt="Ronix Banner"
                className="mx-auto rounded-2xl border shadow-2xl max-w-full h-auto"
                style={{
                  borderColor: `${colors.primary}40`,
                  boxShadow: `0 20px 40px ${colors.primary}25`,
                  maxWidth: '600px',
                  width: '100%'
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            
            <div className="space-y-6">
              <div 
                className="bg-black/40 backdrop-blur-sm rounded-2xl p-5 border transition-all duration-300"
                style={{ 
                  borderColor: `${colors.primary}30`,
                  background: `linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.4))`,
                  boxShadow: `0 15px 30px ${colors.primary}12`
                }}
              >
                <div className="mb-8">
                  <h3 
                    className="font-bold mb-4 text-base font-orbitron flex items-center gap-2"
                    style={{ color: colors.primary }}
                  >
                    <Smartphone size={18} />
                    Select Platform
                  </h3>
                  
                  <div className="relative">
                    <button
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="w-full flex items-center justify-between p-4 bg-black/60 border rounded-2xl text-left transition-all duration-300"
                      style={{
                        borderColor: `${colors.primary}30`,
                      }}
                    >
                      <div className={`flex items-center space-x-4 transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                        <div 
                          className="flex items-center justify-center w-10 h-10 rounded-lg"
                          style={{ 
                            color: colors.primaryLight,
                            backgroundColor: `${colors.primary}15`,
                            border: `1px solid ${colors.primary}30`
                          }}
                        >
                          {selectedPlatformData?.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="text-white font-semibold text-base">
                              {selectedPlatformData?.name}
                            </span>
                            <span 
                              className="text-xs px-3 py-1 rounded-full font-medium"
                              style={{ 
                                backgroundColor: `${selectedPlatformStatus?.statusColor}20`,
                                color: selectedPlatformStatus?.statusColor
                              }}
                            >
                              {selectedPlatformStatus?.status}
                            </span>
                          </div>
                          <div className="text-gray-400 text-sm mt-1">
                            {selectedPlatformData?.version}
                          </div>
                        </div>
                      </div>
                      <ChevronDown 
                        className={`transform transition-transform duration-300 ${
                          isDropdownOpen ? 'rotate-180' : ''
                        }`}
                        style={{ color: colors.primaryLight }}
                        size={20}
                      />
                    </button>

                    {isDropdownOpen && (
                      <div 
                        className="absolute bottom-full left-0 right-0 mb-2 bg-black/95 backdrop-blur-md border rounded-2xl overflow-hidden z-20 animate-dropdown"
                        style={{ borderColor: `${colors.primary}30` }}
                      >
                        {availablePlatforms.map((platform) => {
                          const platformStatus = _PlatformStatus(platform);
                          return (
                            <button
                              key={platform.id}
                              onClick={() => handlePlatformChange(platform.id)}
                              className="w-full flex items-center space-x-4 p-4 text-left transition-all duration-300 hover:bg-white/5"
                            >
                              <div 
                                className="flex items-center justify-center w-10 h-10 rounded-xl"
                                style={{ 
                                  color: colors.primaryLight,
                                  backgroundColor: `${colors.primary}15`
                                }}
                              >
                                {platform.icon}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center space-x-2">
                                  <span className="text-white font-medium">
                                    {platform.name}
                                  </span>
                                  <span 
                                    className="text-xs px-2 py-1 rounded-full font-medium"
                                    style={{ 
                                      backgroundColor: `${platformStatus.statusColor}20`,
                                      color: platformStatus.statusColor
                                    }}
                                  >
                                    {platformStatus.status}
                                  </span>
                                </div>
                                <div className="text-gray-400 text-sm">{platform.version}</div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {selectedPlatform === 'vietnam' && selectedPlatformStatus?.status === 'Released' && (
                  <div className={`mb-8 p-6 bg-orange-500/10 border border-orange-500/30 rounded-2xl transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                    <div className="flex items-start gap-4">
                      <div 
                        className="flex items-center justify-center w-10 h-10 rounded-xl mt-1"
                        style={{ 
                          backgroundColor: '#F59E0B15',
                          color: '#F59E0B'
                        }}
                      >
                        <AlertTriangle size={20} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-orange-400 font-semibold mb-2">Regional Warning</h4>
                        <p className="text-orange-200 text-sm leading-relaxed">
                          "Roblox VNG" is intended for Vietnam residents only. Downloading this version may permanently change your account localization, limiting access to the global version of Roblox.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleDownload}
                  disabled={!selectedPlatformStatus || selectedPlatformStatus.status !== 'Released'}
                  className="download-button w-full flex items-center justify-center gap-3 text-white px-6 py-3 rounded-xl font-bold text-base transition-all duration-700 group relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: !selectedPlatformStatus || selectedPlatformStatus.status !== 'Released'
                      ? '#6B7280' 
                      : `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`,
                    boxShadow: !selectedPlatformStatus || selectedPlatformStatus.status !== 'Released'
                      ? 'none' 
                      : `0 10px 30px ${colors.primary}35`,
                  }}
                >
                  {selectedPlatformStatus && selectedPlatformStatus.status === 'Released' && (
                    <>
                      <div 
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700"
                        style={{
                          background: `linear-gradient(135deg, ${colors.primaryLight}90, ${colors.primary}80, ${colors.primaryLight}90)`,
                        }}
                      ></div>
                      
                      <div 
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-1000"
                        style={{
                          background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)`,
                          transform: 'translateX(-100%)',
                          animation: 'shimmer 2s ease-in-out infinite',
                        }}
                      ></div>

                      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <div 
                          className="absolute inset-0 rounded-xl animate-ping"
                          style={{
                            background: `linear-gradient(135deg, ${colors.primary}30, transparent)`,
                            animationDuration: '2s',
                          }}
                        ></div>
                      </div>
                    </>
                  )}

                  <div className={`relative z-10 flex items-center gap-3 transition-all duration-500 group-hover:scale-105 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                    <div 
                      className="flex items-center justify-center w-8 h-8 rounded-full transition-all duration-500 group-hover:rotate-12"
                      style={{
                        background: `linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))`,
                        boxShadow: `0 0 15px ${colors.primary}50`,
                      }}
                    >
                      <DownloadIcon size={16} className="text-white drop-shadow-lg" />
                    </div>
                    <span className="font-bold tracking-wide">
                      {selectedPlatformStatus?.status === 'Discontinued' ? 'Discontinued' :
                       selectedPlatformStatus?.status === 'W.I.P' ? 'In Development' :
                       `Download for ${selectedPlatformData?.name}`}
                    </span>
                  </div>

                  <div 
                    className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(to right, transparent, ${colors.primaryLight}, ${colors.primary}, ${colors.primaryLight}, transparent)`,
                      boxShadow: `0 0 10px ${colors.primary}80`,
                    }}
                  ></div>
                </button>
              </div>

              {/* Certification Section */}
{/*               <div className="mt-8">
                <div 
                  className="bg-black/30 backdrop-blur-sm rounded-2xl p-4 border"
                  style={{ 
                    borderColor: `${colors.primary}25`,
                    background: `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2))`,
                    boxShadow: `0 8px 25px ${colors.primary}15`
                  }}
                >
                  <div className="flex items-center justify-center gap-6 mb-4">
                    <div className="relative">
                      <a
                        href="https://discord.gg/Ud9n8tVjEy"
                        target="_blank"
                        rel="noreferrer"
                        className="block"
                        aria-label="Security Certification"
                      >
                        <img
                          src="https://files.catbox.moe/jr0i5h.png"
                          alt="Security Certified"
                          className="h-10 w-auto"
                        />
                      </a>
                    </div>

                    <div 
                      className="w-px h-12 rounded-full"
                      style={{ backgroundColor: `${colors.primary}30` }}
                    />

                    <div className="group">
                      <a
                        href="https://discord.gg/Ud9n8tVjEy"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300 hover:scale-105 relative overflow-hidden"
                        style={{
                          borderColor: `${colors.primary}30`,
                          backgroundColor: `${colors.primary}10`,
                        }}
                      >
                        <div 
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
                          style={{
                            background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)`,
                            transform: 'translateX(-100%)',
                            animation: 'shimmer 2s ease-in-out infinite',
                          }}
                        />
                        <div 
                          className="w-2 h-2 rounded-full animate-pulse"
                          style={{ backgroundColor: '#10B981' }}
                        />
                        <span 
                          className="text-sm font-medium relative z-10"
                          style={{ color: colors.primaryLight }}
                        >
                          More Info
                        </span>
                      </a>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-gray-300 text-xs font-medium">
                      Verified by safety professionals
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              */} 
              <div 
                className="bg-black/40 backdrop-blur-sm rounded-2xl p-5 border"
                style={{ 
                  borderColor: `${colors.primary}30`,
                  background: `linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.4))`,
                  boxShadow: `0 15px 30px ${colors.primary}12`
                }}
              >
                <h3 
                  className="font-bold mb-4 text-base font-orbitron flex items-center gap-2"
                  style={{ color: colors.primary }}
                >
                  <Star size={18} />
                  Platform Features
                </h3>
                
                <div className={`space-y-4 transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3 group p-3 rounded-lg transition-all duration-300 hover:bg-white/5">
                      <div 
                        className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-300 group-hover:scale-110"
                        style={{ 
                          backgroundColor: `${feature.color}15`,
                          color: feature.color,
                          border: `1px solid ${feature.color}30`
                        }}
                      >
                        {feature.icon}
                      </div>
                      <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium text-sm">
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div 
                className="bg-black/40 backdrop-blur-sm rounded-2xl p-5 border"
                style={{ 
                  borderColor: `${colors.primary}30`,
                  background: `linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.4))`,
                  boxShadow: `0 15px 30px ${colors.primary}12`
                }}
              >
                <h3 
                  className="font-bold mb-4 text-base font-orbitron flex items-center gap-2"
                  style={{ color: colors.primary }}
                >
                  <CheckCircle size={18} />
                  Platform Info
                </h3>
                
                <div className={`transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {selectedPlatformData?.description}
                  </p>
                  
                  <div className="flex items-center gap-2 text-xs">
                    <div 
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ backgroundColor: selectedPlatformStatus?.statusColor }}
                    ></div>
                    <span className="text-gray-400">
                      Status: <span style={{ color: selectedPlatformStatus?.statusColor }}>
                        {selectedPlatformStatus?.status}
                      </span>
                    </span>
                  </div>
                </div>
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
