import React from 'react';
import { useTheme } from '../context/ThemeContext';

const GradientBlobs: React.FC = () => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div 
        className="absolute top-20 left-10 w-8 h-8 animate-float opacity-60"
        style={{ animationDelay: '0s', animationDuration: '6s' }}
      >
        🎃
      </div>
      
      <div 
        className="absolute top-32 right-20 w-6 h-6 animate-float opacity-50"
        style={{ animationDelay: '2s', animationDuration: '8s' }}
      >
        👻
      </div>
      
      <div 
        className="absolute top-60 left-1/4 w-5 h-5 animate-float opacity-40"
        style={{ animationDelay: '4s', animationDuration: '7s' }}
      >
        🦇
      </div>
      
      <div 
        className="absolute bottom-40 right-10 w-7 h-7 animate-float opacity-55"
        style={{ animationDelay: '1s', animationDuration: '9s' }}
      >
        🕷️
      </div>
      
      <div 
        className="absolute top-1/2 right-1/4 w-6 h-6 animate-float opacity-45"
        style={{ animationDelay: '3s', animationDuration: '5s' }}
      >
        🕸️
      </div>
      
      <div 
        className="absolute bottom-60 left-16 w-8 h-8 animate-float opacity-50"
        style={{ animationDelay: '5s', animationDuration: '10s' }}
      >
        🎃
      </div>
      
      <div 
        className="absolute top-80 right-1/3 w-5 h-5 animate-float opacity-35"
        style={{ animationDelay: '6s', animationDuration: '6s' }}
      >
        👻
      </div>

      <div 
        className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-32 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(ellipse, ${colors.primary}25, ${colors.primaryLight}15, transparent)`,
          zIndex: 5,
        }}
      ></div>

      <div 
        className="absolute -top-40 -left-40 w-80 sm:w-96 h-80 sm:h-96 rounded-full blur-3xl animate-blob"
        style={{
          background: `radial-gradient(circle, ${colors.primary}30, ${colors.primary}20, transparent)`,
        }}
      ></div>
      
      <div 
        className="absolute -top-20 -right-20 w-60 sm:w-72 h-60 sm:h-72 rounded-full blur-3xl animate-blob animation-delay-2000"
        style={{
          background: `radial-gradient(circle, ${colors.primaryLight}25, ${colors.primary}15, transparent)`,
        }}
      ></div>
      
      <div 
        className="absolute -bottom-40 -right-40 w-72 sm:w-80 h-72 sm:h-80 rounded-full blur-3xl animate-blob animation-delay-4000"
        style={{
          background: `radial-gradient(circle, ${colors.primaryDark}35, ${colors.primary}25, transparent)`,
        }}
      ></div>
      
      <div 
        className="absolute -bottom-20 -left-20 w-56 sm:w-64 h-56 sm:h-64 rounded-full blur-3xl animate-blob animation-delay-6000"
        style={{
          background: `radial-gradient(circle, ${colors.primary}20, ${colors.primaryLight}15, transparent)`,
        }}
      ></div>
      
      <div 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 sm:w-48 h-40 sm:h-48 rounded-full blur-2xl animate-float-slow"
        style={{
          background: `radial-gradient(circle, ${colors.primary}10, ${colors.primaryLight}10, transparent)`,
        }}
      ></div>

      <div 
        className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full blur-2xl animate-float animation-delay-2000"
        style={{
          background: `radial-gradient(circle, ${colors.primaryLight}15, transparent)`,
        }}
      ></div>

      <div 
        className="absolute bottom-1/4 right-1/4 w-24 h-24 rounded-full blur-xl animate-float-slow animation-delay-4000"
        style={{
          background: `radial-gradient(circle, ${colors.primaryDark}20, transparent)`,
        }}
      ></div>
      <div 
        className="absolute top-1/3 right-1/3 w-16 h-16 rounded-full blur-lg animate-pulse"
        style={{
          background: `radial-gradient(circle, ${colors.primary}25, transparent)`,
          animationDuration: '3s',
        }}
      ></div>

      <div 
        className="absolute bottom-1/3 left-1/3 w-20 h-20 rounded-full blur-lg animate-pulse animation-delay-2000"
        style={{
          background: `radial-gradient(circle, ${colors.primaryLight}20, transparent)`,
          animationDuration: '4s',
        }}
      ></div>

      <div 
        className="absolute top-1/2 -left-10 w-28 h-40 rounded-full blur-2xl animate-drift"
        style={{
          background: `linear-gradient(45deg, ${colors.primary}15, ${colors.primaryLight}10, transparent)`,
        }}
      ></div>

      <div 
        className="absolute top-1/2 -right-10 w-28 h-40 rounded-full blur-2xl animate-drift animation-delay-4000"
        style={{
          background: `linear-gradient(-45deg, ${colors.primary}15, ${colors.primaryLight}10, transparent)`,
        }}
      ></div>

      <div 
        className="absolute top-3/4 left-1/6 w-36 h-36 rounded-full blur-3xl animate-float animation-delay-6000"
        style={{
          background: `radial-gradient(circle, ${colors.primary}12, transparent)`,
        }}
      ></div>

      <div 
        className="absolute top-1/6 right-1/6 w-44 h-44 rounded-full blur-3xl animate-blob animation-delay-8000"
        style={{
          background: `radial-gradient(circle, ${colors.primaryLight}10, transparent)`,
        }}
      ></div>

      <div 
        className="absolute top-10 left-10 w-20 h-20 rounded-full blur-xl animate-pulse"
        style={{
          background: `radial-gradient(circle, ${colors.primary}18, transparent)`,
          animationDuration: '5s',
        }}
      ></div>

      <div 
        className="absolute bottom-10 right-10 w-24 h-24 rounded-full blur-xl animate-pulse animation-delay-3000"
        style={{
          background: `radial-gradient(circle, ${colors.primaryLight}15, transparent)`,
          animationDuration: '6s',
        }}
      ></div>
    </div>
  );
};

export default GradientBlobs;
