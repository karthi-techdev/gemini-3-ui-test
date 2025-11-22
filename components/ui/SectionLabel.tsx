import React from 'react';

interface SectionLabelProps {
  text: string;
}

const SectionLabel: React.FC<SectionLabelProps> = ({ text }) => {
  return (
    <div className="flex justify-center mb-6">
      <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300 uppercase tracking-wider backdrop-blur-sm">
        {text}
      </span>
    </div>
  );
};

export default SectionLabel;