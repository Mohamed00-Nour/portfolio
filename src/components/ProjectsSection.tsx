import React from 'react';
import mrJohnImg from '../assets/john/dashboard.png';

const ProjectsSection: React.FC = () => {
  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-12 relative" id="projects">
      <div className="absolute left-0 top-0 w-full h-px bg-white/5"></div>
      <h2 className="font-headline-lg text-headline-lg mb-12 text-on-surface">Selected Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Project 1 */}
        <div className="bg-surface-container/50 border border-white/5 rounded-[1.5rem] hover:bg-surface-container hover:border-white/10 transition-all duration-500 flex flex-col h-full group">
          <div className="p-4 w-full h-[280px]">
            <img
              className="w-full h-full object-cover rounded-xl opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              alt="A vibrant, gamified web application dashboard interface showing rewards and progress bars."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEAWfbGXwU7FThGF3caCCwFc3gKZWKU6oNi-HTHOuyiHQm1_gwuHz9op1zfhLyw-_iCXCSkxlu6y1uhbpSu5HOWhu_46hPnCywtQLYayh7xx8NHTEraFd9qiVT-c4rTqxj8RDNf9FZPPH9VOyeWQA7s3tWFuKt3e_AGk_xcE7IMCdvYQDRIVewj0ucgwwiQORO8kYYjK5Atg75qcILPxyxXdPivREH7Di9_bSms3Uh3rGA8C9QvFUPEw"
            />
          </div>
          
          <div className="px-6 pb-8 flex flex-col flex-grow">
            <h3 className="text-2xl font-bold font-headline-lg text-primary mb-3">Quest-Hub</h3>
            
            <p className="font-body-md text-on-surface-variant mb-6 flex-grow">
              Gamified rewards platform. Built with Node.js for high-concurrency interactions.
            </p>
            
            <div className="font-label-md text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto cursor-pointer">
              View Project <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </div>
          </div>
        </div>

        {/* Project 2 */}
        <div className="bg-surface-container/50 border border-white/5 rounded-[1.5rem] hover:bg-surface-container hover:border-white/10 transition-all duration-500 flex flex-col h-full group">
          <div className="p-4 w-full h-[280px]">
            <img
              className="w-full h-full object-cover rounded-xl opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              alt="A clean, enterprise-grade ERP dashboard interface."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx31qQkKxXxhOAFF6pvlaT0NvdqtZVil6UITL78o7F3zGRADN2KCWoQ3BR3OAuYPnN5-XubyB3vSDkA0CrW-6JZggvSL1Iy3FP8Ct2c5LuOMHaeJRmBKPsZP-NWLefg4kEtDNWYKZCAztGGxQ58cvnoHsD6enE3GKJnzF7nHuyyuvQtuDiABCfoZ1HJ_f1Ms0-cBsBqZEJSs490psnEECSAh6WX5mcXabu1ygV4y-dCeyzCE96b8EoSA"
            />
          </div>
          
          <div className="px-6 pb-8 flex flex-col flex-grow">
            <h3 className="text-2xl font-bold font-headline-lg text-primary mb-3">Golden House FMS</h3>
            
            <p className="font-body-md text-on-surface-variant mb-6 flex-grow">
              Comprehensive ERP and management dashboard. Focused on clean data visualization.
            </p>
            
            <div className="font-label-md text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto cursor-pointer">
              View Project <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </div>
          </div>
        </div>

        {/* Project 3 */}
        <div className="bg-surface-container/50 border border-white/5 rounded-[1.5rem] hover:bg-surface-container hover:border-white/10 transition-all duration-500 flex flex-col h-full group">
          <div className="p-4 w-full h-[280px]">
            <img
              className="w-full h-full object-cover rounded-xl opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              alt="A rugged, industrial-style B2B mobile application interface showing manufacturing metrics and logistics tracking."
              src={mrJohnImg}
            />
          </div>
          
          <div className="px-6 pb-8 flex flex-col flex-grow">
            <h3 className="text-2xl font-bold font-headline-lg text-primary mb-3">Mr. John</h3>
            
            <p className="font-body-md text-on-surface-variant mb-6 flex-grow">
              Industrial ERP &amp; B2B Mobile App. Real-time metrics and complex state management.
            </p>
            
            <div className="font-label-md text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto cursor-pointer">
              View Project <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </div>
          </div>
        </div>

        {/* Project 4 */}
        <div className="bg-surface-container/50 border border-white/5 rounded-[1.5rem] hover:bg-surface-container hover:border-white/10 transition-all duration-500 flex flex-col h-full group">
          <div className="p-4 w-full h-[280px]">
            <img
              className="w-full h-full object-cover rounded-xl opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              alt="A sleek, high-end streetwear e-commerce application interface."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk0IsyvOEBucRxwgMD-zZThJ2lkxVF2zICecXiuchFmyWSlszHwb8__eXA7FOaZK1iLO_YUwnu3fVRGB7I-iht__bhpkQQpC7-Zg5G3oGms66Vh21_fJul-ZKxuW-nT0sInK0bjbzYbbWUL32QCq6Gfl7uYys8eJSlidoAvoUDggQpUdxSYcLtWp5xNYAZ0oTnCwJShRbr2L_PWyTip38Dv_pQY9WTWyY4s3FQjdHSF9RzRY-xamuM2A"
            />
          </div>
          
          <div className="px-6 pb-8 flex flex-col flex-grow">
            <h3 className="text-2xl font-bold font-headline-lg text-primary mb-3">Mutayyam Store</h3>
            
            <p className="font-body-md text-on-surface-variant mb-6 flex-grow">
              Premium streetwear e-commerce platform. Sleek UI merging fashion with modern tech.
            </p>
            
            <div className="font-label-md text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto cursor-pointer">
              View Project <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
