import React from 'react';
import { useTranslation } from 'react-i18next';

const technologies = [
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'Flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg' },
  { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg' },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'GCP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg' },
  { name: 'Nginx', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Dart', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg' },
];

const TechStackSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="py-12 relative overflow-hidden" id="tech">
      <div className="absolute left-0 top-0 w-full h-px bg-white/5"></div>
      
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <h2 className="font-headline-lg text-headline-lg mb-12 text-on-surface">{t('tech.title')}</h2>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden flex group">
        {/* Gradient fades for the edges */}
        <div className="absolute left-0 rtl:right-0 rtl:left-auto top-0 bottom-0 w-32 bg-gradient-to-r rtl:bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 rtl:left-0 rtl:right-auto top-0 bottom-0 w-32 bg-gradient-to-l rtl:bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>

        <div className="flex w-max animate-marquee rtl:animate-marquee-rtl whitespace-nowrap group-hover:[animation-play-state:paused]">
          {[...technologies, ...technologies].map((tech, index) => (
            <div key={index} className="flex items-center gap-4 px-8 py-4 mx-4 shrink-0 rounded-full border border-outline-variant bg-surface-container/50 backdrop-blur-sm hover:border-primary/50 transition-colors">
              <img src={tech.icon} alt={tech.name} className="w-10 h-10 shrink-0 object-contain hover:scale-110 transition-transform" />
              <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
