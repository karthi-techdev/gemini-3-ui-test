
import React, { useRef, useEffect, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  blur?: boolean;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({ 
  children, 
  className = "", 
  delay = 0,
  blur = true 
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  const transitionStyle = {
    transitionDuration: '1000ms',
    transitionDelay: `${delay}ms`,
    transitionTimingFunction: 'cubic-bezier(0.25, 0.4, 0.25, 1)',
  };

  return (
    <div
      ref={ref}
      style={transitionStyle}
      className={`transform transition-all will-change-transform ${
        isVisible 
          ? 'opacity-100 translate-y-0 blur-0' 
          : `opacity-0 translate-y-8 ${blur ? 'blur-sm' : ''}`
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
