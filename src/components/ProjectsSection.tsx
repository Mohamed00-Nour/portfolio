import React from 'react';
import mrJohnImg from '../assets/john/dashboard.png';
import majdyImg from '../assets/majdy/image1.png';
import { useTranslation } from 'react-i18next';

const ProjectsSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-12 relative" id="projects">
      <div className="absolute left-0 top-0 w-full h-px bg-white/5"></div>
      <h2 className="font-headline-lg text-headline-lg mb-12 text-on-surface">{t('projects.title')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Project 2 - Golden House */}
        <div className="bg-surface-container/50 border border-white/5 rounded-[1.5rem] hover:bg-surface-container hover:border-white/10 transition-all duration-500 flex flex-col h-full group">
          <div className="p-4 w-full h-[280px]">
            <img
              className="w-full h-full object-cover rounded-xl opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              alt="A clean, enterprise-grade ERP dashboard interface."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx31qQkKxXxhOAFF6pvlaT0NvdqtZVil6UITL78o7F3zGRADN2KCWoQ3BR3OAuYPnN5-XubyB3vSDkA0CrW-6JZggvSL1Iy3FP8Ct2c5LuOMHaeJRmBKPsZP-NWLefg4kEtDNWYKZCAztGGxQ58cvnoHsD6enE3GKJnzF7nHuyyuvQtuDiABCfoZ1HJ_f1Ms0-cBsBqZEJSs490psnEECSAh6WX5mcXabu1ygV4y-dCeyzCE96b8EoSA"
            />
          </div>
          
          <div className="px-6 pb-8 flex flex-col flex-grow">
            <h3 className="text-2xl font-bold font-headline-lg text-primary mb-3">{t('projects.items.p2.title')}</h3>
            
            <p className="font-body-md text-on-surface-variant mb-6 flex-grow">
              {t('projects.items.p2.desc')}
            </p>
            
            <a href="#case-studies" className="font-label-md text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto cursor-pointer">
              {t('projects.viewProject')} <span className="material-symbols-outlined text-[18px] rtl:rotate-180">chevron_right</span>
            </a>
          </div>
        </div>

        {/* Project 3 - Mr. John */}
        <div className="bg-surface-container/50 border border-white/5 rounded-[1.5rem] hover:bg-surface-container hover:border-white/10 transition-all duration-500 flex flex-col h-full group">
          <div className="p-4 w-full h-[280px]">
            <img
              className="w-full h-full object-cover rounded-xl opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              alt="A rugged, industrial-style B2B mobile application interface showing manufacturing metrics and logistics tracking."
              src={mrJohnImg}
            />
          </div>
          
          <div className="px-6 pb-8 flex flex-col flex-grow">
            <h3 className="text-2xl font-bold font-headline-lg text-primary mb-3">{t('projects.items.p3.title')}</h3>
            
            <p className="font-body-md text-on-surface-variant mb-6 flex-grow">
              {t('projects.items.p3.desc')}
            </p>
            
            <a href="#cs-john" className="font-label-md text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto cursor-pointer">
              {t('projects.viewProject')} <span className="material-symbols-outlined text-[18px] rtl:rotate-180">chevron_right</span>
            </a>
          </div>
        </div>

        {/* Project 1 - Abu Majdi */}
        <div className="bg-surface-container/50 border border-white/5 rounded-[1.5rem] hover:bg-surface-container hover:border-white/10 transition-all duration-500 flex flex-col h-full group">
          <div className="p-4 w-full h-[280px]">
            <img
              className="w-full h-full object-cover rounded-xl opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              alt="Abu Majdi Hardware & Tools ERP dashboard interface."
              src={majdyImg}
            />
          </div>
          
          <div className="px-6 pb-8 flex flex-col flex-grow">
            <h3 className="text-2xl font-bold font-headline-lg text-primary mb-3">{t('projects.items.p1.title')}</h3>
            
            <p className="font-body-md text-on-surface-variant mb-6 flex-grow">
              {t('projects.items.p1.desc')}
            </p>
            
            <a href="#cs-majdy" className="font-label-md text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto cursor-pointer">
              {t('projects.viewProject')} <span className="material-symbols-outlined text-[18px] rtl:rotate-180">chevron_right</span>
            </a>
          </div>
        </div>

        {/* Project 4 - Mutayyam Store */}
        <div className="bg-surface-container/50 border border-white/5 rounded-[1.5rem] hover:bg-surface-container hover:border-white/10 transition-all duration-500 flex flex-col h-full group">
          <div className="p-4 w-full h-[280px]">
            <img
              className="w-full h-full object-cover rounded-xl opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              alt="A sleek, high-end streetwear e-commerce application interface."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk0IsyvOEBucRxwgMD-zZThJ2lkxVF2zICecXiuchFmyWSlszHwb8__eXA7FOaZK1iLO_YUwnu3fVRGB7I-iht__bhpkQQpC7-Zg5G3oGms66Vh21_fJul-ZKxuW-nT0sInK0bjbzYbbWUL32QCq6Gfl7uYys8eJSlidoAvoUDggQpUdxSYcLtWp5xNYAZ0oTnCwJShRbr2L_PWyTip38Dv_pQY9WTWyY4s3FQjdHSF9RzRY-xamuM2A"
            />
          </div>
          
          <div className="px-6 pb-8 flex flex-col flex-grow">
            <h3 className="text-2xl font-bold font-headline-lg text-primary mb-3">{t('projects.items.p4.title')}</h3>
            
            <p className="font-body-md text-on-surface-variant mb-6 flex-grow">
              {t('projects.items.p4.desc')}
            </p>
            
            <div className="font-label-md text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto cursor-pointer">
              {t('projects.viewProject')} <span className="material-symbols-outlined text-[18px] rtl:rotate-180">chevron_right</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
