import React from 'react';

interface SpotlightProps {
  mousePosition: { x: number; y: number };
}

const Spotlight: React.FC<SpotlightProps> = ({ mousePosition }) => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 transition-all duration-300 ease-out"
      style={{
        background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.04), transparent 40%)`,
      }}
    />
  );
};

export default Spotlight;