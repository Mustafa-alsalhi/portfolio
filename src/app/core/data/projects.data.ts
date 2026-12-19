import { ProjectCategoryFilter, ProjectItem } from '../models/portfolio.models';

export const PROJECT_CATEGORIES: readonly ProjectCategoryFilter[] = [
  { id: 'all', label: { ar: 'الكل', en: 'All Projects' } },
  { id: 'erp', label: { ar: 'أنظمة ERP ومحاسبة', en: 'ERP & Accounting' } },
  { id: 'web-mobile', label: { ar: 'منصات ويب وموبايل', en: 'Web & Mobile' } },
  { id: 'hospitality', label: { ar: 'الضيافة والعمليات', en: 'Hospitality & Ops' } },
];

export const PROJECTS_DATA: readonly ProjectItem[] = [
  {
    slug: 'pharmaplus-erp',
    title: {
      ar: 'PharmaPlus',
      en: 'PharmaPlus',
    },
    subtitle: {
      ar: 'نظام ERP وPOS وSaaS لإدارة الصيدليات وسلاسلها',
      en: 'Pharmacy & Chain Management ERP, POS & SaaS Platform',
    },
    category: 'erp',
    categoryLabel: {
      ar: 'أنظمة ERP ومحاسبة',
      en: 'ERP & Accounting',
    },
    accentColor: '#38BDF8',
    previewImage: '',
    summary: {
      ar: 'نظام متكامل لإدارة الصيدليات وسلاسلها يجمع بين نقاط البيع (POS)، محاسبة القيد المزدوج، تتبع الدُفعات والصلاحية وفق مبدأ FEFO، المزامنة المحلية، ودعم كامل للغتين العربية والإنجليزية (RTL/LTR).',
      en: 'Comprehensive pharmacy and chain management platform unifying POS, double-entry accounting, FEFO batch & expiry tracking, local sync support, and full bilingual RTL/LTR workflows.',
    },
    topTech: ['Angular 21', 'ASP.NET Core 10', 'SQL Server'],
    allTech: [
      'Angular 21',
      'TypeScript',
      'ASP.NET Core 10',
      'SQL Server',
      'Double-Entry Accounting',
      'FEFO Inventory',
      'SaaS Multi-Branch',
      'RTL / LTR',
    ],
    githubUrl: 'https://github.com/Mustafa-alsalhi/pharmaplus-erp',
    liveDemoUrl: '',
    caseStudy: {
      objective: {
        ar: 'توفير منصة موحدة لإدارة العمليات اليومية في الصيدليات وسلاسل الفروع، مع ضمان دقة القيود المحاسبية وتقليل الهدر الدوائي عبر الصرف التلقائي للأقرب انتهاءً (FEFO).',
        en: 'Deliver a unified platform for single pharmacies and multi-branch chains, ensuring financial accuracy via double-entry bookkeeping and minimizing waste through automated FEFO dispensing.',
      },
      angularRole: {
        ar: 'تطوير واجهات Angular 21 حديثة لنقطة البيع السريعة، شاشات الجرد وتنبيهات الصلاحية، ولوحات التقارير المالية مع دعم فوري لتبديل الاتجاه RTL/LTR.',
        en: 'Engineered modern Angular 21 interfaces for high-speed POS checkout, batch/expiry alerts, and financial dashboards with instant RTL/LTR layout switching.',
      },
      features: [
        {
          ar: 'محاسبة قيد مزدوج متكاملة مرتبطة تلقائياً بفواتير المبيعات والمشتريات والمرتجعات.',
          en: 'Automated double-entry accounting linked directly to sales, purchases, and return vouchers.',
        },
        {
          ar: 'تتبع الدُفعات وتواريخ الصلاحية وفق مبدأ FEFO (First Expired, First Out) لمنع بيع الأدوية المنتهية.',
          en: 'FEFO (First Expired, First Out) batch and expiry tracking with automated near-expiry warnings.',
        },
        {
          ar: 'دعم المزامنة المحلية لضمان استمرارية نقطة البيع وإدارة الفروع المتعددة (SaaS).',
          en: 'Local synchronization support for resilient POS operation across multi-branch SaaS tenants.',
        },
        {
          ar: 'واجهة ثنائية اللغة (عربي/إنجليزي) بخصائص RTL/LTR متكاملة.',
          en: 'Full bilingual Arabic/English interface with native RTL/LTR support.',
        },
      ],
      screenshots: [],
    },
  },
  {
    slug: 'factory-flow',
    title: {
      ar: 'FactoryFlow ERP',
      en: 'FactoryFlow ERP',
    },
    subtitle: {
      ar: 'نظام ERP صناعي ومحاسبة قيد مزدوج متعدد المؤسسات',
      en: 'Multi-Tenant Industrial ERP & Double-Entry Accounting System',
    },
    category: 'erp',
    categoryLabel: {
      ar: 'أنظمة ERP ومحاسبة',
      en: 'ERP & Accounting',
    },
    date: {
      ar: 'سبتمبر – أكتوبر 2026',
      en: 'Sep – Oct 2026',
    },
    accentColor: '#0EA5E9',
    previewImage: '',
    summary: {
      ar: 'نظام ERP صناعي ومحاسبة قيد مزدوج يدعم تعدد المؤسسات (Multi-Organization Tenancy)، دورة الإنتاج، مخزون المواد الخام والمنتجات الجاهزة، المشتريات، المبيعات، مراقبة الجودة، والقوائم المالية.',
      en: 'Industrial ERP and double-entry accounting system supporting Multi-Organization Tenancy, production cycles, raw & finished goods inventory, procurement, sales, quality control, and financial statements.',
    },
    topTech: ['Angular 21', 'ASP.NET Core 8', 'Clean Architecture'],
    allTech: [
      'Angular 21',
      'ASP.NET Core 8',
      'TypeScript',
      'C#',
      'EF Core 8',
      'SQL Server',
      'Clean Architecture',
      'JWT',
    ],
    githubUrl: 'https://github.com/Mustafa-alsalhi/FactoryFlow',
    liveDemoUrl: '',
    caseStudy: {
      objective: {
        ar: 'ربط خطوط الإنتاج والمخازن بالمشتريات والمبيعات ومراقبة الجودة ضمن نظام محاسبي موحد يخدم عدة مؤسسات مستقلة البيانات.',
        en: 'Unify production lines, warehouses, procurement, sales, and quality inspection under one accounting-driven ERP serving isolated organizations.',
      },
      angularRole: {
        ar: 'بناء واجهات Angular 21 معيارية لإدارة أوامر التصنيع، تتبع المواد الخام والمنتج التام، وعرض القوائم المالية وموازين المراجعة بدقة.',
        en: 'Built modular Angular 21 views for manufacturing orders, raw-to-finished inventory tracking, trial balances, and financial statement reporting.',
      },
      features: [
        {
          ar: 'تعدد المؤسسات (Multi-Organization Tenancy) بعزل كامل للبيانات والصلاحيات عبر JWT.',
          en: 'Multi-Organization Tenancy with strict data isolation and JWT-based authorization.',
        },
        {
          ar: 'إدارة دورة الإنتاج الكاملة ومخزون المواد الخام والمنتجات الجاهزة.',
          en: 'End-to-end production workflow tracking raw materials through finished goods.',
        },
        {
          ar: 'تكامل المشتريات والمبيعات ومراقبة الجودة مع قيود محاسبية مزدوجة والقوائم المالية.',
          en: 'Integrated purchasing, sales, and quality control generating automated double-entry financial statements.',
        },
        {
          ar: 'معمارية Clean Architecture وEF Core 8 لضمان قابلية التوسع والصيانة.',
          en: 'Clean Architecture and EF Core 8 foundation for maintainability and clean domain boundaries.',
        },
      ],
      screenshots: [],
    },
  },
  {
    slug: 'shopping-platform',
    title: {
      ar: 'منصة التجارة الإلكترونية والتوصيل متعددة المتاجر (متجر أصالة)',
      en: 'Multi-Vendor E-Commerce & Delivery Platform (Asalah Store)',
    },
    subtitle: {
      ar: 'منصة ويب وتطبيق موبايل مرتبطان على نفس الـ Backend',
      en: 'Unified Web & Mobile Multi-Vendor Commerce & Delivery Ecosystem',
    },
    category: 'web-mobile',
    categoryLabel: {
      ar: 'منصات ويب وموبايل',
      en: 'Web & Mobile',
    },
    date: {
      ar: 'أبريل – يوليو 2026',
      en: 'Apr – Jul 2026',
    },
    accentColor: '#22D3EE',
    previewImage: '',
    summary: {
      ar: 'منصة ويب وتطبيق موبايل مرتبطان على نفس الـ Backend تدعم تعدد المتاجر (Multi-Vendor) ونظام توصيل متكامل بواجهات مخصصة للعملاء والتجار والمناديب والإدارة، مع تتبع فوري وحساب رسوم التوصيل حسب المسافة الجغرافية.',
      en: 'Unified web platform and mobile application sharing a single backend, featuring multi-vendor storefronts and integrated delivery with dedicated portals for customers, merchants, couriers, and admins, real-time tracking, and distance-based delivery pricing.',
    },
    topTech: ['Angular 18', 'ASP.NET Core 8', 'Tailwind CSS'],
    allTech: [
      'Angular 18',
      'ASP.NET Core 8',
      'C#',
      'EF Core',
      'SQL Server',
      'MySQL',
      'RESTful API',
      'JWT',
      'Tailwind CSS',
      'Leaflet',
      'Railway',
    ],
    githubUrl: 'https://github.com/Mustafa-alsalhi/shopping_platform',
    liveDemoUrl: '',
    caseStudy: {
      objective: {
        ar: 'توحيد تجربة التسوق متعدد المتاجر مع منظومة توصيل ذكية تحسب التكلفة جغرافياً وتتيح متابعة الطلب لحظياً عبر الويب والموبايل.',
        en: 'Unify multi-vendor shopping with an intelligent delivery workflow that calculates fees by geographic distance and tracks orders across web and mobile.',
      },
      angularRole: {
        ar: 'تصميم وتنفيذ واجهات Angular 18 وTailwind CSS لكل من متجر العملاء ولوحات تحكم التجار والإدارة، مع دمج خرائط Leaflet لتحديد المواقع وحساب المسافات.',
        en: 'Designed and implemented Angular 18 + Tailwind CSS interfaces for customer storefronts, merchant consoles, and admin dashboards with Leaflet map integration.',
      },
      features: [
        {
          ar: 'منصة ويب وتطبيق موبايل متصلان بواجهة RESTful API موحدة وموثقة.',
          en: 'Web platform and mobile app connected to a single unified RESTful API backend.',
        },
        {
          ar: 'أربع واجهات متكاملة: العملاء، التجار، المناديب، ولوحة الإدارة المركزية.',
          en: 'Four dedicated role experiences: Customers, Merchants, Couriers, and Central Admin.',
        },
        {
          ar: 'تتبع فوري لحالة الطلبات وحساب رسوم التوصيل تلقائياً حسب المسافة الجغرافية عبر Leaflet.',
          en: 'Real-time order tracking and automated geolocation distance-based delivery fee calculation via Leaflet.',
        },
        {
          ar: 'نشر سحابي جاهز للإنتاج على منصة Railway.',
          en: 'Production cloud deployment configured and hosted on Railway.',
        },
      ],
      screenshots: [],
    },
  },
  {
    slug: 'hotelpro',
    title: {
      ar: 'HotelPro',
      en: 'HotelPro',
    },
    subtitle: {
      ar: 'نظام إدارة فنادق وضيافة شامل بصلاحيات متعددة الأدوار',
      en: 'Comprehensive Hotel & Hospitality Management System',
    },
    category: 'hospitality',
    categoryLabel: {
      ar: 'الضيافة والعمليات',
      en: 'Hospitality & Ops',
    },
    date: {
      ar: 'ديسمبر 2025 – يناير 2026',
      en: 'Dec 2025 – Jan 2026',
    },
    accentColor: '#6366F1',
    previewImage: '',
    summary: {
      ar: 'نظام متكامل لإدارة الفنادق والضيافة يغطي الحجوزات، الغرف، الاستقبال، الصيانة، الفواتير، المخزون، الموارد البشرية، التسعير الديناميكي، والتقارير المالية، مع 9 أدوار بأكثر من 50 صلاحية، دعم ثنائي اللغة، واختبارات وحدات.',
      en: 'End-to-end hotel & hospitality management system covering reservations, rooms, front desk, maintenance, billing, inventory, HR, dynamic pricing, and financial reporting, secured by 9 roles with 50+ permissions, bilingual UI, and unit tests.',
    },
    topTech: ['Angular 21', 'Angular Material', 'ASP.NET Core 10 Web API'],
    allTech: [
      'Angular 21',
      'Angular Material',
      'ASP.NET Core 10 Web API',
      'TypeScript',
      'C#',
      'EF Core 10',
      'SQL Server',
      'Clean Architecture',
      'JWT',
      'xUnit',
    ],
    githubUrl: 'https://github.com/Mustafa-alsalhi/Hotelpro',
    liveDemoUrl: '',
    caseStudy: {
      objective: {
        ar: 'أتمتة كافة العمليات الفندقية والمالية والإدارية في نظام واحد آمن يدعم التسعير المرن وتوزيع الصلاحيات بدقة على طاقم العمل.',
        en: 'Automate all hotel front-office, back-office, and financial workflows in a secure bilingual platform with flexible pricing and fine-grained staff permissions.',
      },
      angularRole: {
        ar: 'تطوير واجهات Angular 21 وAngular Material تفاعلية للاستقبال، مخطط الغرف والحجوزات، لوحات التقارير، وتطبيق حراسة المسارات وفق أكثر من 50 صلاحية.',
        en: 'Built interactive Angular 21 & Angular Material modules for front desk, room/reservation calendars, financial dashboards, and route/UI guards enforcing 50+ permissions.',
      },
      features: [
        {
          ar: 'إدارة شاملة للحجوزات، الغرف، الاستقبال، الصيانة، الفواتير، المخزون، والموارد البشرية.',
          en: 'Unified modules for reservations, rooms, front desk, maintenance, invoicing, inventory, and HR.',
        },
        {
          ar: 'محرك تسعير ديناميكي وتقارير مالية تفصيلية للإيرادات والإشغال.',
          en: 'Dynamic pricing engine and detailed revenue & occupancy financial reports.',
        },
        {
          ar: 'منظومة أمان متقدمة تضم 9 أدوار وظيفية بأكثر من 50 صلاحية دقيقة عبر JWT.',
          en: 'Granular RBAC security model featuring 9 roles and 50+ distinct permissions over JWT.',
        },
        {
          ar: 'دعم ثنائي اللغة واختبارات وحدات عبر xUnit لضمان موثوقية منطق الأعمال.',
          en: 'Bilingual interface backed by xUnit automated unit tests for core business rules.',
        },
      ],
      metrics: [
        { value: 9, label: { ar: 'أدوار وظيفية', en: 'Staff Roles' } },
        { value: 50, suffix: '+', label: { ar: 'صلاحية دقيقة', en: 'Permissions' } },
      ],
      screenshots: [],
    },
  },
];
