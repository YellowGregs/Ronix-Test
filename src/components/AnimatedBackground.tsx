import React, { useMemo } from 'react';

const randomss = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const ConsistentPositions = (count: number, seed: number = 12345) => {
  return Array.from({ length: count }, (_, i) => ({
    left: randomss(seed + i * 2) * 100,
    top: randomss(seed + i * 2 + 1) * 100,
    delay: randomss(seed + i * 3) * 8,
    duration: 3 + randomss(seed + i * 4) * 4,
    opacity: 0.3 + randomss(seed + i * 5) * 0.7,
    size: randomss(seed + i * 6),
    brightness: 0.5 + randomss(seed + i * 7) * 0.5,
    twinkleSpeed: 2 + randomss(seed + i * 8) * 3
  }));
};

const AnimatedBackground: React.FC = () => {
  const smallStars = useMemo(() => ConsistentPositions(120, 12345), []);
  const mediumStars = useMemo(() => ConsistentPositions(40, 54321), []);
  const largeStars = useMemo(() => ConsistentPositions(20, 98765), []);
  const distantStars = useMemo(() => ConsistentPositions(200, 11111), []);
  const particles = useMemo(() => 
    Array.from({ length: 12 }, (_, i) => ({
      left: randomss(i * 123) * 100,
      top: randomss(i * 456) * 100,
      delay: randomss(i * 789) * 10,
      duration: 8 + randomss(i * 321) * 6
    }))
  , []);

  return (
    <div className="fixed inset-0 -z-30 overflow-hidden">
      <div className="absolute inset-0">
        {distantStars.map((star, i) => (
          <div
            key={`distant-${i}`}
            className="absolute bg-blue-50 rounded-full animate-twinkle"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: '0.5px',
              height: '0.5px',
              opacity: star.opacity * 0.3,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.twinkleSpeed + 2}s`,
              animationIterationCount: 'infinite',
              filter: `brightness(${star.brightness * 0.6})`
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0">
        {smallStars.map((star, i) => (
          <div
            key={`small-${i}`}
            className="absolute rounded-full animate-twinkle"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size > 0.7 ? '2px' : '1px',
              height: star.size > 0.7 ? '2px' : '1px',
              opacity: star.opacity * 0.7,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.twinkleSpeed}s`,
              animationIterationCount: 'infinite',
              background: star.brightness > 0.8 
                ? 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(191,219,254,0.8) 50%, transparent 100%)'
                : star.brightness > 0.6
                ? 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(219,234,254,0.6) 50%, transparent 100%)'
                : 'rgba(255,255,255,0.8)',
              boxShadow: star.brightness > 0.8 
                ? '0 0 4px rgba(255,255,255,0.6), 0 0 8px rgba(191,219,254,0.3)'
                : star.brightness > 0.6
                ? '0 0 2px rgba(255,255,255,0.4)'
                : 'none'
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0">
        {mediumStars.map((star, i) => (
          <div
            key={`medium-${i}`}
            className="absolute rounded-full animate-twinkle"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: '3px',
              height: '3px',
              opacity: star.opacity * 0.9,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.twinkleSpeed + 1}s`,
              animationIterationCount: 'infinite',
              background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(191,219,254,0.9) 40%, rgba(147,197,253,0.4) 70%, transparent 100%)',
              boxShadow: '0 0 6px rgba(255,255,255,0.7), 0 0 12px rgba(191,219,254,0.4), 0 0 18px rgba(147,197,253,0.2)',
              filter: `brightness(${star.brightness})`
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0">
        {largeStars.map((star, i) => (
          <div
            key={`large-${i}`}
            className="absolute rounded-full animate-twinkle"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: '4px',
              height: '4px',
              opacity: star.opacity,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.twinkleSpeed + 2}s`,
              animationIterationCount: 'infinite',
              background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(191,219,254,1) 30%, rgba(147,197,253,0.8) 50%, rgba(59,130,246,0.4) 70%, transparent 100%)',
              boxShadow: '0 0 8px rgba(255,255,255,0.9), 0 0 16px rgba(191,219,254,0.6), 0 0 24px rgba(147,197,253,0.3), 0 0 32px rgba(59,130,246,0.2)',
              filter: `brightness(${star.brightness * 1.2})`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 opacity-[0.008]">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      <div className="absolute inset-0">
        {particles.map((p, i) => (
          <div
            key={`particle-${i}`}
            className="absolute rounded-full animate-float"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: '1px',
              height: '1px',
              background: 'radial-gradient(circle, rgba(147,197,253,0.6) 0%, transparent 70%)',
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              boxShadow: '0 0 2px rgba(147,197,253,0.3)'
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-blue-400/10 via-cyan-300/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-gradient-radial from-purple-400/8 via-blue-300/4 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-2/3 right-1/4 w-64 h-64 bg-gradient-radial from-cyan-300/6 via-blue-200/3 to-transparent rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default AnimatedBackground;
