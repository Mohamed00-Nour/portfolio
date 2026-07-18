import React from 'react';

interface IPhoneFrameProps {
  src: string;
  alt: string;
}

const IPhoneFrame: React.FC<IPhoneFrameProps> = ({ src, alt }) => {
  return (
    <div className="relative mx-auto w-full aspect-[19.5/40] rounded-[3rem] border-[4px] border-[#d1d5db] bg-black p-2.5 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-primary/30">
      {/* Side buttons (metallic) */}
      <div className="absolute top-24 -left-[6px] w-[2px] h-6 bg-[#d1d5db] rounded-l-sm"></div>
      <div className="absolute top-36 -left-[6px] w-[2px] h-12 bg-[#d1d5db] rounded-l-sm"></div>
      <div className="absolute top-52 -left-[6px] w-[2px] h-12 bg-[#d1d5db] rounded-l-sm"></div>
      <div className="absolute top-40 -right-[6px] w-[2px] h-16 bg-[#d1d5db] rounded-r-sm"></div>

      {/* Screen Wrapper */}
      <div className="relative w-full h-full rounded-[2.2rem] overflow-hidden bg-surface">
        {/* Top Status Bar Area (Optional, just space for the island) */}
        
        {/* Home indicator */}
        <div className="absolute bottom-2 inset-x-0 mx-auto w-1/3 h-[4px] bg-white/50 rounded-full z-20"></div>
        
        {/* Image content */}
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </div>
    </div>
  );
};

export default IPhoneFrame;
