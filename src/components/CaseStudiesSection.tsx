import React from 'react';
import IPhoneFrame from './IPhoneFrame';
import goldenImage1 from '../assets/golden/image1.png';
import goldenImage2 from '../assets/golden/image2.png';
import goldenImage3 from '../assets/golden/image3.png';
import goldenImage4 from '../assets/golden/image4.png';
import majdyImage1 from '../assets/majdy/image1.png';
import majdyImage2 from '../assets/majdy/image2.png';
import majdyImage3 from '../assets/majdy/image3.png';
import majdyImage4 from '../assets/majdy/image4.png';

const CaseStudiesSection: React.FC = () => {
  return (
    <>
      {/* Case Study Section */}
      <section className="py-12 relative bg-surface-container-low border-y border-white/5" id="case-studies">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
          <span className="font-label-md text-label-md uppercase tracking-widest text-secondary block mb-4">Deep Dive</span>
          <h2 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-surface mb-8">
            Mr. John (Manufacturing ERP &amp; B2B Commerce)
            <span className="block font-headline-lg text-headline-lg text-on-surface-variant font-normal mt-4">
              Bridging raw industrial manufacturing with B2B wholesale commerce.
            </span>
          </h2>

          <div className="font-body-md text-body-md text-on-surface-variant max-w-4xl mb-16 space-y-4">
            <p>
              <strong>The Problem:</strong> Fragmented workflows, ambiguous cost calculations, and disorganized manual client relations lead to frequent errors, lost profits, and customer churn in the plastic bag manufacturing industry.
            </p>
            <p>
              <strong>The Solution:</strong> A unified, multi-platform ecosystem built with Flutter and Firebase that bridges raw industrial manufacturing with B2B wholesale commerce. It streamlines factory floor operations, automates costing metrics, and hosts a dedicated portal for retail shops to place orders and manage their balances.
            </p>
          </div>

          <div className="space-y-16">
            {/* Admin Dashboard */}
            <div>
              <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">
                Admin &amp; Factory Dashboard (ERP)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-surface-container p-6 rounded border-t-2 border-primary border-x border-b border-white/5">
                  <span className="material-symbols-outlined text-primary mb-4 text-3xl">science</span>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">Production &amp; Formulas</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                    Define formulas (Mixes), log production runs, track raw material input, and calculate technician/electricity costs.
                  </p>
                </div>
                <div className="bg-surface-container p-6 rounded border-t-2 border-secondary border-x border-b border-white/5">
                  <span className="material-symbols-outlined text-secondary mb-4 text-3xl">recycling</span>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">Recycling (Kharaza)</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                    Record damaged inventory and run recycling jobs to convert waste back into raw materials.
                  </p>
                </div>
                <div className="bg-surface-container p-6 rounded border-t-2 border-tertiary border-x border-b border-white/5">
                  <span className="material-symbols-outlined text-tertiary mb-4 text-3xl">account_balance</span>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">Financial &amp; Supplier ERP</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                    Track suppliers, account balances, and invoices. Automatically computes average cost of raw materials dynamically.
                  </p>
                </div>
                <div className="bg-surface-container p-6 rounded border border-white/5">
                  <span className="material-symbols-outlined text-on-surface mb-4 text-3xl">inventory_2</span>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">Inventory Control</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                    Granular tracking with automatic stock deductions upon order approval and low-stock alerts.
                  </p>
                </div>
                <div className="bg-surface-container p-6 rounded border border-white/5">
                  <span className="material-symbols-outlined text-on-surface mb-4 text-3xl">storefront</span>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">B2B Management</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                    Verify order fulfillment, approve/reject orders, and charge pre-paid shop wallets.
                  </p>
                </div>
                <div className="bg-surface-container p-6 rounded border border-white/5">
                  <span className="material-symbols-outlined text-on-surface mb-4 text-3xl">campaign</span>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">Marketing &amp; Reports</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                    Generate detailed exports (PDF/Image) and send instant push notifications via FCM.
                  </p>
                </div>
              </div>
            </div>

            {/* Client App */}
            <div>
              <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">
                Client / Shop App (B2B User Side)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface-container p-6 rounded border border-white/5 flex gap-4 hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-primary text-3xl">shopping_cart</span>
                  <div>
                    <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">B2B Self-Service Ordering</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                      A simplified shop interface where wholesale buyers browse products, check real-time stock levels, and place custom orders instantly.
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container p-6 rounded border border-white/5 flex gap-4 hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-secondary text-3xl">workspace_premium</span>
                  <div>
                    <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">Loyalty Tiers</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                      Gamified progression (Bronze, Silver, Gold, Platinum) tracking purchases to automatically award tier-based discounts (up to 15%) and free delivery.
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container p-6 rounded border border-white/5 flex gap-4 hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-tertiary text-3xl">account_balance_wallet</span>
                  <div>
                    <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">Pre-paid Wallet</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                      Digital wallet showing live account balance, balance charges, purchases, and refunds.
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container p-6 rounded border border-white/5 flex gap-4 hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-outline text-3xl">campaign</span>
                  <div>
                    <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">Announcements Hub</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                      Immediate visibility into special offers, announcements, and discounts pushed directly by the factory managers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tech Architecture Callout */}
            <div className="bg-primary/5 p-8 rounded-lg border border-primary/20">
              <h3 className="font-label-md text-label-md text-primary uppercase tracking-widest mb-6">
                Technical Stack &amp; Architecture
              </h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Flutter (Cross-platform)</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Firebase Suite</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Clean Architecture</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Repository Pattern</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-3xl">
                Built with Clean Architecture ensuring decoupling of UI, business logic, and data sources. Features dual-language localization (English &amp; Arabic) out of the box, and leverages Firebase (Firestore, Auth, Cloud Messaging, Storage) for real-time data sync and push alerts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study: Golden House Section */}
      <section className="py-12 relative border-y border-white/5">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
          <span className="font-label-md text-label-md uppercase tracking-widest text-primary block mb-4">
            Enterprise Implementation
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-surface mb-8">
            Golden House (ERP &amp; MES Platform)
            <span className="block font-headline-lg text-headline-lg text-on-surface-variant font-normal mt-4">
              Modernizing factory operations: from paper-based to cloud-based.
            </span>
          </h2>
          <div className="font-body-md text-body-md text-on-surface-variant max-w-4xl mb-16 space-y-4">
            <p>
              A high-performance, enterprise-grade Enterprise Resource Planning (ERP) and Manufacturing Execution System (MES) designed for industrial manufacturing plants, specifically plastic pipe extrusion and injection molding facilities.
            </p>
            <p>
              Golden House was built to modernize factory operations by transitioning a high-output manufacturing plant from outdated, paper-based logging and fragmented spreadsheets to a synchronized, secure cloud-based dashboard. The application streamlines production scheduling, tracks real-time inventory levels, records raw material usage, tracks employee attendance/finances, and generates executive financial reports—accessible from mobile, tablet, and desktop interfaces.
            </p>
          </div>

          {/* Core Functional Modules */}
          <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">
            Core Functional Modules
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="bg-surface-container p-6 rounded border-t-2 border-primary border-x border-b border-white/5">
              <span className="material-symbols-outlined text-primary mb-4 text-3xl">inventory_2</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-4">Warehouse &amp; Inventory Management</h4>
              <ul className="list-disc list-inside font-body-sm text-body-sm text-on-surface-variant space-y-2">
                <li>Maintains real-time stock balances across Raw Materials, Finished Pipes, Injected Components, and Carton Packaging.</li>
                <li>Digitalizes logistics workflows with <strong>Goods Exit Permits (إذن خروج بضاعة)</strong>, capturing shipping destinations, supervisors, driver IDs, and vehicle numbers.</li>
              </ul>
            </div>
            
            <div className="bg-surface-container p-6 rounded border-t-2 border-secondary border-x border-b border-white/5">
              <span className="material-symbols-outlined text-secondary mb-4 text-3xl">factory</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-4">Factory Floor MES</h4>
              <ul className="list-disc list-inside font-body-sm text-body-sm text-on-surface-variant space-y-2">
                <li><strong>Injection Molding Module:</strong> Supervisor portals to schedule/log orders, calculate material depletion, and manage live output.</li>
                <li><strong>Pipe Extrusion Module:</strong> Production run counters, machine efficiency logs, and stock replenishment pipelines.</li>
              </ul>
            </div>

            <div className="bg-surface-container p-6 rounded border-t-2 border-tertiary border-x border-b border-white/5">
              <span className="material-symbols-outlined text-tertiary mb-4 text-3xl">account_balance</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-4">Financial Accounting &amp; Expense</h4>
              <ul className="list-disc list-inside font-body-sm text-body-sm text-on-surface-variant space-y-2">
                <li>Real-time monthly summaries aggregating expenditures. Monitors Employee Loans, Petty Cash, Spare Parts, and Medical.</li>
                <li><strong>External Tracker:</strong> Manages raw materials sent to sub-contractors and returned parts.</li>
              </ul>
            </div>

            <div className="bg-surface-container p-6 rounded border-t-2 border-outline border-x border-b border-white/5">
              <span className="material-symbols-outlined text-outline mb-4 text-3xl">admin_panel_settings</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-4">HR &amp; Security</h4>
              <ul className="list-disc list-inside font-body-sm text-body-sm text-on-surface-variant space-y-2">
                <li>Secure attendance check-in/out terminal for workers.</li>
                <li>Coordinates benefits including housing allotments (شقق العاملين), loan repayments, and medical clinic histories.</li>
              </ul>
            </div>
          </div>

          <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">
            Technical Architecture &amp; Stack
          </h3>
          <div className="grid grid-cols-1 gap-6 mb-16">
            <div className="bg-primary/5 p-8 rounded-lg border border-primary/20">
              <div className="flex flex-wrap gap-4 mb-8">
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Flutter (Dart)</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Firebase (Auth, Firestore, FCM)</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">BLoC Pattern</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ul className="list-disc list-outside ml-4 font-body-sm text-body-sm text-on-surface-variant space-y-3">
                  <li><strong>Responsive UI Adaptation:</strong> Integrated <code className="text-primary bg-surface/50 px-1 rounded">flutter_screenutil</code> to dynamically recalculate layout scale across Windows Desktop, Android Tablets, and iOS/Android mobile screens.</li>
                  <li><strong>Real-time Sync:</strong> Leveraged Firestore's reactive streams (<code className="text-primary bg-surface/50 px-1 rounded">StreamBuilder</code>) for live-updating inventory, expense totals, and active machine runs.</li>
                  <li><strong>Data Processing:</strong> Utilized custom Excel parsing libraries to enable bulk inventory uploads and compile custom-date financial audits directly into shareable <code className="text-primary bg-surface/50 px-1 rounded">.xlsx</code> sheets via native device sharing channels.</li>
                </ul>
                <ul className="list-disc list-outside ml-4 font-body-sm text-body-sm text-on-surface-variant space-y-3">
                  <li><strong>Role-Based Access Control (RBAC):</strong> Custom authorization dynamically rendering dashboards with real-time <code className="text-primary bg-surface/50 px-1 rounded">UserStatusService</code> triggering instant force-logouts if deactivated.</li>
                  <li><strong>Push Notifications:</strong> Configured FCM topic subscriptions mapped to employee roles, triggering custom local notifications that route users directly to specific in-app paths upon click.</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mb-16">
            <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">Mobile App Preview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <IPhoneFrame alt="Golden House Dashboard" src={goldenImage1} />
              <IPhoneFrame alt="Raw Materials Tracking" src={goldenImage2} />
              <IPhoneFrame alt="Comprehensive Reports" src={goldenImage3} />
              <IPhoneFrame alt="Production Monitoring" src={goldenImage4} />
            </div>
          </div>
        </div>
      </section>

      {/* Case Study: Abu Majdi Hardware & Tools */}
      <section className="py-12 relative bg-surface-container-low border-y border-white/5">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
          <span className="font-label-md text-label-md uppercase tracking-widest text-primary block mb-4">
            Retail Transformation
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-surface mb-8">
            Case Study: Abu Majdi Hardware &amp; Tools
            <span className="block font-headline-lg text-headline-lg text-on-surface-variant font-normal mt-4">
              Comprehensive ERP, POS, and Inventory Management System
            </span>
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mb-16">
            Modernizing hardware retail with a unified Flutter &amp; Firebase dashboard. Streamlining sales, inventory auditing, and financial reporting across multiple departments.
          </p>
          <div className="mb-16">
            <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">Mobile App Preview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <IPhoneFrame alt="Customer Report" src={majdyImage1} />
              <IPhoneFrame alt="Reports Setup" src={majdyImage2} />
              <IPhoneFrame alt="Reports Menu" src={majdyImage3} />
              <IPhoneFrame alt="Main Dashboard" src={majdyImage4} />
            </div>
          </div>
          {/* 3 Core Modules Grid */}
          <h3 className="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-white/10 pb-4">
            Core Functional Modules
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="bg-surface-container p-6 rounded border-t-2 border-primary hover:bg-surface-container-high transition-colors border-x border-b border-white/5">
              <span className="material-symbols-outlined text-primary mb-4 text-3xl">inventory</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">Advanced Inventory</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                Department-based auditing, 3-tier pricing, and stock alerts.
              </p>
            </div>
            <div className="bg-surface-container p-6 rounded border-t-2 border-secondary hover:bg-surface-container-high transition-colors border-x border-b border-white/5">
              <span className="material-symbols-outlined text-secondary mb-4 text-3xl">point_of_sale</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">Sales &amp; Return Engine</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                Real-time invoice processing and inventory sync.
              </p>
            </div>
            <div className="bg-surface-container p-6 rounded border-t-2 border-tertiary hover:bg-surface-container-high transition-colors border-x border-b border-white/5">
              <span className="material-symbols-outlined text-tertiary mb-4 text-3xl">account_balance_wallet</span>
              <h4 className="font-body-md text-body-md font-semibold text-on-surface mb-2">Financial &amp; HR</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant text-sm">
                Cash register monitoring, expense tracking, and employee advances.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Technical Architecture */}
            <div className="bg-primary/5 p-8 rounded-lg border border-primary/20 flex flex-col justify-center">
              <h3 className="font-label-md text-label-md text-primary uppercase tracking-widest mb-6">Technical Architecture</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Flutter</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Firebase</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Bluetooth Thermal Printing (ESC/POS)</span>
                <span className="font-label-md text-label-md px-4 py-2 rounded bg-surface-container text-on-surface border border-white/5">Offline-First Synchronization</span>
              </div>
            </div>
            {/* Dual-Language Support */}
            <div className="bg-surface-container p-8 rounded-lg border border-white/5">
              <h3 className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-6">Dual-Language Support</h3>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="font-body-md text-body-md text-on-surface">Goods Exit</span>
                  <span className="font-body-md text-body-md text-primary font-bold text-right" dir="rtl">أذونات خروج البضاعة</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="font-body-md text-body-md text-on-surface">Return Invoices</span>
                  <span className="font-body-md text-body-md text-primary font-bold text-right" dir="rtl">فواتير المرتجع</span>
                </div>
                <div className="flex items-center justify-between pb-1">
                  <span className="font-body-md text-body-md text-on-surface">Account Statements</span>
                  <span className="font-body-md text-body-md text-primary font-bold text-right" dir="rtl">كشف حساب</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CaseStudiesSection;
