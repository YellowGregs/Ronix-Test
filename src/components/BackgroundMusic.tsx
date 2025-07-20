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

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.log('Autoplay was prevented by browser');
        setIsPlaying(false);
      }
    };

    const timer = setTimeout(playAudio, 1000);

    return () => {
      clearTimeout(timer);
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
          className="bg-black/80 backdrop-blur-md border rounded-xl p-3 transition-all duration-300 hover:scale-105"
          style={{
            borderColor: `${colors.primary}40`,
            boxShadow: `0 10px 25px ${colors.primary}20`,
          }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200 hover:scale-110"
              style={{
                backgroundColor: `${colors.primary}20`,
                color: colors.primaryLight,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = `${colors.primary}30`;
                e.currentTarget.style.color = colors.primary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = `${colors.primary}20`;
                e.currentTarget.style.color = colors.primaryLight;
              }}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>

            <button
              onClick={toggleMute}
              className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200 hover:scale-110"
              style={{
                backgroundColor: `${colors.primary}20`,
                color: isMuted ? '#EF4444' : colors.primaryLight,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = `${colors.primary}30`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = `${colors.primary}20`;
              }}
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>

            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                className="w-16 h-1 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, ${colors.primary} 0%, ${colors.primary} ${volume * 100}%, rgba(255,255,255,0.2) ${volume * 100}%, rgba(255,255,255,0.2) 100%)`,
                }}
              />
            </div>
          </div>

          <div className="mt-2 text-center">
            <p className="text-xs text-gray-400 font-medium">Background Music</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: ${colors.primary};
          cursor: pointer;
          border: 2px solid #fff;
          box-shadow: 0 0 8px ${colors.primary}60;
        }

        input[type="range"]::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: ${colors.primary};
          cursor: pointer;
          border: 2px solid #fff;
          box-shadow: 0 0 8px ${colors.primary}60;
        }

        input[type="range"]::-webkit-slider-track {
          height: 4px;
          border-radius: 2px;
        }

        input[type="range"]::-moz-range-track {
          height: 4px;
          border-radius: 2px;
          background: rgba(255,255,255,0.2);
        }
      `}</style>
    </>
  );
};

export default BackgroundMusic;
