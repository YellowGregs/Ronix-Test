import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Pause, Play } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.15); // Low volume by default
  const [beatIntensity, setBeatIntensity] = useState(0);
  const [frequencyData, setFrequencyData] = useState<number[]>([]);
  const [isVisualizationEnabled, setIsVisualizationEnabled] = useState(true);

  // const [isVisualizationEnabled, setIsVisualizationEnabled] = useState(() => {
  // if (typeof window !== 'undefined') {
  //   return window.innerWidth >= 768;
  // }
  //   return true;
  // });
  const lastUpdateTimeRef = useRef<number>(0);
  const isMobile = window.innerWidth < 768;
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const initializeAudioAnalysis = () => {
    const audio = audioRef.current;
    if (!audio || audioContextRef.current) return;

    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      const source = audioContext.createMediaElementSource(audio);
      
      analyser.fftSize = isMobile ? 128 : 256;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      source.connect(analyser);
      analyser.connect(audioContext.destination);
      
      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      dataArrayRef.current = dataArray;
      
      startBeatDetection();
    } catch (error) {
      console.log('Audio analysis not supported');
    }
  };

  // beat detection and visualization
  const startBeatDetection = () => {
    const detectBeat = () => {
      const now = performance.now();
      const throttleTime = isMobile ? 33.33 : 16.67;
      if (now - lastUpdateTimeRef.current < throttleTime) {
        if (isPlaying) {
          animationFrameRef.current = requestAnimationFrame(detectBeat);
        }
        return;
      }
      lastUpdateTimeRef.current = now;

      if (!analyserRef.current || !dataArrayRef.current) return;
      
      analyserRef.current.getByteFrequencyData(dataArrayRef.current);
      
      const bassRange = dataArrayRef.current.slice(0, isMobile ? 3 : 6);
      const bassAverage = bassRange.reduce((sum, value) => sum + value, 0) / bassRange.length;
      
      const midRange = dataArrayRef.current.slice(isMobile ? 3 : 6, isMobile ? 12 : 24);
      const midAverage = midRange.reduce((sum, value) => sum + value, 0) / midRange.length;
      
      const intensity = (bassAverage + midAverage) / 2;
      const normalizedIntensity = Math.min(intensity / 128, 1);
      
      setBeatIntensity(normalizedIntensity);
      
      const bars = isMobile ? 8 : 16;
      const frequencyBars: number[] = [];
      const step = Math.floor(dataArrayRef.current.length / bars);
      
      for (let i = 0; i < bars; i++) {
        const start = i * step;
        const end = start + step;
        const slice = dataArrayRef.current.slice(start, end);
        const average = slice.reduce((sum, value) => sum + value, 0) / slice.length;
        frequencyBars.push(Math.min(average / 255, 1));
      }
      
      setFrequencyData(frequencyBars);
      
      if (isPlaying) {
        animationFrameRef.current = requestAnimationFrame(detectBeat);
      }
    };
    
    if (isPlaying) {
      detectBeat();
    }
  };

  useEffect(() => {
    if (isPlaying && analyserRef.current) {
      startBeatDetection();
    } else if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      setBeatIntensity(0);
      setFrequencyData([]);
    }
  }, [isPlaying]);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
    audio.loop = true;
    audio.muted = false;
    audio.autoplay = true;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        initializeAudioAnalysis();
      } catch (error) {
        console.log('Autoplay blocked, waiting for user interaction');
        
        const handleFirstInteraction = async () => {
          try {
            await audio.play();
            setIsPlaying(true);
            initializeAudioAnalysis();
            document.removeEventListener('click', handleFirstInteraction);
            document.removeEventListener('keydown', handleFirstInteraction);
            document.removeEventListener('touchstart', handleFirstInteraction);
          } catch (err) {
            console.log('Failed to play audio after user interaction');
          }
        };
        
        document.addEventListener('click', handleFirstInteraction);
        document.addEventListener('keydown', handleFirstInteraction);
        document.addEventListener('touchstart', handleFirstInteraction);
        
        return () => {
          document.removeEventListener('click', handleFirstInteraction);
          document.removeEventListener('keydown', handleFirstInteraction);
          document.removeEventListener('touchstart', handleFirstInteraction);
        };
      }
    };

    playAudio();

    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, [volume]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
        if (!audioContextRef.current) {
          initializeAudioAnalysis();
        }
      }
    } catch (error) {
      console.log('Audio playback failed');
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted) {
      audio.volume = volume;
      setIsMuted(false);
    } else {
      audio.volume = 0;
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    
    const audio = audioRef.current;
    if (audio && !isMuted) {
      audio.volume = newVolume;
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="https://files.catbox.moe/79p4r5.mp3"
        preload="auto"
        crossOrigin="anonymous"
      />
      
      <div className="fixed inset-0 pointer-events-none z-0">
        {isVisualizationEnabled && (
          <>
            {!isMobile && (
              <div 
                className="absolute inset-0 transition-opacity duration-200"
                style={{
                  background: `radial-gradient(circle at center, ${colors.primary}${Math.floor(beatIntensity * 20).toString(16).padStart(2, '0')}, transparent 60%)`,
                  opacity: beatIntensity * 0.3,
                }}
              />
            )}
            
            <div className="fixed bottom-0 left-0 right-0 flex items-end justify-center gap-1 px-2 sm:px-4 pb-2 sm:pb-4 pointer-events-none z-10">
              {frequencyData.map((frequency, index) => {
                const barWidth = Math.max(isMobile ? 4 : 2, (window.innerWidth * (isMobile ? 0.6 : 0.8)) / frequencyData.length - 2);
                const barHeight = Math.max(3, frequency * (isMobile ? 40 : 80));
                const alpha = Math.floor(frequency * 200).toString(16).padStart(2, '0');
                
                return (
                  <div
                    key={index}
                    className={isMobile ? "" : "will-change-transform"}
                    style={{
                      width: `${barWidth}px`,
                      height: `${barHeight}px`,
                      background: `linear-gradient(to top, ${colors.primary}${alpha}, ${colors.primaryLight}${Math.floor(frequency * 150).toString(16).padStart(2, '0')})`,
                      borderRadius: '2px 2px 0 0',
                      boxShadow: !isMobile && frequency > 0.3 ? `0 0 ${frequency * 8}px ${colors.primary}60` : 'none',
                      opacity: isPlaying ? 0.9 : 0.3,
                      transform: `scaleY(${0.3 + frequency * 0.7})`,
                      transformOrigin: 'bottom',
                      transition: isMobile ? 'none' : 'transform 0.1s ease-out',
                    }}
                  />
                );
              })}
            </div>
            
            {!isMobile && (
              <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-5">
                <div className="relative w-48 h-48 lg:w-64 lg:h-64">
                  {frequencyData.slice(0, 12).map((frequency, index) => {
                    const angle = (index / 12) * 360;
                    const radius = window.innerWidth < 1024 ? 50 : 70;
                    const barLength = frequency * 35;
                    const alpha = Math.floor(frequency * 180).toString(16).padStart(2, '0');
                    
                    return (
                      <div
                        key={`circular-${index}`}
                        className="absolute will-change-transform"
                        style={{
                          width: '3px',
                          height: `${Math.max(6, barLength)}px`,
                          background: `linear-gradient(to top, ${colors.primary}${alpha}, ${colors.primaryLight}${Math.floor(frequency * 120).toString(16).padStart(2, '0')})`,
                          transformOrigin: 'bottom center',
                          transform: `rotate(${angle}deg) translateY(-${radius}px) scaleY(${0.4 + frequency * 0.6})`,
                          left: '50%',
                          bottom: '50%',
                          marginLeft: '-1.5px',
                          borderRadius: '2px',
                          boxShadow: frequency > 0.4 ? `0 0 ${frequency * 6}px ${colors.primary}50` : 'none',
                          opacity: isPlaying ? 0.8 : 0.2,
                          transition: 'transform 0.1s ease-out',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            )}
            
            {window.innerWidth >= 1200 && (
              <>
                <div className="fixed left-2 top-1/2 transform -translate-y-1/2 flex flex-col items-start gap-1 pointer-events-none z-10">
                  {frequencyData.slice(0, 6).map((frequency, index) => {
                    const alpha = Math.floor(frequency * 200).toString(16).padStart(2, '0');
                    return (
                      <div
                        key={`left-${index}`}
                        className="will-change-transform"
                        style={{
                          width: `${Math.max(4, frequency * 40)}px`,
                          height: '4px',
                          background: `linear-gradient(to right, ${colors.primary}${alpha}, ${colors.primaryLight}${Math.floor(frequency * 150).toString(16).padStart(2, '0')})`,
                          borderRadius: '0 2px 2px 0',
                          boxShadow: frequency > 0.3 ? `0 0 ${frequency * 4}px ${colors.primary}40` : 'none',
                          opacity: isPlaying ? 0.8 : 0.3,
                          transform: `scaleX(${0.3 + frequency * 0.7})`,
                          transformOrigin: 'left',
                          transition: 'transform 0.1s ease-out',
                        }}
                      />
                    );
                  })}
                </div>
                
                <div className="fixed right-2 top-1/2 transform -translate-y-1/2 flex flex-col items-end gap-1 pointer-events-none z-10">
                  {frequencyData.slice(6, 12).map((frequency, index) => {
                    const alpha = Math.floor(frequency * 200).toString(16).padStart(2, '0');
                    return (
                      <div
                        key={`right-${index}`}
                        className="will-change-transform"
                        style={{
                          width: `${Math.max(4, frequency * 40)}px`,
                          height: '4px',
                          background: `linear-gradient(to left, ${colors.primary}${alpha}, ${colors.primaryLight}${Math.floor(frequency * 150).toString(16).padStart(2, '0')})`,
                          borderRadius: '2px 0 0 2px',
                          boxShadow: frequency > 0.3 ? `0 0 ${frequency * 4}px ${colors.primary}40` : 'none',
                          opacity: isPlaying ? 0.8 : 0.3,
                          transform: `scaleX(${0.3 + frequency * 0.7})`,
                          transformOrigin: 'right',
                          transition: 'transform 0.1s ease-out',
                        }}
                      />
                    );
                  })}
                </div>
              </>
            )}
            
            {!isMobile && (
              <>
                <div 
                  className="absolute top-4 left-4 w-16 h-16 lg:w-24 lg:h-24 rounded-full blur-xl transition-all duration-200"
                  style={{
                    background: `radial-gradient(circle, ${colors.primaryLight}${Math.floor(beatIntensity * 40).toString(16).padStart(2, '0')}, transparent)`,
                    transform: `scale(${1 + beatIntensity * 0.2})`,
                  }}
                />
                
                <div 
                  className="absolute top-4 right-4 w-16 h-16 lg:w-24 lg:h-24 rounded-full blur-xl transition-all duration-200"
                  style={{
                    background: `radial-gradient(circle, ${colors.primary}${Math.floor(beatIntensity * 40).toString(16).padStart(2, '0')}, transparent)`,
                    transform: `scale(${1 + beatIntensity * 0.2})`,
                  }}
                />
              </>
            )}
          </>
        )}
      </div>
      
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        <div 
          className="group bg-black/90 backdrop-blur-xl border rounded-2xl p-2 sm:p-3 transition-all duration-300 hover:scale-105 hover:bg-black/95"
          style={{
            borderColor: `${colors.primary}40`,
            boxShadow: `0 8px 32px ${colors.primary}20, 0 0 0 1px ${colors.primary}10`,
          }}
        >
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={togglePlay}
              className="relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-xl transition-all duration-300 hover:scale-110 overflow-hidden group/btn"
              style={{
                background: `linear-gradient(135deg, ${colors.primary}20, ${colors.primary}10)`,
                border: `1px solid ${colors.primary}30`,
              }}
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${colors.primary}30, ${colors.primary}15)`,
                }}
              ></div>
              <div className="relative z-10">
                {isPlaying ? (
                  <Pause size={isMobile ? 10 : 12} style={{ color: colors.primaryLight }} />
                ) : (
                  <Play size={isMobile ? 10 : 12} style={{ color: colors.primaryLight }} />
                )}
              </div>
            </button>

            <button
              onClick={toggleMute}
              className="relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-xl transition-all duration-300 hover:scale-110 overflow-hidden group/btn"
              style={{
                background: isMuted 
                  ? 'linear-gradient(135deg, #EF444420, #EF444410)' 
                  : `linear-gradient(135deg, ${colors.primary}20, ${colors.primary}10)`,
                border: isMuted 
                  ? '1px solid #EF444430' 
                  : `1px solid ${colors.primary}30`,
              }}
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"
                style={{
                  background: isMuted 
                    ? 'linear-gradient(135deg, #EF444430, #EF444415)' 
                    : `linear-gradient(135deg, ${colors.primary}30, ${colors.primary}15)`,
                }}
              ></div>
              <div className="relative z-10">
                {isMuted ? (
                  <VolumeX size={isMobile ? 10 : 12} className="text-red-400" />
                ) : (
                  <Volume2 size={isMobile ? 10 : 12} style={{ color: colors.primaryLight }} />
                )}
              </div>
            </button>

            <button
              onClick={() => setIsVisualizationEnabled(!isVisualizationEnabled)}
              className="relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-xl transition-all duration-300 hover:scale-110 overflow-hidden group/btn"
              style={{
                background: isVisualizationEnabled 
                  ? `linear-gradient(135deg, ${colors.primary}20, ${colors.primary}10)` 
                  : 'linear-gradient(135deg, #6B728020, #6B728010)',
                border: isVisualizationEnabled 
                  ? `1px solid ${colors.primary}30` 
                  : '1px solid #6B728030',
              }}
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"
                style={{
                  background: isVisualizationEnabled 
                    ? `linear-gradient(135deg, ${colors.primary}30, ${colors.primary}15)` 
                    : 'linear-gradient(135deg, #6B728030, #6B728015)',
                }}
              ></div>
              <div className="relative z-10">
                <div className="flex space-x-0.5">
                  <div className={`w-0.5 h-1.5 sm:h-2 rounded-full ${isVisualizationEnabled ? 'bg-current' : 'bg-gray-500'}`} style={{ color: isVisualizationEnabled ? colors.primaryLight : '#6B7280' }}></div>
                  <div className={`w-0.5 h-2 sm:h-3 rounded-full ${isVisualizationEnabled ? 'bg-current' : 'bg-gray-500'}`} style={{ color: isVisualizationEnabled ? colors.primaryLight : '#6B7280' }}></div>
                  <div className={`w-0.5 h-1.5 sm:h-2 rounded-full ${isVisualizationEnabled ? 'bg-current' : 'bg-gray-500'}`} style={{ color: isVisualizationEnabled ? colors.primaryLight : '#6B7280' }}></div>
                </div>
              </div>
            </button>
            <div className="relative">
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                className="w-8 sm:w-12 h-1 rounded-full appearance-none cursor-pointer transition-all duration-300 hover:scale-105"
                style={{
                  background: `linear-gradient(to right, ${colors.primary} 0%, ${colors.primary} ${volume * 100}%, rgba(255,255,255,0.15) ${volume * 100}%, rgba(255,255,255,0.15) 100%)`,
                }}
              />
            </div>
          </div>

          <div className="mt-1 sm:mt-2 flex items-center justify-center">
            <div className="flex items-center gap-1">
              <div 
                className={`w-1 h-1 rounded-full transition-all duration-300 ${isPlaying ? 'animate-pulse' : ''}`}
                style={{ backgroundColor: isPlaying ? colors.primary : '#6B7280' }}
              ></div>
              <div 
                className={`w-1 h-1 rounded-full transition-all duration-300 ${isPlaying ? 'animate-pulse' : ''}`}
                style={{ 
                  backgroundColor: isPlaying ? colors.primaryLight : '#6B7280',
                  animationDelay: '0.2s'
                }}
              ></div>
              <div 
                className={`w-1 h-1 rounded-full transition-all duration-300 ${isPlaying ? 'animate-pulse' : ''}`}
                style={{ 
                  backgroundColor: isPlaying ? colors.primary : '#6B7280',
                  animationDelay: '0.4s'
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: ${isMobile ? '8px' : '10px'};
          height: ${isMobile ? '8px' : '10px'};
          border-radius: 50%;
          background: ${colors.primary};
          cursor: pointer;
          border: 1px solid rgba(255,255,255,0.3);
          box-shadow: 0 0 8px ${colors.primary}60, 0 2px 4px rgba(0,0,0,0.3);
          transition: all 0.2s ease;
        }

        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(${isMobile ? '1.1' : '1.2'});
          box-shadow: 0 0 12px ${colors.primary}80, 0 4px 8px rgba(0,0,0,0.4);
        }

        input[type="range"]::-moz-range-thumb {
          width: ${isMobile ? '8px' : '10px'};
          height: ${isMobile ? '8px' : '10px'};
          border-radius: 50%;
          background: ${colors.primary};
          cursor: pointer;
          border: 1px solid rgba(255,255,255,0.3);
          box-shadow: 0 0 8px ${colors.primary}60, 0 2px 4px rgba(0,0,0,0.3);
          transition: all 0.2s ease;
        }

        input[type="range"]::-webkit-slider-track {
          height: 4px;
          border-radius: 2px;
        }

        input[type="range"]::-moz-range-track {
          height: 4px;
          border-radius: 2px;
          background: rgba(255,255,255,0.15);
        }

        @media (max-width: 640px) {
          .fixed.bottom-4.right-4 {
            bottom: 1rem;
            right: 1rem;
          }
        }
      `}</style>
    </>
  );
};

export default BackgroundMusic;
