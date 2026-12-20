import { ProjectCategoryFilter, ProjectItem } from '../models/portfolio.models';

export const PROJECT_CATEGORIES: readonly ProjectCategoryFilter[] = [
  { id: 'all', label: { ar: 'الكل', en: 'All Projects' } },
  { id: 'erp', label: { ar: 'أنظمة ERP ومحاسبة', en: 'ERP & Accounting' } },
  { id: 'web-mobile', label: { ar: 'منصات ويب وموبايل', en: 'Web & Mobile' } },
  { id: 'hospitality', label: { ar: 'الضيافة والعمليات', en: 'Hospitality & Ops' } },
];

export const PROJECTS_DATA: readonly ProjectItem[] = [
  {
    slug: 'multi-vendor-shop-react-laravel',
    title: {
      ar: 'منصة تجارة إلكترونية متعددة البائعين ونظام توصيل متكامل',
      en: 'Multi-Vendor E-Commerce & Delivery Platform',
    },
    subtitle: {
      ar: 'منصة متعددة الأنشطة (متاجر، مطاعم، سوبرماركت) بـ React 18 وLaravel RESTful API',
      en: 'Multi-Activity Commerce & Delivery Ecosystem (React 18 + Laravel RESTful API)',
    },
    category: 'web-mobile',
    categoryLabel: {
      ar: 'منصات ويب وموبايل',
      en: 'Web & Mobile',
    },
    accentColor: '#38BDF8',
    previewImage: '',
    summary: {
      ar: 'منصة تجارة إلكترونية وتوصيل متعددة البائعين والأنشطة (متاجر، مطاعم، سوبرماركت) مبنية بـ React 18 وLaravel RESTful API، تضم 4 لوحات تحكم (المدير، البائع، المندوب، العميل)، مصادقة WhatsApp OTP، خرائط Leaflet لحساب رسوم التوصيل بالمسافة، ونظام محادثة مدمج.',
      en: 'Full-stack multi-vendor & multi-activity e-commerce and delivery platform (stores, restaurants, supermarkets) built with React 18 and Laravel RESTful API, featuring 4 RBAC dashboards, WhatsApp OTP auth, Leaflet distance-based delivery pricing, and built-in messaging.',
    },
    topTech: ['React 18', 'Laravel', 'MySQL'],
    allTech: [
      'React 18',
      'Vite',
      'Redux Toolkit',
      'React Query',
      'React Router v6',
      'Tailwind CSS',
      'Laravel',
      'PHP 8.2+',
      'RESTful API',
      'Laravel Sanctum',
      'Eloquent ORM',
      'MySQL',
      'Leaflet',
      'React-Leaflet',
      'Framer Motion',
      'Headless UI',
      'React Hook Form',
      'Quick Connect API (WhatsApp OTP)',
    ],
    githubUrl: '',
    isPrivate: true,
    privateNote: {
      ar: 'الكود خاص — متاح للعرض عند الطلب',
      en: 'Private repo — available upon request',
    },
    liveDemoUrl: '',
    caseStudy: {
      objective: {
        ar: 'بناء منصة مركزية موحدة تربط المتاجر والمطاعم والسوبرماركت بالعملاء ومناديب التوصيل، مع واجهات عرض مخصصة حسب نوع النشاط ودورة طلب وتوصيل موثقة وآمنة.',
        en: 'Building a unified platform connecting multi-activity vendors (stores, restaurants, supermarkets) with customers and delivery drivers, with activity-specific UI layouts and a verified end-to-end delivery workflow.',
      },
      angularRole: {
        ar: 'تطوير واجهة React 18 تفاعلية سريعة بـ Vite وRedux Toolkit وReact Query وTailwind CSS وFramer Motion وHeadless UI، مع خرائط React-Leaflet ونماذج React Hook Form.',
        en: 'Engineered a responsive React 18 SPA using Vite, Redux Toolkit, React Query, Tailwind CSS, Framer Motion, and Headless UI, integrated with React-Leaflet maps and React Hook Form.',
      },
      features: [
        {
          ar: 'نظام متعدد البائعين والأنشطة الديناميكية (متاجر بمقاسات وألوان، مطاعم بوقت التحضير والإضافات، فئات متداخلة، بنرات مخصصة، عروض وكوبونات خصم).',
          en: 'Multi-vendor & dynamic activity engine (stores with sizes/colors, restaurants with prep time & add-ons, nested categories, custom banners, offers & promo coupons).',
        },
        {
          ar: 'أربع لوحات تحكم مستقلة بصلاحيات RBAC: المدير، البائع، مندوب التوصيل، وواجهة العميل (سلة، مفضلة، تتبع الطلب).',
          en: 'Four dedicated RBAC portals: Admin, Vendor, Delivery Driver, and Customer storefront (cart, wishlist, live order tracking).',
        },
        {
          ar: 'مصادقة Laravel Sanctum وتحقق عبر WhatsApp OTP (Quick Connect API) لتسجيل الحسابات واستعادة كلمة المرور، مع دعم أرقام +967 وتحويل الأرقام العربية تلقائياً.',
          en: 'Laravel Sanctum authentication & WhatsApp OTP verification (Quick Connect API) for onboarding and password recovery, supporting +967 numbers and automatic Arabic-to-Western digit conversion.',
        },
        {
          ar: 'خرائط تفاعلية (Leaflet & React-Leaflet) لحساب تكلفة التوصيل تلقائياً حسب المسافة الفعلية بالكيلومتر والضرائب، وتأكيد الاستلام عبر كود تسليم من 6 أرقام (delivery_code).',
          en: 'Interactive Leaflet & React-Leaflet maps for automatic distance-based delivery fee (km) & tax calculation, plus 6-digit delivery confirmation code (delivery_code).',
        },
        {
          ar: 'نظام محادثة مدمج للتواصل المباشر بين العملاء والبائعين وإدارة المنصة.',
          en: 'Built-in real-time messaging connecting customers, vendors, and platform support.',
        },
      ],
      metrics: [
        { value: 4, label: { ar: 'لوحات تحكم RBAC', en: 'RBAC Dashboards' } },
        { value: 6, label: { ar: 'أرقام كود التسليم', en: 'Digit Delivery OTP' } },
      ],
      screenshots: [],
    },
  },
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
    topTech: ['React 18', 'TypeScript', 'ASP.NET Core 10 Web API'],
    allTech: [
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'ASP.NET Core 10 Web API',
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
        ar: 'تطوير واجهات React 18 وTypeScript تفاعلية للاستقبال، مخطط الغرف والحجوزات، لوحات التقارير، وتطبيق حراسة المسارات وفق أكثر من 50 صلاحية.',
        en: 'Built interactive React 18 & TypeScript modules for front desk, room/reservation calendars, financial dashboards, and route/UI guards enforcing 50+ permissions.',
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
