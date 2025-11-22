import React, { useRef, useState, MouseEvent } from 'react';

interface BlurCardProps {
  children: React.ReactNode;
  className?: string;
  highlight?: boolean;
  spotlight?: boolean;
}

const BlurCard: React.FC<BlurCardProps> = ({ 
  children, 
  className = '', 
  highlight = false,
  spotlight = true 
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || !spotlight) return;

    const div = divRef.current;
    const rect = div.getBoundingClientRect();

    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => {
    setIsFocused(true);
    setOpacity(1);
  };

  const handleBlur = () => {
    setIsFocused(false);
    setOpacity(0);
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`
        relative overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300
        ${highlight 
          ? 'bg-white/[0.08] border-primary/50 shadow-[0_0_30px_rgba(124,58,237,0.1)]' 
          : 'bg-white/[0.03] border-white/10 hover:border-white/20'}
        ${className}
      `}
    >
      {/* Spotlight Effect */}
      {spotlight && (
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
          style={{
            opacity,
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.08), transparent 40%)`,
          }}
        />
      )}
      
      {highlight && (
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-20 pointer-events-none" />
      )}
      
      {/* Content Wrapper to stay above spotlight */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};

export default BlurCard;