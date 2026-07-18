import React from 'react';
import logoUrl from '../assets/logo.png';

const Navbar: React.FC = () => {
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
          <li>
            <a
              className="font-body-md text-body-md uppercase tracking-wider text-primary font-bold border-b border-primary pb-1 hover:text-primary transition-all duration-300"
              href="#about"
            >
              About
            </a>
          </li>
          <li>
            <a
              className="font-body-md text-body-md uppercase tracking-wider text-on-surface-variant hover:text-primary transition-all duration-300"
              href="#tech"
            >
              Tech
            </a>
          </li>
          <li>
            <a
              className="font-body-md text-body-md uppercase tracking-wider text-on-surface-variant hover:text-primary transition-all duration-300"
              href="#projects"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              className="font-body-md text-body-md uppercase tracking-wider text-on-surface-variant hover:text-primary transition-all duration-300"
              href="#case-studies"
            >
              Case Studies
            </a>
          </li>
          <li>
            <a
              className="font-body-md text-body-md uppercase tracking-wider text-on-surface-variant hover:text-primary transition-all duration-300"
              href="#contact"
            >
              Contact
            </a>
          </li>
        </ul>
        <a
          className="font-label-md text-sm font-bold uppercase tracking-wider px-8 py-3 border border-primary text-primary hover:bg-primary/10 rounded-full hidden md:inline-block"
          href="#"
        >
          Resume
        </a>
        <button className="md:hidden text-primary">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
