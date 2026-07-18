import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import emailjs from '@emailjs/browser';

const ContactSection: React.FC = () => {
  const { t } = useTranslation();
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setStatus('loading');

    // TODO: Replace these with your actual EmailJS IDs
    const serviceId = 'YOUR_SERVICE_ID';
    const templateId = 'YOUR_TEMPLATE_ID';
    const publicKey = 'YOUR_PUBLIC_KEY';

    emailjs
      .sendForm(serviceId, templateId, form.current, {
        publicKey: publicKey,
      })
      .then(
        () => {
          setStatus('success');
          form.current?.reset();
          // Reset status after a few seconds
          setTimeout(() => setStatus('idle'), 5000);
        },
        (error) => {
          console.error('FAILED...', error.text);
          setStatus('error');
          setTimeout(() => setStatus('idle'), 5000);
        }
      );
  };

  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-section-gap relative" id="contact">
      <div className="absolute left-0 top-0 w-full h-px bg-white/5"></div>
      <div className="flex flex-col md:flex-row gap-16">
        <div className="flex-1 space-y-8">
          <h2 className="font-headline-lg md:font-headline-xl text-headline-lg md:text-headline-xl text-on-surface">
            {t('contact.title1')} <span className="text-primary">{t('contact.title2')}</span>
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
            {t('contact.description')}
          </p>
          
          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-4 text-on-surface">
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center border border-white/5 text-primary">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <div>
                <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-1">{t('contact.emailLabel')}</p>
                <a href="mailto:mk3758131@gmail.com" className="font-body-md text-body-md hover:text-primary transition-colors">mk3758131@gmail.com</a>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-on-surface">
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center border border-white/5 text-primary">
                <span className="material-symbols-outlined">call</span>
              </div>
              <div>
                <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-1">{t('contact.phoneLabel')}</p>
                <a href="tel:+201070990337" className="font-body-md text-body-md hover:text-primary transition-colors" dir="ltr">+20 107 099 0337</a>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-on-surface">
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center border border-white/5 text-primary">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-1">{t('contact.locationLabel')}</p>
                <p className="font-body-md text-body-md">{t('contact.locationValue')}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1">
          <form ref={form} onSubmit={sendEmail} className="bg-surface-container/50 backdrop-blur-sm border border-white/5 rounded-2xl p-8 space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">{t('contact.form.name')}</label>
              <input 
                type="text" 
                id="name" 
                name="user_name"
                required
                className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-on-surface font-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">{t('contact.form.email')}</label>
              <input 
                type="email" 
                id="email" 
                name="user_email"
                required
                className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-on-surface font-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">{t('contact.form.message')}</label>
              <textarea 
                id="message" 
                name="message"
                required
                rows={4}
                className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-on-surface font-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
              ></textarea>
            </div>
            
            <div>
              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full font-label-md text-label-md bg-primary text-background uppercase tracking-wider py-4 rounded-lg hover:bg-primary/90 transition-colors duration-300 disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {status === 'loading' ? t('contact.form.sending') : status === 'success' ? t('contact.form.sent') : t('contact.form.submit')}
              </button>
              {status === 'error' && (
                <p className="text-error text-center mt-4 font-body-sm text-sm">{t('contact.form.error')}</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
