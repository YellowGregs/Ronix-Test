import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ShootingStars: React.FC = () => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(3)].map((_, i) => (
        <div
          key={`bat-${i}`}
          className="absolute text-lg animate-shooting-star opacity-40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 2 + 1}s`,
            animationDuration: `${8 + Math.random() * 4}s`,
            color: '#8B4513',
          }}
        >
          🦇
        </div>
      ))}
      
      {[...Array(2)].map((_, i) => (
        <div
          key={`ghost-${i}`}
          className="absolute text-base animate-shooting-star opacity-30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 3 + 2}s`,
            animationDuration: `${10 + Math.random() * 3}s`,
            color: '#F8F8FF',
          }}
        >
          👻
        </div>
      ))}

      {/* Regular */}
      {[...Array(3)].map((_, i) => (
        <div
          key={`regular-${i}`}
          className="absolute w-1 h-1 rounded-full animate-shooting-star opacity-60"
          style={{
            backgroundColor: colors.primaryLight,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 1.2}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
            boxShadow: `0 0 6px ${colors.primaryLight}`,
          }}
        >
          <div 
            className="absolute inset-0 rounded-full blur-sm"
            style={{ backgroundColor: colors.primaryLight }}
          ></div>
        </div>
      ))}

      {/* Blinking bright  */}
      {[...Array(4)].map((_, i) => (
        <div
          key={`bright-${i}`}
          className="absolute w-1.5 h-1.5 rounded-full animate-shooting-star opacity-80"
          style={{
            backgroundColor: '#FFFFFF',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.8 + 0.5}s`,
            animationDuration: `${2.5 + Math.random() * 1.5}s`,
            boxShadow: `0 0 12px ${colors.primary}, 0 0 24px ${colors.primaryLight}, 0 0 36px #FFFFFF`,
            filter: 'brightness(1.5)',
          }}
        >
          <div 
            className="absolute inset-0 rounded-full blur-sm animate-pulse"
            style={{ 
              backgroundColor: '#FFFFFF',
              animationDuration: '0.8s',
            }}
          ></div>
          <div 
            className="absolute -inset-2 rounded-full blur-md animate-pulse"
            style={{ 
              backgroundColor: colors.primaryLight,
              opacity: 0.6,
              animationDuration: '1.2s',
              animationDelay: '0.3s',
            }}
          ></div>
        </div>
      ))}

      {/* Faint trailing*/}
      {[...Array(2)].map((_, i) => (
        <div
          key={`faint-${i}`}
          className="absolute w-0.5 h-0.5 rounded-full animate-shooting-star opacity-40"
          style={{
            backgroundColor: colors.primary,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 2 + 1}s`,
            animationDuration: `${4 + Math.random() * 2}s`,
            boxShadow: `0 0 4px ${colors.primary}`,
          }}
        >
          <div 
            className="absolute inset-0 rounded-full blur-xs"
            style={{ backgroundColor: colors.primary }}
          ></div>
        </div>
      ))}
    </div>
  );
};

export default ShootingStars;
