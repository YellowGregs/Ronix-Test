import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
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
      description: 'Script Developer'
    },
    {
      id: '926894280797224980',
      name: 'Nop',
      role: 'Android Developer',
      description: 'Android Dev'
    },
    {
      id: '413908051645431848',
      name: 'Xgladius',
      role: 'Mac Developer',
      description: 'Mac Dev'
    },
    {
      id: '970776722461057096',
      name: 'Zyn',
      role: 'Script Dev',
      description: 'Script Developer of Ronix'
    },
    {
      id: '743187499148640286',
      name: 'Frame',
      role: 'N/A',
      description: 'N/A'
    },
    {
      id: '499924174329085953',
      name: 'Binary32',
      role: 'N/A',
      description: 'N/A'
    },
    {
      id: '1392241202866290718',
      name: 'Habibi',
      role: 'N/A',
      description: 'N/A'
    },
    {
      id: '773952016036790272',
      name: 'YellowGreg',
      role: 'Web Developer',
      description: 'Web Developer & UI/UX Designer',
      github: 'https://github.com/YellowGregs'
    },
    {
      id: '804955810820128798',
      name: 'Wspboy12',
      role: 'Web Developer & Designer',
      description: 'Web Developer & Designer',
      github: 'https://github.com/Wspboy12'
    },
    {
      id: '1049145878801293473',
      name: 'Itskh4ng',
      role: 'UI Developer',
      description: 'Android UI/UX Developer',
    },
    {
      id: 'custom-forevermoretogether',
      name: 'Forevermoretogether',
      role: 'Community Contributor',
      description: 'Contributed to Ronver continuing/getting back into the community, then helping create Ronix',
      customAvatar: 'https://files.catbox.moe/tiq2pv.webp',
      customVideo: 'https://files.catbox.moe/ny9lu8.mp4'
    },
    {
      id: '960225879382958134',
      name: 'Console',
      role: 'Window Developer',
      description: 'Window Developer for Ronix',
    },
    {
      id: '444915621801492490',
      name: 'ICrazych',
      role: 'N/A',
      description: 'N/A',
    },
    {
      id: '1322368185516687413',
      name: 'sihost',
      role: 'Developer',
      description: 'Developer'
    },
    {
      id: '1010213438972231750',
      name: 'nuageux',
      role: 'Developer',
      description: 'Developer'
    },
    {
      id: '1319549583017250908',
      name: 'pzxl',
      role: 'Developer',
      description: 'Developer'
    },
    {
      id: '1167163310358134855',
      name: 'Synex',
      role: 'Developer',
      description: 'Developer'
    },
    {
      id: '1269004077791055986',
      name: 'Severity',
      role: 'Developer',
      description: 'Developer'
    },
    {
      id: '667452866654371870',
      name: 'Anitta',
      role: 'Developer',
      description: 'Developer'
    },
    {
      id: '936359052533960794',
      name: 'Saint',
      role: 'Developer',
      description: 'Developer'
    },
    {
      id: '1149815662659784824',
      name: 'RLYY',
      role: 'Developer',
      description: 'Developer'
    },
    {
      id: '1178393849115181076',
      name: 'Johannesbuerger',
      role: 'Developer',
      description: 'Developer'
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
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 sm:pt-32 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="text-center mb-8 sm:mb-16">
            <h1 
              className="font-orbitron font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6"
              style={{
                color: colors.primary,
                textShadow: `0 0 30px ${colors.primary}50`,
              }}
            >
              Meet Our Contributors
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed px-4">
              The contributors behind Ronix, working tirelessly to bring you the best experience.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="flex items-center justify-center">
              <button
                onClick={prev_dev}
                disabled={isTransitioning}
                className="absolute left-2 sm:left-4 z-20 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border transition-all duration-300 hover:scale-110 group backdrop-blur-sm"
                style={{
                  backgroundColor: `${colors.primary}20`,
                  borderColor: `${colors.primary}40`,
                  opacity: isTransitioning ? 0.5 : 1,
                  cursor: isTransitioning ? 'not-allowed' : 'pointer'
                }}
                onMouseEnter={(e) => {
                  if (isTransitioning) return;
                  e.currentTarget.style.backgroundColor = `${colors.primary}30`;
                  e.currentTarget.style.borderColor = colors.primary;
                  e.currentTarget.style.boxShadow = `0 0 20px ${colors.primary}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = `${colors.primary}20`;
                  e.currentTarget.style.borderColor = `${colors.primary}40`;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <ChevronLeft size={20} style={{ color: colors.primaryLight }} />
              </button>

              <div className="mx-16 sm:mx-20 w-full max-w-lg">
                <div 
                  className={`backdrop-blur-md rounded-2xl sm:rounded-3xl p-6 sm:p-8 border transition-all duration-500 hover:scale-[1.02] overflow-hidden relative ${
                    isTransitioning ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'
                  }`}
                  style={{
                    borderColor: `${colors.primary}40`,
                    boxShadow: `0 25px 50px ${colors.primary}25`,
                    background: 'rgba(0,0,0,0.4)',
                  }}
                >
                  {currentDeveloper.id === 'custom-forevermoretogether' ? (
                    <div className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden">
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
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30 rounded-2xl sm:rounded-3xl"></div>
                    </div>
                  ) : currentDeveloper.bannerUrl ? (
                    <div 
                      className="absolute inset-0 rounded-2xl sm:rounded-3xl"
                      style={{
                        backgroundImage: `url(${currentDeveloper.bannerUrl})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 rounded-2xl sm:rounded-3xl"></div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden">
                      <div 
                        className="absolute inset-0 fire-gradient animate-fire-pulse"
                        style={{
                          background: `linear-gradient(45deg, 
                            ${colors.primary}20, 
                            ${colors.primaryLight}15, 
                            ${colors.primaryDark}25, 
                            ${colors.primary}20)`,
                          backgroundSize: '400% 400%',
                        }}
                      ></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20"></div>
                    </div>
                  )}
                  
                  <div className="relative z-10">
                    <div className="text-center">
                      <div className="relative mb-4 sm:mb-6">
                        <div className="absolute -inset-2 rounded-full opacity-60 animate-pulse-glow"
                             style={{
                               background: `radial-gradient(circle, ${colors.primary}40, transparent)`,
                               filter: 'blur(8px)',
                             }}
                        ></div>
                        <div 
                          className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full border-3 overflow-hidden transition-all duration-300 hover:scale-105 backdrop-blur-sm"
                          style={{
                            borderColor: colors.primary,
                            boxShadow: `0 0 30px ${colors.primary}60, 0 0 60px ${colors.primary}30, inset 0 0 20px rgba(0,0,0,0.3)`,
                          }}
                        >
                          {currentDeveloper.avatarUrl ? (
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
                              className="w-full h-full flex items-center justify-center text-lg font-bold"
                              style={{ 
                                backgroundColor: `${colors.primary}20`,
                                color: colors.primary
                              }}
                            >
                              {currentDeveloper.name.charAt(0).toUpperCase()}
                            </div>
                          )}
                        </div>
                      </div>

                      <h2 
                        className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 font-orbitron drop-shadow-lg"
                        style={{ 
                          color: colors.primary,
                          textShadow: `0 0 20px ${colors.primary}80, 0 2px 4px rgba(0,0,0,0.8), 0 0 40px ${colors.primary}40`
                        }}
                      >
                        {currentDeveloper.name}
                      </h2>

                      <div 
                        className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border mb-3 sm:mb-4 text-sm backdrop-blur-md"
                        style={{
                          backgroundColor: `${colors.primary}25`,
                          borderColor: `${colors.primary}60`,
                          color: colors.primaryLight,
                          boxShadow: `0 4px 15px ${colors.primary}30, inset 0 1px 0 rgba(255,255,255,0.1)`,
                          textShadow: '0 1px 2px rgba(0,0,0,0.8)'
                        }}
                      >
                        <span className="font-semibold">{currentDeveloper.role}</span>
                      </div>

                      <p className="text-white leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base px-2 drop-shadow-lg font-medium"
                         style={{
                           textShadow: '0 2px 4px rgba(0,0,0,0.9), 0 1px 2px rgba(0,0,0,0.8)'
                         }}>
                        {currentDeveloper.description}
                      </p>

                      <div className="flex items-center justify-center gap-3">
                        {currentDeveloper.id !== 'custom-forevermoretogether' && (
                          <button
                            onClick={() => Social_click('discord')}
                            className="group relative flex items-center justify-center gap-2 text-white px-4 py-2.5 rounded-lg font-semibold transition-all duration-300 hover:scale-105 text-sm backdrop-blur-md overflow-hidden"
                            style={{
                              background: `linear-gradient(135deg, #5865F2, #4752C4)`,
                              boxShadow: `0 8px 25px #5865F240, inset 0 1px 0 rgba(255,255,255,0.2)`,
                              border: '1px solid rgba(255,255,255,0.1)'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.boxShadow = `0 12px 30px #5865F260, inset 0 1px 0 rgba(255,255,255,0.3)`;
                              e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.boxShadow = `0 8px 25px #5865F240, inset 0 1px 0 rgba(255,255,255,0.2)`;
                              e.currentTarget.style.transform = 'scale(1)';
                            }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12 group-hover:animate-pulse"></div>
                            <div className="relative z-10 flex items-center gap-2">
                              <FaDiscord size={16} />
                              <span>Discord</span>
                            </div>
                          </button>
                        )}
                        
                        {currentDeveloper.github && (
                          <button
                            onClick={() => Social_click('github', currentDeveloper.github)}
                            className="group relative flex items-center justify-center gap-2 text-white px-4 py-2.5 rounded-lg font-semibold transition-all duration-300 hover:scale-105 text-sm backdrop-blur-md overflow-hidden"
                            style={{
                              background: `linear-gradient(135deg, #333, #24292e)`,
                              boxShadow: `0 8px 25px #33333350, inset 0 1px 0 rgba(255,255,255,0.1)`,
                              border: '1px solid rgba(255,255,255,0.1)'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.boxShadow = `0 12px 30px #33333360, inset 0 1px 0 rgba(255,255,255,0.2)`;
                              e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.boxShadow = `0 8px 25px #33333350, inset 0 1px 0 rgba(255,255,255,0.1)`;
                              e.currentTarget.style.transform = 'scale(1)';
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
              </div>

              <button
                onClick={next_dev}
                disabled={isTransitioning}
                className="absolute right-2 sm:right-4 z-20 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border transition-all duration-300 hover:scale-110 group backdrop-blur-sm"
                style={{
                  backgroundColor: `${colors.primary}20`,
                  borderColor: `${colors.primary}40`,
                  opacity: isTransitioning ? 0.5 : 1,
                  cursor: isTransitioning ? 'not-allowed' : 'pointer'
                }}
                onMouseEnter={(e) => {
                  if (isTransitioning) return;
                  e.currentTarget.style.backgroundColor = `${colors.primary}30`;
                  e.currentTarget.style.borderColor = colors.primary;
                  e.currentTarget.style.boxShadow = `0 0 20px ${colors.primary}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = `${colors.primary}20`;
                  e.currentTarget.style.borderColor = `${colors.primary}40`;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <ChevronRight size={20} style={{ color: colors.primaryLight }} />
              </button>
            </div>

            <div className="flex justify-center mt-6 sm:mt-8 space-x-2">
              {developers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  disabled={isTransitioning}
                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 backdrop-blur-sm ${
                    index === currentIndex ? 'scale-125' : 'hover:scale-110'
                  } ${isTransitioning ? 'opacity-50' : ''}`}
                  style={{
                    backgroundColor: index === currentIndex ? colors.primary : `${colors.primary}50`,
                    boxShadow: index === currentIndex ? `0 0 15px ${colors.primary}70` : 'none',
                    cursor: isTransitioning ? 'not-allowed' : 'pointer'
                  }}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 sm:mt-12 max-w-2xl mx-auto">
            <div 
              className="bg-black/50 backdrop-blur-xl rounded-xl sm:rounded-2xl p-4 sm:p-6 border relative overflow-hidden"
              style={{ 
                borderColor: `${colors.primary}40`,
                boxShadow: `0 20px 40px ${colors.primary}20, inset 0 1px 0 rgba(255,255,255,0.1)`
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/40 rounded-xl sm:rounded-2xl"></div>
              <div className="relative z-10">
                <h3 
                  className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-center font-orbitron drop-shadow-lg"
                  style={{ 
                    color: colors.primary,
                    textShadow: `0 0 20px ${colors.primary}60, 0 2px 4px rgba(0,0,0,0.8)`
                  }}
                >
                  Contributors Team
                </h3>
                
                <div className="text-center">
                  <div 
                    className="text-2xl sm:text-3xl font-black mb-2 font-orbitron drop-shadow-lg"
                    style={{ 
                      color: colors.primaryLight,
                      textShadow: `0 0 25px ${colors.primaryLight}70, 0 2px 4px rgba(0,0,0,0.8)`
                    }}
                  >
                    {developers.length}
                  </div>
                  <p className="text-white text-sm sm:text-base font-medium drop-shadow-md"
                     style={{ textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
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
