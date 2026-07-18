import React, { useState, useEffect } from 'react';
import logoUrl from '../assets/logo.png';
import { useTranslation } from 'react-i18next';

const navItems = [
  { id: 'about', label: 'nav.about' },
  { id: 'tech', label: 'nav.tech' },
  { id: 'projects', label: 'nav.projects' },
  { id: 'case-studies', label: 'nav.caseStudies' },
  { id: 'contact', label: 'nav.contact' },
];

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.id);
      let currentSection = sections[0];
      
      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            currentSection = section;
          }
        }
      });
      
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar');
  };

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-surface/80 dark:bg-surface/80 border-b border-white/5 h-24">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter flex justify-between items-center h-full">
        <div className="flex items-center gap-4">
          <img
            alt="Mohamed Noor Logo"
            className="h-16 md:h-20 w-auto object-contain"
            src={logoUrl}
          />
        </div>
        <ul className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`font-body-md text-body-md uppercase tracking-wider transition-all duration-300 pb-1 ${
                  activeSection === item.id
                    ? 'text-primary font-bold border-b border-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {t(item.label)}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="font-label-md text-sm font-bold uppercase tracking-wider px-4 py-2 text-on-surface-variant hover:text-primary transition-all duration-300"
          >
            {t('nav.toggleLang')}
          </button>
          <a
            className="font-label-md text-sm font-bold uppercase tracking-wider px-8 py-3 border border-primary text-primary hover:bg-primary/10 rounded-full"
            href="#"
          >
            {t('nav.resume')}
          </a>
        </div>
        <button className="md:hidden text-primary">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
