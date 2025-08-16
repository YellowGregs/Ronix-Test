import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: React.ReactNode;
}

const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayLocation, setDisplayLocation] = useState(location);

  useEffect(() => {
    if (location !== displayLocation) {
      setIsTransitioning(true);
      
      const timer = setTimeout(() => {
        setDisplayLocation(location);
        setIsTransitioning(false);
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [location, displayLocation]);

  return (
    <div className="relative">
      <div
        className={`transition-all duration-700 ease-out ${
          isTransitioning 
            ? 'opacity-0 transform translate-y-8 scale-[0.96]' 
            : 'opacity-100 transform translate-y-0 scale-100'
        }`}
      >
        {children}
      </div>
    </div>
  );
};

export default PageTransition;