import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Pause, Play } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.15); // Low volume by default
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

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
      } catch (error) {
        console.log('Autoplay blocked, waiting for user interaction');
        
        const handleFirstInteraction = async () => {
          try {
            await audio.play();
            setIsPlaying(true);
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

    // Try immediate autoplay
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
      />
      
      <div className="fixed bottom-6 right-6 z-50">
        <div 
          className="group bg-black/90 backdrop-blur-xl border rounded-2xl p-3 transition-all duration-300 hover:scale-105 hover:bg-black/95"
          style={{
            borderColor: `${colors.primary}40`,
            boxShadow: `0 8px 32px ${colors.primary}20, 0 0 0 1px ${colors.primary}10`,
          }}
        >
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="relative flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-300 hover:scale-110 overflow-hidden group/btn"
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
                  <Pause size={12} style={{ color: colors.primaryLight }} />
                ) : (
                  <Play size={12} style={{ color: colors.primaryLight }} />
                )}
              </div>
            </button>

            <button
              onClick={toggleMute}
              className="relative flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-300 hover:scale-110 overflow-hidden group/btn"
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
                  <VolumeX size={12} className="text-red-400" />
                ) : (
                  <Volume2 size={12} style={{ color: colors.primaryLight }} />
                )}
              </div>
            </button>

            {/* Volume Slider */}
            <div className="relative">
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                className="w-12 h-1 rounded-full appearance-none cursor-pointer transition-all duration-300 hover:scale-105"
                style={{
                  background: `linear-gradient(to right, ${colors.primary} 0%, ${colors.primary} ${volume * 100}%, rgba(255,255,255,0.15) ${volume * 100}%, rgba(255,255,255,0.15) 100%)`,
                }}
              />
            </div>
          </div>

          <div className="mt-2 flex items-center justify-center">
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
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: ${colors.primary};
          cursor: pointer;
          border: 1px solid rgba(255,255,255,0.3);
          box-shadow: 0 0 8px ${colors.primary}60, 0 2px 4px rgba(0,0,0,0.3);
          transition: all 0.2s ease;
        }

        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 0 12px ${colors.primary}80, 0 4px 8px rgba(0,0,0,0.4);
        }

        input[type="range"]::-moz-range-thumb {
          width: 10px;
          height: 10px;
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
          .fixed.bottom-6.right-6 {
            bottom: 1rem;
            right: 1rem;
          }
        }
      `}</style>
    </>
  );
};

export default BackgroundMusic;
