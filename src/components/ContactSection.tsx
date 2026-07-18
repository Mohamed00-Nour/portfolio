import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-section-gap relative" id="contact">
      <div className="absolute left-0 top-0 w-full h-px bg-white/5"></div>
      <div className="flex flex-col md:flex-row gap-16">
        <div className="flex-1 space-y-8">
          <h2 className="font-headline-lg md:font-headline-xl text-headline-lg md:text-headline-xl text-on-surface">
            Ready to <span className="text-primary">Collaborate?</span>
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
            Whether you need a robust backend infrastructure, a beautiful mobile app, or a complete digital product from scratch, I'm here to help bring your vision to life.
          </p>
          
          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-4 text-on-surface">
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center border border-white/5 text-primary">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <div>
                <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-1">Email</p>
                <a href="mailto:hello@example.com" className="font-body-md text-body-md hover:text-primary transition-colors">hello@example.com</a>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-on-surface">
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center border border-white/5 text-primary">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-1">Location</p>
                <p className="font-body-md text-body-md">Remote / Available Worldwide</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1">
          <form className="bg-surface-container/50 backdrop-blur-sm border border-white/5 rounded-2xl p-8 space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Name</label>
              <input 
                type="text" 
                id="name" 
                placeholder="John Doe"
                className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-on-surface font-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Email</label>
              <input 
                type="email" 
                id="email" 
                placeholder="john@example.com"
                className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-on-surface font-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Message</label>
              <textarea 
                id="message" 
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-on-surface font-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
              ></textarea>
            </div>
            
            <button 
              type="button"
              className="w-full font-label-md text-label-md bg-primary text-background uppercase tracking-wider py-4 rounded-lg hover:bg-primary/90 transition-colors duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
