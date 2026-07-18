import React from 'react';
import IPhoneFrame from './IPhoneFrame';
import { useTranslation } from 'react-i18next';
import goldenImage1 from '../assets/golden/image1.png';
import goldenImage2 from '../assets/golden/image2.png';
import goldenImage3 from '../assets/golden/image3.png';
import goldenImage4 from '../assets/golden/image4.png';
import majdyImage1 from '../assets/majdy/image1.png';
import majdyImage2 from '../assets/majdy/image2.png';
import majdyImage3 from '../assets/majdy/image3.png';
import majdyImage4 from '../assets/majdy/image4.png';

const CaseStudiesSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      {/* Case Study: Golden House Section */}
      <section className="py-12 relative bg-surface-container-low border-y border-white/5" id="case-studies">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
          <span className="font-label-md text-label-md uppercase tracking-widest text-primary block mb-4">
            {t('caseStudies.golden.label')}
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-surface mb-8">
            {t('caseStudies.golden.title')}
            <span className="block font-headline-lg text-headline-lg text-on-surface-variant font-normal mt-4">
              {t('caseStudies.golden.subtitle')}
            </span>
          </h2>
          <div className="font-body-md text-body-md text-on-surface-variant max-w-4xl mb-16 space-y-4">
            <p>
              {t('caseStudies.golden.p1')}
            </p>
            <p>
              {t('caseStudies.golden.p2')}
            </p>
          </div>

          {/* Core Functional Modules */}
          <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">
            {t('caseStudies.coreModules')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="bg-surface-container p-6 rounded border-t-2 border-primary border-x border-b border-white/5">
              <span className="material-symbols-outlined text-primary mb-4 text-3xl">inventory_2</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-4">{t('caseStudies.golden.m1Title')}</h4>
              <ul className="list-disc list-inside font-body-sm text-body-sm text-on-surface-variant space-y-2">
                <li>{t('caseStudies.golden.m1b1')}</li>
                <li>{t('caseStudies.golden.m1b2Part1')} <strong>{t('caseStudies.golden.m1b2Strong')}</strong>{t('caseStudies.golden.m1b2Part2')}</li>
              </ul>
            </div>
            
            <div className="bg-surface-container p-6 rounded border-t-2 border-secondary border-x border-b border-white/5">
              <span className="material-symbols-outlined text-secondary mb-4 text-3xl">factory</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-4">{t('caseStudies.golden.m2Title')}</h4>
              <ul className="list-disc list-inside font-body-sm text-body-sm text-on-surface-variant space-y-2">
                <li><strong>{t('caseStudies.golden.m2b1Strong')}</strong> {t('caseStudies.golden.m2b1')}</li>
                <li><strong>{t('caseStudies.golden.m2b2Strong')}</strong> {t('caseStudies.golden.m2b2')}</li>
              </ul>
            </div>

            <div className="bg-surface-container p-6 rounded border-t-2 border-tertiary border-x border-b border-white/5">
              <span className="material-symbols-outlined text-tertiary mb-4 text-3xl">account_balance</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-4">{t('caseStudies.golden.m3Title')}</h4>
              <ul className="list-disc list-inside font-body-sm text-body-sm text-on-surface-variant space-y-2">
                <li>{t('caseStudies.golden.m3b1')}</li>
                <li><strong>{t('caseStudies.golden.m3b2Strong')}</strong> {t('caseStudies.golden.m3b2')}</li>
              </ul>
            </div>

            <div className="bg-surface-container p-6 rounded border-t-2 border-outline border-x border-b border-white/5">
              <span className="material-symbols-outlined text-outline mb-4 text-3xl">admin_panel_settings</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-4">{t('caseStudies.golden.m4Title')}</h4>
              <ul className="list-disc list-inside font-body-sm text-body-sm text-on-surface-variant space-y-2">
                <li>{t('caseStudies.golden.m4b1')}</li>
                <li>{t('caseStudies.golden.m4b2')}</li>
              </ul>
            </div>
          </div>

          <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">
            {t('caseStudies.techArch')}
          </h3>
          <div className="grid grid-cols-1 gap-6 mb-16">
            <div className="bg-primary/5 p-8 rounded-lg border border-primary/20">
              <div className="flex flex-wrap gap-4 mb-8">
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Flutter (Dart)</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Firebase (Auth, Firestore, FCM)</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">BLoC Pattern</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ul className="list-disc rtl:pr-4 ltr:pl-4 list-outside ml-4 rtl:ml-0 rtl:mr-4 font-body-sm text-body-sm text-on-surface-variant space-y-3">
                  <li><strong>Responsive UI Adaptation:</strong> {t('caseStudies.golden.t1')}</li>
                  <li><strong>Real-time Sync:</strong> {t('caseStudies.golden.t2')}</li>
                  <li><strong>Data Processing:</strong> {t('caseStudies.golden.t3')}</li>
                </ul>
                <ul className="list-disc rtl:pr-4 ltr:pl-4 list-outside ml-4 rtl:ml-0 rtl:mr-4 font-body-sm text-body-sm text-on-surface-variant space-y-3">
                  <li><strong>Role-Based Access Control (RBAC):</strong> {t('caseStudies.golden.t4')}</li>
                  <li><strong>Push Notifications:</strong> {t('caseStudies.golden.t5')}</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mb-16">
            <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">{t('caseStudies.preview')}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <IPhoneFrame alt="Golden House Dashboard" src={goldenImage1} />
              <IPhoneFrame alt="Raw Materials Tracking" src={goldenImage2} />
              <IPhoneFrame alt="Comprehensive Reports" src={goldenImage3} />
              <IPhoneFrame alt="Production Monitoring" src={goldenImage4} />
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Section - Mr. John */}
      <section className="py-12 relative border-y border-white/5" id="cs-john">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
          <span className="font-label-md text-label-md uppercase tracking-widest text-secondary block mb-4">{t('caseStudies.deepDive')}</span>
          <h2 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-surface mb-8">
            {t('caseStudies.john.title')}
            <span className="block font-headline-lg text-headline-lg text-on-surface-variant font-normal mt-4">
              {t('caseStudies.john.subtitle')}
            </span>
          </h2>

          <div className="font-body-md text-body-md text-on-surface-variant max-w-4xl mb-16 space-y-4">
            <p>
              <strong>{t('caseStudies.john.problemLabel')}</strong> {t('caseStudies.john.problem')}
            </p>
            <p>
              <strong>{t('caseStudies.john.solutionLabel')}</strong> {t('caseStudies.john.solution')}
            </p>
          </div>

          <div className="space-y-16">
            {/* Admin Dashboard */}
            <div>
              <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">
                {t('caseStudies.john.admin.title')}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-surface-container p-6 rounded border-t-2 border-primary border-x border-b border-white/5">
                  <span className="material-symbols-outlined text-primary mb-4 text-3xl">science</span>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.john.admin.m1Title')}</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                    {t('caseStudies.john.admin.m1Desc')}
                  </p>
                </div>
                <div className="bg-surface-container p-6 rounded border-t-2 border-secondary border-x border-b border-white/5">
                  <span className="material-symbols-outlined text-secondary mb-4 text-3xl">recycling</span>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.john.admin.m2Title')}</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                    {t('caseStudies.john.admin.m2Desc')}
                  </p>
                </div>
                <div className="bg-surface-container p-6 rounded border-t-2 border-tertiary border-x border-b border-white/5">
                  <span className="material-symbols-outlined text-tertiary mb-4 text-3xl">account_balance</span>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.john.admin.m3Title')}</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                    {t('caseStudies.john.admin.m3Desc')}
                  </p>
                </div>
                <div className="bg-surface-container p-6 rounded border border-white/5">
                  <span className="material-symbols-outlined text-on-surface mb-4 text-3xl">inventory_2</span>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.john.admin.m4Title')}</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                    {t('caseStudies.john.admin.m4Desc')}
                  </p>
                </div>
                <div className="bg-surface-container p-6 rounded border border-white/5">
                  <span className="material-symbols-outlined text-on-surface mb-4 text-3xl">storefront</span>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.john.admin.m5Title')}</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                    {t('caseStudies.john.admin.m5Desc')}
                  </p>
                </div>
                <div className="bg-surface-container p-6 rounded border border-white/5">
                  <span className="material-symbols-outlined text-on-surface mb-4 text-3xl">campaign</span>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.john.admin.m6Title')}</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                    {t('caseStudies.john.admin.m6Desc')}
                  </p>
                </div>
              </div>
            </div>

            {/* Client App */}
            <div>
              <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">
                {t('caseStudies.john.client.title')}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface-container p-6 rounded border border-white/5 flex gap-4 hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-primary text-3xl">shopping_cart</span>
                  <div>
                    <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.john.client.m1Title')}</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                      {t('caseStudies.john.client.m1Desc')}
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container p-6 rounded border border-white/5 flex gap-4 hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-secondary text-3xl">workspace_premium</span>
                  <div>
                    <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.john.client.m2Title')}</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                      {t('caseStudies.john.client.m2Desc')}
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container p-6 rounded border border-white/5 flex gap-4 hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-tertiary text-3xl">account_balance_wallet</span>
                  <div>
                    <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.john.client.m3Title')}</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                      {t('caseStudies.john.client.m3Desc')}
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container p-6 rounded border border-white/5 flex gap-4 hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-outline text-3xl">campaign</span>
                  <div>
                    <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.john.client.m4Title')}</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                      {t('caseStudies.john.client.m4Desc')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tech Architecture Callout */}
            <div className="bg-primary/5 p-8 rounded-lg border border-primary/20">
              <h3 className="font-label-md text-label-md text-primary uppercase tracking-widest mb-6">
                {t('caseStudies.techArch')}
              </h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Flutter (Cross-platform)</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Firebase Suite</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Clean Architecture</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Repository Pattern</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-3xl">
                {t('caseStudies.john.tech')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study: Abu Majdi Hardware & Tools */}
      <section className="py-12 relative bg-surface-container-low border-y border-white/5" id="cs-majdy">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
          <span className="font-label-md text-label-md uppercase tracking-widest text-primary block mb-4">
            {t('caseStudies.majdy.label')}
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-surface mb-8">
            {t('caseStudies.majdy.title')}
            <span className="block font-headline-lg text-headline-lg text-on-surface-variant font-normal mt-4">
              {t('caseStudies.majdy.subtitle')}
            </span>
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mb-16">
            {t('caseStudies.majdy.desc')}
          </p>
          <div className="mb-16">
            <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">{t('caseStudies.preview')}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <IPhoneFrame alt="Customer Report" src={majdyImage1} />
              <IPhoneFrame alt="Reports Setup" src={majdyImage2} />
              <IPhoneFrame alt="Reports Menu" src={majdyImage3} />
              <IPhoneFrame alt="Main Dashboard" src={majdyImage4} />
            </div>
          </div>
          {/* 3 Core Modules Grid */}
          <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">
            {t('caseStudies.coreModules')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="bg-surface-container p-6 rounded border-t-2 border-primary hover:bg-surface-container-high transition-colors border-x border-b border-white/5">
              <span className="material-symbols-outlined text-primary mb-4 text-3xl">inventory</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.majdy.m1Title')}</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                {t('caseStudies.majdy.m1Desc')}
              </p>
            </div>
            <div className="bg-surface-container p-6 rounded border-t-2 border-secondary hover:bg-surface-container-high transition-colors border-x border-b border-white/5">
              <span className="material-symbols-outlined text-secondary mb-4 text-3xl">point_of_sale</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.majdy.m2Title')}</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                {t('caseStudies.majdy.m2Desc')}
              </p>
            </div>
            <div className="bg-surface-container p-6 rounded border-t-2 border-tertiary hover:bg-surface-container-high transition-colors border-x border-b border-white/5">
              <span className="material-symbols-outlined text-tertiary mb-4 text-3xl">account_balance_wallet</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">{t('caseStudies.majdy.m3Title')}</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                {t('caseStudies.majdy.m3Desc')}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-8 mb-8">
            {/* Technical Architecture */}
            <div className="bg-primary/5 p-8 rounded-lg border border-primary/20 flex flex-col justify-center">
              <h3 className="font-label-md text-label-md text-primary uppercase tracking-widest mb-6">{t('caseStudies.techArchTitle')}</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Flutter</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Firebase</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Bluetooth Thermal Printing (ESC/POS)</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Offline-First Synchronization</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CaseStudiesSection;
