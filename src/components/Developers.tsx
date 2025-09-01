import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Users, Code, Palette, Star } from 'lucide-react';
import { FaDiscord, FaGithub } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import Footer from './Footer';
import { useLocation, useNavigate } from 'react-router-dom';

interface Developer {
  id: string;
  name: string;
  role: string;
  description: string;
  avatarUrl?: string;
  username?: string;
  bannerUrl?: string;
  github?: string;
  customAvatar?: string;
}

const Developers: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();
  const audioRef = useRef<HTMLAudioElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [hasInitialized, setHasInitialized] = useState(false);

  const Developer_Data = [
    {
      id: '1320353633866354708',
      name: 'BaorTheYapper',
      role: 'Script Developer',
      description: 'Lead Script Developer for Ronix Hub'
    },
    {
      id: '926894280797224980',
      name: 'Nop',
      role: 'Android Developer',
      description: 'Android Platform Developer'
    },
    {
      id: '413908051645431848',
      name: 'Xgladius',
      role: 'macOS Developer',
      description: 'macOS Platform Developer'
    },
    {
      id: '970776722461057096',
      name: 'Zyn',
      role: 'Script Developer',
      description: 'Core Script Developer for Ronix'
    },
    {
      id: '743187499148640286',
      name: 'Frame',
      role: 'Developer',
      description: 'Core Team Developer'
    },
    {
      id: '499924174329085953',
      name: 'Binary32',
      role: 'Developer',
      description: 'Backend Developer'
    },
    {
      id: '1392241202866290718',
      name: 'Habibi',
      role: 'Developer',
      description: 'Platform Developer'
    },
    {
      id: '773952016036790272',
      name: 'YellowGreg',
      role: 'Web Developer',
      description: 'Frontend Developer & UI/UX Designer',
      github: 'https://github.com/YellowGregs'
    },
    {
      id: '804955810820128798',
      name: 'Wspboy12',
      role: 'Web Developer',
      description: 'Full-Stack Web Developer & Designer',
      github: 'https://github.com/Wspboy12'
    },
    {
      id: '1049145878801293473',
      name: 'Itskh4ng',
      role: 'UI Developer',
      description: 'Android UI/UX Developer'
    },
    {
      id: 'custom-forevermoretogether',
      name: 'Forevermoretogether',
      role: 'Community Lead',
      description: 'Community Leader & Project Coordinator',
      customAvatar: 'https://files.catbox.moe/tiq2pv.webp',
      customVideo: 'https://files.catbox.moe/ny9lu8.mp4'
    },
    {
      id: '960225879382958134',
      name: 'Console',
      role: 'Windows Developer',
      description: 'Windows Platform Developer'
    },
    {
      id: '444915621801492490',
      name: 'ICrazych',
      role: 'Developer',
      description: 'Core Team Developer'
    },
    {
      id: '1322368185516687413',
      name: 'sihost',
      role: 'Developer',
      description: 'Platform Developer'
    },
    {
      id: '1010213438972231750',
      name: 'nuageux',
      role: 'Developer',
      description: 'Backend Developer'
    },
    {
      id: '1319549583017250908',
      name: 'pzxl',
      role: 'Developer',
      description: 'Core Developer'
    },
    {
      id: '1167163310358134855',
      name: 'Synex',
      role: 'Developer',
      description: 'Platform Developer'
    },
    {
      id: '1269004077791055986',
      name: 'Severity',
      role: 'Developer',
      description: 'Security Developer'
    },
    {
      id: '667452866654371870',
      name: 'Anitta',
      role: 'Developer',
      description: 'Frontend Developer'
    },
    {
      id: '936359052533960794',
      name: 'Saint',
      role: 'Developer',
      description: 'Core Team Developer'
    },
    {
      id: '1149815662659784824',
      name: 'RLYY',
      role: 'Developer',
      description: 'Platform Developer'
    },
    {
      id: '1178393849115181076',
      name: 'Johannesbuerger',
      role: 'Developer',
      description: 'Backend Developer'
    }
  ];

  useEffect(() => {
    const fetch_dev_data = async () => {
      setLoading(true);
      setError(null);

      const fetched = await Promise.all(Developer_Data.map(async (dev) => {
        try {
          if (dev.customAvatar) {
            return { ...dev, avatarUrl: dev.customAvatar };
          }

          let userData = {};
          let bannerData = {};
          
          try {
            const userResponse = await fetch(`https://avatar-cyan.vercel.app/api/${dev.id}`);
            if (userResponse.ok) {
              userData = await userResponse.json();
            }
          } catch (userError) {
            console.warn(`Failed to fetch user data for ${dev.name}:`, userError);
          }
          
          try {
            const bannerResponse = await fetch(`https://avatar-cyan.vercel.app/api/banner/${dev.id}`);
            if (bannerResponse.ok) {
              bannerData = await bannerResponse.json();
            }
          } catch (bannerError) {
            console.warn(`Failed to fetch banner data for ${dev.name}:`, bannerError);
          }

          return {
            ...dev,
            id: dev.id,
            avatarUrl: userData.avatarUrl,
            username: userData.username,
            bannerUrl: bannerData.bannerUrl
          };
        } catch (err) {
          console.warn(`Failed to fetch data for ${dev.name}:`, err);
          return dev;
        }
      }));

      setDevelopers(fetched);
      setLoading(false);
    };

    fetch_dev_data();
  }, []);

  useEffect(() => {
    if (developers[currentIndex]?.id === 'custom-forevermoretogether') {
      audioRef.current?.play().catch(() => {});
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  }, [currentIndex]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    let targetName = params.get('con');

    if (!targetName && developers.length > 0 && !hasInitialized) {
      const randomIndex = Math.floor(Math.random() * developers.length);
      targetName = developers[randomIndex].name;
      setCurrentIndex(randomIndex);
      setHasInitialized(true);

      navigate(`?con=${encodeURIComponent(targetName)}`, { replace: true });
      return;
    }

    if (targetName && developers.length > 0) {
      const index = developers.findIndex(dev =>
        dev.name.toLowerCase() === targetName.toLowerCase()
      );

      if (index !== -1) {
        setCurrentIndex(index);
        setHasInitialized(true);
      } else if (!hasInitialized) {
        const randomIndex = Math.floor(Math.random() * developers.length);
        setCurrentIndex(randomIndex);
        setHasInitialized(true);
        navigate(`?con=${encodeURIComponent(developers[randomIndex].name)}`, { replace: true });
      }
    }
  }, [developers, location.search, navigate, hasInitialized]);

  const next_dev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      const newIndex = (currentIndex + 1) % developers.length;
      setCurrentIndex(newIndex);
      navigate(`?con=${encodeURIComponent(developers[newIndex].name)}`, { replace: true });
      setTimeout(() => setIsTransitioning(false), 200);
    }, 200);
  };

  const prev_dev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      const newIndex = (currentIndex - 1 + developers.length) % developers.length;
      setCurrentIndex(newIndex);
      navigate(`?con=${encodeURIComponent(developers[newIndex].name)}`, { replace: true });
      setTimeout(() => setIsTransitioning(false), 200);
    }, 200);
  };

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
      navigate(`?con=${encodeURIComponent(developers[index].name)}`, { replace: true });
      setTimeout(() => setIsTransitioning(false), 200);
    }, 200);
  };

  const Social_click = (type: 'discord' | 'github', url?: string) => {
    if (type === 'discord' && developers[currentIndex].id !== 'custom-forevermoretogether') {
      window.open(`https://discord.com/users/${developers[currentIndex].id}`, '_blank');
    } else if (type === 'github' && url) {
      window.open(url, '_blank');
    }
  };

  if (loading) {
    return (
      <>
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32 pb-12 px-4 sm:px-6">
          <div className="absolute inset-0 bg-black/60"></div>
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="https://files.catbox.moe/2lht8i.mp4" type="video/mp4" /> 
          </video>
          <div className="text-center relative z-10">
            <div 
              className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4"
              style={{ borderColor: `${colors.primary}40`, borderTopColor: 'transparent' }}
            ></div>
            <p className="text-gray-300">Loading contributors...</p>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32 pb-12 px-4 sm:px-6">
          <div className="absolute inset-0 bg-black/60"></div>
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="https://files.catbox.moe/2lht8i.mp4" type="video/mp4" />
          </video>
          <div className="text-center relative z-10">
            <p className="text-red-400 mb-4">Error loading contributors: {error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg border"
              style={{ borderColor: colors.primary, color: colors.primary }}
            >
              Retry
            </button>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  const currentDeveloper = developers[currentIndex];

  return (
    <>
      <audio ref={audioRef} src="https://files.catbox.moe/ny9lu8.mp4" preload="auto" />
      <section className="min-h-screen relative overflow-hidden pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="text-center mb-16 mt-8">
            <div className="flex items-center justify-center mb-6">
              <div 
                className="relative p-4 rounded-2xl border group mt-8"
                style={{
                  background: `linear-gradient(135deg, ${colors.primary}15, rgba(0,0,0,0.4))`,
                  borderColor: `${colors.primary}40`,
                  boxShadow: `0 15px 30px ${colors.primary}25`,
                }}
              >
                <Users size={32} style={{ color: colors.primary }} className="group-hover:scale-110 transition-transform duration-500" />
                <div 
                  className="absolute inset-0 rounded-2xl opacity-40 blur-lg animate-pulse"
                  style={{
                    background: `radial-gradient(circle, ${colors.primary}40, transparent)`,
                  }}
                />
              </div>
            </div>
            
            <h1 
              className="font-orbitron font-black text-3xl sm:text-4xl md:text-5xl mb-4"
              style={{
                color: colors.primary,
                textShadow: `0 0 30px ${colors.primary}50`,
              }}
            >
              Our Contributor
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Meet the talented developers and contributors who make Ronix possible
            </p>
          </div>

          {/* Three-column layout: Navigation | Contributor | Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
            <div className="lg:col-span-3 order-2 lg:order-1">
              <div className="h-full">
                <div 
                  className="bg-black/60 backdrop-blur-xl rounded-3xl p-6 border h-full"
                  style={{ 
                    borderColor: `${colors.primary}30`,
                    boxShadow: `0 10px 30px ${colors.primary}15`
                  }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Users size={16} style={{ color: colors.primary }} />
                    <span 
                      className="text-sm font-semibold font-orbitron"
                      style={{ color: colors.primaryLight }}
                    >
                      Contributors
                    </span>
                  </div>
                  
                  <div 
                    className="text-xs text-gray-400 font-orbitron mb-4 text-center"
                  >
                    {currentIndex + 1} of {developers.length}
                  </div>

                  {/* Mobile dots navigation */}
                  <div className="lg:hidden mb-6">
                    <div className="flex items-center justify-center gap-3 mb-4 flex-wrap">
                      {developers.slice(Math.max(0, currentIndex - 2), Math.min(developers.length, currentIndex + 3)).map((dev, relativeIndex) => {
                        const actualIndex = Math.max(0, currentIndex - 2) + relativeIndex;
                        const isActive = actualIndex === currentIndex;
                        
                        return (
                          <button
                            key={actualIndex}
                            onClick={() => goToSlide(actualIndex)}
                            disabled={isTransitioning}
                            className={`relative transition-all duration-300 ${
                              isTransitioning ? 'opacity-50' : ''
                            }`}
                            style={{ cursor: isTransitioning ? 'not-allowed' : 'pointer' }}
                          >
                            <div 
                              className={`rounded-full border-2 transition-all duration-300 ${
                                isActive ? 'w-8 h-3 scale-110' : 'w-3 h-3 hover:scale-125'
                              }`}
                              style={{
                                background: isActive 
                                  ? `linear-gradient(90deg, ${colors.primary}, ${colors.primaryLight})` 
                                  : 'transparent',
                                borderColor: isActive ? colors.primary : `${colors.primary}50`,
                                boxShadow: isActive 
                                  ? `0 0 15px ${colors.primary}70, 0 0 30px ${colors.primary}40` 
                                  : 'none',
                              }}
                            />
                            {isActive && (
                              <div 
                                className="absolute inset-0 rounded-full animate-pulse"
                                style={{ 
                                  background: `linear-gradient(90deg, ${colors.primary}60, ${colors.primaryLight}60)`,
                                  animationDuration: '2s'
                                }}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Desktop grid navigation */}
                  <div className="hidden lg:block mb-6">
                    <div className="grid grid-cols-3 gap-1.5 mb-4">
                      {developers.map((dev, index) => (
                        <button
                          key={index}
                          onClick={() => goToSlide(index)}
                          disabled={isTransitioning}
                          className={`group relative transition-all duration-300 ${
                            isTransitioning ? 'opacity-50' : ''
                          }`}
                          style={{ cursor: isTransitioning ? 'not-allowed' : 'pointer' }}
                          title={dev.name}
                        >
                          <div 
                            className={`w-full aspect-square rounded-xl border-2 transition-all duration-300 relative overflow-hidden ${
                              index === currentIndex ? 'scale-110' : 'hover:scale-105'
                            }`}
                            style={{
                              background: index === currentIndex 
                                ? `linear-gradient(135deg, ${colors.primary}40, ${colors.primaryLight}30)` 
                                : `linear-gradient(135deg, ${colors.primary}15, rgba(0,0,0,0.3))`,
                              borderColor: index === currentIndex ? colors.primary : `${colors.primary}40`,
                              boxShadow: index === currentIndex 
                                ? `0 0 20px ${colors.primary}60, 0 0 40px ${colors.primary}30` 
                                : 'none',
                              transform: 'scale(0.85)',
                            }}
                          >
                            {dev.avatarUrl ? (
                              <img 
                                src={dev.avatarUrl}
                                alt={dev.name}
                                className="w-full h-full object-cover rounded-lg"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(dev.name)}&background=${colors.primary.slice(1)}&color=ffffff&size=64`;
                                }}
                              />
                            ) : (
                              <div 
                                className="w-full h-full flex items-center justify-center text-xs font-bold"
                                style={{ color: colors.primaryLight }}
                              >
                                {dev.name.charAt(0).toUpperCase()}
                              </div>
                            )}
                            
                            {index === currentIndex && (
                              <>
                                <div 
                                  className="absolute inset-0 rounded-lg animate-ping"
                                  style={{ 
                                    background: `linear-gradient(135deg, ${colors.primary}30, ${colors.primaryLight}20)`,
                                    animationDuration: '2s'
                                  }}
                                />
                                <div 
                                  className="absolute inset-0 rounded-lg"
                                  style={{
                                    background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)`,
                                    animation: 'shimmer 2s ease-in-out infinite',
                                  }}
                                />
                              </>
                            )}
                          </div>
                          
                          {/* Name tooltip on hover */}
                          <div 
                            className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-black/90 border rounded-lg text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap z-20 pointer-events-none"
                            style={{
                              borderColor: `${colors.primary}40`,
                              color: colors.primaryLight,
                              boxShadow: `0 4px 15px ${colors.primary}25`
                            }}
                          >
                            {dev.name}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium"
                      style={{
                        backgroundColor: `${colors.primary}15`,
                        borderColor: `${colors.primary}40`,
                        color: colors.primaryLight
                      }}
                    >
                      <div 
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{ backgroundColor: colors.primary }}
                      />
                      <span className="hidden lg:inline">Click avatar</span>
                      <span className="lg:hidden">Navigate</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contributor Card - Center */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative">
                <div 
                  className={`backdrop-blur-md rounded-2xl p-6 border transition-all duration-500 overflow-hidden relative ${
                    isTransitioning ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'
                  }`}
                  style={{
                    borderColor: `${colors.primary}40`,
                    boxShadow: `0 15px 30px ${colors.primary}20`,
                    background: 'rgba(0,0,0,0.6)',
                    minHeight: '400px',
                  }}
                >
                  {currentDeveloper?.id === 'custom-forevermoretogether' ? (
                    <div className="absolute inset-0 rounded-3xl overflow-hidden">
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                        key={currentDeveloper.id}
                      >
                        <source src="https://files.catbox.moe/ny9lu8.mp4" type="video/mp4" />
                      </video>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40 rounded-3xl"></div>
                    </div>
                  ) : currentDeveloper?.bannerUrl ? (
                    <div 
                      className="absolute inset-0 rounded-3xl"
                      style={{
                        backgroundImage: `url(${currentDeveloper.bannerUrl})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30 rounded-3xl"></div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 rounded-3xl overflow-hidden">
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                      >
                        <source src="https://files.catbox.moe/2lht8i.mp4" type="video/mp4" />
                      </video>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30"></div>
                    </div>
                  )}
                  
                  <div className="relative z-10 h-full flex flex-col justify-center">
                    <div className="text-center">
                      <div className="relative mb-6">
                        <div className="absolute -inset-3 rounded-full opacity-50 animate-pulse-glow"
                             style={{
                               background: `radial-gradient(circle, ${colors.primary}40, transparent)`,
                               filter: 'blur(8px)',
                             }}
                        ></div>
                        <div 
                          className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full border-3 overflow-hidden transition-all duration-300 hover:scale-105 backdrop-blur-sm"
                          style={{
                            borderColor: colors.primary,
                            boxShadow: `0 0 25px ${colors.primary}60, 0 0 50px ${colors.primary}30, inset 0 0 20px rgba(0,0,0,0.4)`,
                          }}
                        >
                          {currentDeveloper?.avatarUrl ? (
                            <img 
                              src={currentDeveloper.avatarUrl}
                              alt={currentDeveloper.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentDeveloper.name)}&background=${colors.primary.slice(1)}&color=ffffff&size=256`;
                              }}
                            />
                          ) : (
                            <div 
                              className="w-full h-full flex items-center justify-center text-2xl font-bold"
                              style={{ 
                                backgroundColor: `${colors.primary}20`,
                                color: colors.primary
                              }}
                            >
                              {currentDeveloper?.name.charAt(0).toUpperCase()}
                            </div>
                          )}
                        </div>
                      </div>

                      <h2 
                        className="text-xl sm:text-2xl font-bold mb-3 font-orbitron drop-shadow-lg"
                        style={{ 
                          color: colors.primary,
                          textShadow: `0 0 20px ${colors.primary}70, 0 2px 4px rgba(0,0,0,0.8), 0 0 40px ${colors.primary}30`
                        }}
                      >
                        {currentDeveloper?.name}
                      </h2>

                      <div 
                        className="inline-block px-3 py-1.5 rounded-full border mb-4 text-xs backdrop-blur-md"
                        style={{
                          backgroundColor: `${colors.primary}25`,
                          borderColor: `${colors.primary}60`,
                          color: colors.primaryLight,
                          boxShadow: `0 6px 20px ${colors.primary}30, inset 0 1px 0 rgba(255,255,255,0.1)`,
                          textShadow: '0 1px 2px rgba(0,0,0,0.8)'
                        }}
                      >
                        <span className="font-semibold">{currentDeveloper?.role}</span>
                      </div>

                      <p className="text-white leading-relaxed mb-6 text-sm px-4 drop-shadow-lg font-medium"
                         style={{
                           textShadow: '0 2px 4px rgba(0,0,0,0.9), 0 1px 2px rgba(0,0,0,0.8)'
                         }}>
                        {currentDeveloper?.description}
                      </p>

                      <div className="flex items-center justify-center gap-4">
                        {currentDeveloper?.id !== 'custom-forevermoretogether' && (
                          <button
                            onClick={() => Social_click('discord')}
                            className="group relative flex items-center justify-center gap-2 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105 text-xs backdrop-blur-md overflow-hidden"
                            style={{
                              background: `linear-gradient(135deg, #5865F2, #4752C4)`,
                              boxShadow: `0 6px 20px #5865F230, inset 0 1px 0 rgba(255,255,255,0.2)`,
                              border: '1px solid rgba(255,255,255,0.1)'
                            }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12"></div>
                            <div className="relative z-10 flex items-center gap-2">
                              <FaDiscord size={16} />
                              <span>Discord</span>
                            </div>
                          </button>
                        )}
                        
                        {currentDeveloper?.github && (
                          <button
                            onClick={() => Social_click('github', currentDeveloper.github)}
                            className="group relative flex items-center justify-center gap-2 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105 text-xs backdrop-blur-md overflow-hidden"
                            style={{
                              background: `linear-gradient(135deg, #333, #24292e)`,
                              boxShadow: `0 6px 20px #33333330, inset 0 1px 0 rgba(255,255,255,0.1)`,
                              border: '1px solid rgba(255,255,255,0.1)'
                            }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12"></div>
                            <div className="relative z-10 flex items-center gap-2">
                              <FaGithub size={16} />
                              <span>GitHub</span>
                            </div>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation arrows - below contributor card */}
                <div className="flex items-center justify-center gap-8 mt-6">
                  <button
                    onClick={prev_dev}
                    disabled={isTransitioning}
                    className="flex items-center justify-center w-14 h-14 rounded-2xl border-2 transition-all duration-500 hover:scale-110 group backdrop-blur-md relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}15, rgba(0,0,0,0.4))`,
                      borderColor: `${colors.primary}50`,
                      boxShadow: `0 8px 25px ${colors.primary}20`,
                      opacity: isTransitioning ? 0.5 : 1,
                      cursor: isTransitioning ? 'not-allowed' : 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      if (!isTransitioning) {
                        e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}25, ${colors.primaryLight}15)`;
                        e.currentTarget.style.borderColor = colors.primary;
                        e.currentTarget.style.boxShadow = `0 12px 35px ${colors.primary}40, 0 0 25px ${colors.primary}30`;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isTransitioning) {
                        e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}15, rgba(0,0,0,0.4))`;
                        e.currentTarget.style.borderColor = `${colors.primary}50`;
                        e.currentTarget.style.boxShadow = `0 8px 25px ${colors.primary}20`;
                      }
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
                    <ChevronLeft size={24} style={{ color: colors.primaryLight }} className="relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  </button>

                  <button
                    onClick={next_dev}
                    disabled={isTransitioning}
                    className="flex items-center justify-center w-14 h-14 rounded-2xl border-2 transition-all duration-500 hover:scale-110 group backdrop-blur-md relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}15, rgba(0,0,0,0.4))`,
                      borderColor: `${colors.primary}50`,
                      boxShadow: `0 8px 25px ${colors.primary}20`,
                      opacity: isTransitioning ? 0.5 : 1,
                      cursor: isTransitioning ? 'not-allowed' : 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      if (!isTransitioning) {
                        e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}25, ${colors.primaryLight}15)`;
                        e.currentTarget.style.borderColor = colors.primary;
                        e.currentTarget.style.boxShadow = `0 12px 35px ${colors.primary}40, 0 0 25px ${colors.primary}30`;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isTransitioning) {
                        e.currentTarget.style.background = `linear-gradient(135deg, ${colors.primary}15, rgba(0,0,0,0.4))`;
                        e.currentTarget.style.borderColor = `${colors.primary}50`;
                        e.currentTarget.style.boxShadow = `0 8px 25px ${colors.primary}20`;
                      }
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
                    <ChevronRight size={24} style={{ color: colors.primaryLight }} className="relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </div>

            {/* Team Stats Card - Right Side */}
            <div className="lg:col-span-3 order-3 lg:order-3">
              <div 
                className="bg-black/50 backdrop-blur-xl rounded-2xl p-6 border relative overflow-hidden h-full"
                style={{ 
                  borderColor: `${colors.primary}40`,
                  boxShadow: `0 10px 25px ${colors.primary}15`
                }}
              >
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Star size={18} style={{ color: colors.primary }} />
                    <h3 
                      className="text-lg font-bold font-orbitron"
                      style={{ color: colors.primary }}
                    >
                      Team Stats
                    </h3>
                  </div>
                  
                  <div 
                    className="text-3xl font-black mb-2 font-orbitron"
                    style={{ 
                      color: colors.primaryLight,
                      textShadow: `0 0 20px ${colors.primaryLight}60`
                    }}
                  >
                    {developers.length}
                  </div>
                  <p className="text-white text-sm font-medium mb-4">
                    Total Contributors
                  </p>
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

export default Developers;
