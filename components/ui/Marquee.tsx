import React from 'react';

interface MarqueeProps {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: React.ReactNode;
}

const Marquee: React.FC<MarqueeProps> = ({
  className = "",
  reverse = false,
  pauseOnHover = false,
  children,
}) => {
  return (
    <div className={`group flex overflow-hidden p-2 [--gap:2rem] [gap:var(--gap)] ${className}`}>
      <div
        className={`flex shrink-0 justify-around [gap:var(--gap)] min-w-full animate-marquee flex-row ${
          reverse ? "[animation-direction:reverse]" : ""
        } ${pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}`}
      >
        {children}
      </div>
      <div
        className={`flex shrink-0 justify-around [gap:var(--gap)] min-w-full animate-marquee flex-row ${
          reverse ? "[animation-direction:reverse]" : ""
        } ${pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}`}
      >
        {children}
      </div>
    </div>
  );
};

export default Marquee;