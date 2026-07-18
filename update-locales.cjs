const fs = require('fs');

const enCaseStudies = {
  "deepDive": "Deep Dive",
  "preview": "Mobile App Preview",
  "coreModules": "Core Functional Modules",
  "techArch": "Technical Architecture & Stack",
  "techArchTitle": "Technical Architecture",
  "dualLang": "Dual-Language Support",
  "john": {
    "title": "Mr. John (Manufacturing ERP & B2B Commerce)",
    "subtitle": "Bridging raw industrial manufacturing with B2B wholesale commerce.",
    "problemLabel": "The Problem:",
    "problem": "Fragmented workflows, ambiguous cost calculations, and disorganized manual client relations lead to frequent errors, lost profits, and customer churn in the plastic bag manufacturing industry.",
    "solutionLabel": "The Solution:",
    "solution": "A unified, multi-platform ecosystem built with Flutter and Firebase that bridges raw industrial manufacturing with B2B wholesale commerce. It streamlines factory floor operations, automates costing metrics, and hosts a dedicated portal for retail shops to place orders and manage their balances.",
    "admin": {
      "title": "Admin & Factory Dashboard (ERP)",
      "m1Title": "Production & Formulas",
      "m1Desc": "Define formulas (Mixes), log production runs, track raw material input, and calculate technician/electricity costs.",
      "m2Title": "Recycling (Kharaza)",
      "m2Desc": "Record damaged inventory and run recycling jobs to convert waste back into raw materials.",
      "m3Title": "Financial & Supplier ERP",
      "m3Desc": "Track suppliers, account balances, and invoices. Automatically computes average cost of raw materials dynamically.",
      "m4Title": "Inventory Control",
      "m4Desc": "Granular tracking with automatic stock deductions upon order approval and low-stock alerts.",
      "m5Title": "B2B Management",
      "m5Desc": "Verify order fulfillment, approve/reject orders, and charge pre-paid shop wallets.",
      "m6Title": "Marketing & Reports",
      "m6Desc": "Generate detailed exports (PDF/Image) and send instant push notifications via FCM."
    },
    "client": {
      "title": "Client / Shop App (B2B User Side)",
      "m1Title": "B2B Self-Service Ordering",
      "m1Desc": "A simplified shop interface where wholesale buyers browse products, check real-time stock levels, and place custom orders instantly.",
      "m2Title": "Loyalty Tiers",
      "m2Desc": "Gamified progression (Bronze, Silver, Gold, Platinum) tracking purchases to automatically award tier-based discounts (up to 15%) and free delivery.",
      "m3Title": "Pre-paid Wallet",
      "m3Desc": "Digital wallet showing live account balance, balance charges, purchases, and refunds.",
      "m4Title": "Announcements Hub",
      "m4Desc": "Immediate visibility into special offers, announcements, and discounts pushed directly by the factory managers."
    },
    "tech": "Built with Clean Architecture ensuring decoupling of UI, business logic, and data sources. Features dual-language localization (English & Arabic) out of the box, and leverages Firebase (Firestore, Auth, Cloud Messaging, Storage) for real-time data sync and push alerts."
  },
  "golden": {
    "label": "Enterprise Implementation",
    "title": "Golden House (ERP & MES Platform)",
    "subtitle": "Modernizing factory operations: from paper-based to cloud-based.",
    "p1": "A high-performance, enterprise-grade Enterprise Resource Planning (ERP) and Manufacturing Execution System (MES) designed for industrial manufacturing plants, specifically plastic pipe extrusion and injection molding facilities.",
    "p2": "Golden House was built to modernize factory operations by transitioning a high-output manufacturing plant from outdated, paper-based logging and fragmented spreadsheets to a synchronized, secure cloud-based dashboard. The application streamlines production scheduling, tracks real-time inventory levels, records raw material usage, tracks employee attendance/finances, and generates executive financial reports—accessible from mobile, tablet, and desktop interfaces.",
    "m1Title": "Warehouse & Inventory Management",
    "m1b1": "Maintains real-time stock balances across Raw Materials, Finished Pipes, Injected Components, and Carton Packaging.",
    "m1b2Part1": "Digitalizes logistics workflows with",
    "m1b2Strong": "Goods Exit Permits",
    "m1b2Part2": ", capturing shipping destinations, supervisors, driver IDs, and vehicle numbers.",
    "m2Title": "Factory Floor MES",
    "m2b1Strong": "Injection Molding Module:",
    "m2b1": "Supervisor portals to schedule/log orders, calculate material depletion, and manage live output.",
    "m2b2Strong": "Pipe Extrusion Module:",
    "m2b2": "Production run counters, machine efficiency logs, and stock replenishment pipelines.",
    "m3Title": "Financial Accounting & Expense",
    "m3b1": "Real-time monthly summaries aggregating expenditures. Monitors Employee Loans, Petty Cash, Spare Parts, and Medical.",
    "m3b2Strong": "External Tracker:",
    "m3b2": "Manages raw materials sent to sub-contractors and returned parts.",
    "m4Title": "HR & Security",
    "m4b1": "Secure attendance check-in/out terminal for workers.",
    "m4b2": "Coordinates benefits including housing allotments, loan repayments, and medical clinic histories.",
    "t1": "Integrated flutter_screenutil to dynamically recalculate layout scale across Windows Desktop, Android Tablets, and iOS/Android mobile screens.",
    "t2": "Leveraged Firestore's reactive streams (StreamBuilder) for live-updating inventory, expense totals, and active machine runs.",
    "t3": "Utilized custom Excel parsing libraries to enable bulk inventory uploads and compile custom-date financial audits directly into shareable .xlsx sheets via native device sharing channels.",
    "t4": "Custom authorization dynamically rendering dashboards with real-time UserStatusService triggering instant force-logouts if deactivated.",
    "t5": "Configured FCM topic subscriptions mapped to employee roles, triggering custom local notifications that route users directly to specific in-app paths upon click."
  },
  "majdy": {
    "label": "Retail Transformation",
    "title": "Case Study: Abu Majdi Hardware & Tools",
    "subtitle": "Comprehensive ERP, POS, and Inventory Management System",
    "desc": "Modernizing hardware retail with a unified Flutter & Firebase dashboard. Streamlining sales, inventory auditing, and financial reporting across multiple departments.",
    "m1Title": "Advanced Inventory",
    "m1Desc": "Department-based auditing, 3-tier pricing, and stock alerts.",
    "m2Title": "Sales & Return Engine",
    "m2Desc": "Real-time invoice processing and inventory sync.",
    "m3Title": "Financial & HR",
    "m3Desc": "Cash register monitoring, expense tracking, and employee advances.",
    "d1": "Goods Exit",
    "d2": "Return Invoices",
    "d3": "Account Statements"
  }
};

const arCaseStudies = {
  "deepDive": "نظرة متعمقة",
  "preview": "معاينة تطبيق الجوال",
  "coreModules": "الوحدات الوظيفية الأساسية",
  "techArch": "البنية التقنية والتكنولوجيا",
  "techArchTitle": "البنية التقنية",
  "dualLang": "دعم ثنائي اللغة",
  "john": {
    "title": "Mr. John (نظام تخطيط الموارد والتجارة B2B)",
    "subtitle": "ربط التصنيع الصناعي الخام بتجارة الجملة B2B.",
    "problemLabel": "المشكلة:",
    "problem": "تؤدي مسارات العمل المجزأة، وحسابات التكلفة الغامضة، وعلاقات العملاء اليدوية غير المنظمة إلى أخطاء متكررة وخسارة الأرباح وفقدان العملاء في صناعة الأكياس البلاستيكية.",
    "solutionLabel": "الحل:",
    "solution": "بيئة عمل موحدة متعددة المنصات مبنية باستخدام Flutter و Firebase تربط التصنيع الصناعي بتجارة الجملة B2B. حيث يبسط عمليات المصنع، ويؤتمت مقاييس التكلفة، ويستضيف بوابة مخصصة لمتاجر التجزئة لتقديم الطلبات وإدارة أرصدتهم.",
    "admin": {
      "title": "لوحة تحكم الإدارة والمصنع (ERP)",
      "m1Title": "الإنتاج والتركيبات",
      "m1Desc": "تحديد التركيبات (الخلطات)، وتسجيل دورات الإنتاج، وتتبع المواد الخام، وحساب تكاليف الفنيين/الكهرباء.",
      "m2Title": "إعادة التدوير (الخرزة)",
      "m2Desc": "تسجيل المخزون التالف وتشغيل مهام إعادة التدوير لتحويل النفايات إلى مواد خام.",
      "m3Title": "نظام تخطيط الموارد المالي والموردين",
      "m3Desc": "تتبع الموردين وأرصدة الحسابات والفواتير. يحسب تلقائياً متوسط تكلفة المواد الخام ديناميكياً.",
      "m4Title": "مراقبة المخزون",
      "m4Desc": "تتبع دقيق مع خصومات تلقائية للمخزون عند الموافقة على الطلب وتنبيهات انخفاض المخزون.",
      "m5Title": "إدارة B2B",
      "m5Desc": "التحقق من تنفيذ الطلبات، والموافقة عليها/رفضها، وشحن محافظ المتاجر مسبقة الدفع.",
      "m6Title": "التسويق والتقارير",
      "m6Desc": "إنشاء عمليات تصدير مفصلة (PDF / صورة) وإرسال إشعارات فورية عبر FCM."
    },
    "client": {
      "title": "تطبيق العميل / المتجر (جانب مستخدم B2B)",
      "m1Title": "طلب الخدمة الذاتية B2B",
      "m1Desc": "واجهة متجر مبسطة حيث يتصفح مشترو الجملة المنتجات، ويتحققون من مستويات المخزون في الوقت الفعلي، ويقدمون طلبات مخصصة على الفور.",
      "m2Title": "مستويات الولاء",
      "m2Desc": "تقدم مبني على الألعاب (برونزي، فضي، ذهبي، بلاتيني) يتتبع عمليات الشراء لمنح خصومات تعتمد على المستوى تلقائياً (تصل إلى 15٪) وتوصيل مجاني.",
      "m3Title": "المحفظة مسبقة الدفع",
      "m3Desc": "محفظة رقمية تعرض رصيد الحساب المباشر، ورسوم الرصيد، والمشتريات، والمبالغ المستردة.",
      "m4Title": "مركز الإعلانات",
      "m4Desc": "رؤية فورية للعروض الخاصة والإعلانات والخصومات التي يدفعها مديرو المصنع مباشرة."
    },
    "tech": "مبني باستخدام البنية النظيفة لضمان فصل واجهة المستخدم ومنطق العمل ومصادر البيانات. يتميز بدعم ثنائي اللغة (الإنجليزية والعربية) من البداية، ويستفيد من Firebase للمزامنة في الوقت الفعلي وتنبيهات الدفع."
  },
  "golden": {
    "label": "تنفيذ مستوى المؤسسة",
    "title": "Golden House (منصة تخطيط الموارد و MES)",
    "subtitle": "تحديث عمليات المصنع: من الورق إلى السحابة.",
    "p1": "نظام تخطيط موارد المؤسسات (ERP) عالي الأداء ونظام تنفيذ التصنيع (MES) مصمم لمصانع التصنيع الصناعي، وتحديداً مرافق بثق الأنابيب البلاستيكية وقولبة الحقن.",
    "p2": "تم بناء Golden House لتحديث عمليات المصنع من خلال نقل مصنع عالي الإنتاجية من التسجيل الورقي القديم وجداول البيانات المجزأة إلى لوحة تحكم سحابية متزامنة وآمنة. يبسط التطبيق جدولة الإنتاج، ويتتبع مستويات المخزون في الوقت الفعلي، ويسجل استخدام المواد الخام، ويتتبع حضور/أموال الموظفين، وينشئ تقارير مالية تنفيذية - يمكن الوصول إليها من الأجهزة المحمولة والأجهزة اللوحية وأجهزة سطح المكتب.",
    "m1Title": "إدارة المستودعات والمخزون",
    "m1b1": "يحافظ على أرصدة المخزون في الوقت الفعلي عبر المواد الخام والأنابيب النهائية والمكونات المحقونة وتغليف الكرتون.",
    "m1b2Part1": "يرقمن تدفقات العمل اللوجستية باستخدام",
    "m1b2Strong": "أذونات خروج بضاعة",
    "m1b2Part2": "، لالتقاط وجهات الشحن والمشرفين ومعرفات السائقين وأرقام المركبات.",
    "m2Title": "نظام تنفيذ التصنيع للمصنع",
    "m2b1Strong": "وحدة القولبة بالحقن:",
    "m2b1": "بوابات المشرفين لجدولة/تسجيل الطلبات، وحساب استهلاك المواد، وإدارة الإنتاج المباشر.",
    "m2b2Strong": "وحدة بثق الأنابيب:",
    "m2b2": "عدادات تشغيل الإنتاج، وسجلات كفاءة الماكينة، ومسارات تجديد المخزون.",
    "m3Title": "المحاسبة المالية والمصروفات",
    "m3b1": "ملخصات شهرية في الوقت الفعلي تجمع النفقات. يراقب قروض الموظفين والمصروفات النثرية وقطع الغيار والطبية.",
    "m3b2Strong": "المتتبع الخارجي:",
    "m3b2": "يدير المواد الخام المرسلة إلى المقاولين من الباطن والأجزاء المرتجعة.",
    "m4Title": "الموارد البشرية والأمان",
    "m4b1": "محطة تسجيل دخول/خروج حضور آمنة للعمال.",
    "m4b2": "ينسق المزايا بما في ذلك مخصصات السكن وسداد القروض وسجلات العيادات الطبية.",
    "t1": "تم دمج flutter_screenutil لإعادة حساب مقياس التخطيط ديناميكيًا عبر سطح مكتب Windows والأجهزة اللوحية التي تعمل بنظام Android وشاشات أجهزة iOS/Android المحمولة.",
    "t2": "الاستفادة من تدفقات Firestore التفاعلية (StreamBuilder) لتحديث المخزون وإجماليات النفقات وتشغيل الماكينات النشطة بشكل مباشر.",
    "t3": "استخدمت مكتبات تحليل Excel مخصصة لتمكين تحميلات المخزون المجمعة وتجميع عمليات التدقيق المالي ذات التاريخ المخصص مباشرة في أوراق .xlsx قابلة للمشاركة عبر قنوات مشاركة الجهاز الأصلية.",
    "t4": "تفويض مخصص يعرض لوحات التحكم ديناميكيًا مع UserStatusService في الوقت الفعلي مما يؤدي إلى تسجيل خروج إجباري فوري في حالة إلغاء التنشيط.",
    "t5": "تكوين اشتراكات موضوعات FCM المعينة لأدوار الموظفين، مما يؤدي إلى تشغيل إشعارات محلية مخصصة توجه المستخدمين مباشرة إلى مسارات معينة داخل التطبيق عند النقر."
  },
  "majdy": {
    "label": "التحول في التجزئة",
    "title": "دراسة حالة: أبو مجدي للمعدات والأدوات",
    "subtitle": "نظام شامل لتخطيط الموارد ونقاط البيع وإدارة المخزون",
    "desc": "تحديث بيع الأجهزة بالتجزئة من خلال لوحة تحكم Flutter و Firebase موحدة. تبسيط المبيعات وتدقيق المخزون والتقارير المالية عبر أقسام متعددة.",
    "m1Title": "مخزون متقدم",
    "m1Desc": "تدقيق يعتمد على الأقسام، تسعير من 3 مستويات، وتنبيهات المخزون.",
    "m2Title": "محرك المبيعات والمرتجعات",
    "m2Desc": "معالجة الفواتير في الوقت الفعلي ومزامنة المخزون.",
    "m3Title": "المالية والموارد البشرية",
    "m3Desc": "مراقبة سجل النقد، وتتبع النفقات، وسلف الموظفين.",
    "d1": "أذونات خروج البضاعة",
    "d2": "فواتير المرتجع",
    "d3": "كشف حساب"
  }
};

const enPath = './src/locales/en.json';
const arPath = './src/locales/ar.json';

const enData = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const arData = JSON.parse(fs.readFileSync(arPath, 'utf8'));

enData.caseStudies = enCaseStudies;
arData.caseStudies = arCaseStudies;

fs.writeFileSync(enPath, JSON.stringify(enData, null, 2));
fs.writeFileSync(arPath, JSON.stringify(arData, null, 2));

console.log('Locales updated successfully!');
