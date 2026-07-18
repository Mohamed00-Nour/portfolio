import React from 'react';
import heroUrl from '../assets/hero.png';

const HeroSection: React.FC = () => {
  return (
    <section
      className="max-w-container-max mx-auto px-margin-mobile md:px-gutter min-h-[80vh] flex flex-col md:flex-row items-center gap-16 py-section-gap"
      id="about"
    >
      <div className="flex-1 space-y-8">
        <h1 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-surface">
          Mohamed Noor:<br />
          Engineering <span className="text-primary">Robust Systems</span> &amp; Crafting <span className="text-primary">Premium Brands</span>.
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
          Specialized in backend infrastructure, cloud orchestration, cross-platform mobile applications, and high-fidelity graphic design. Bridging the gap between complex DevOps and compelling user experiences.
        </p>
        <div className="flex flex-wrap gap-4 pt-4">
          <a
            className="font-label-md text-label-md px-8 py-4 bg-primary text-background uppercase tracking-wider rounded hover:bg-primary/90 transition-colors duration-300"
            href="#projects"
          >
            View Projects
          </a>
          <a
            className="font-label-md text-label-md px-8 py-4 border border-outline text-on-surface uppercase tracking-wider rounded hover:bg-surface-variant transition-colors"
            href="#contact"
          >
            Get in Touch
          </a>
        </div>
      </div>
      <div className="flex-1 relative w-full aspect-square md:max-w-md">
        <div className="absolute inset-0 border border-white/5 rounded-full border-dashed animate-[spin_60s_linear_infinite]"></div>
        <div className="absolute inset-4 border border-primary/20 rounded-full border-dashed animate-[spin_40s_linear_infinite_reverse]"></div>
        <div className="absolute inset-8 rounded-full overflow-hidden bg-surface-container p-2">
          <img
            className="w-full h-full object-cover rounded-full transition-all duration-700"
            alt="A professional portrait of a tech expert"
            src={heroUrl}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
