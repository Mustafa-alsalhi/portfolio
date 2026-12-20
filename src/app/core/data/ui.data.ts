import {
  ContactMessageType,
  HeroMetric,
  LocalizedText,
  NavItem,
  QuickInfoItem,
  ValuePillar,
} from '../models/portfolio.models';

export const SEO_DATA = {
  title: {
    ar: 'مصطفى محمد ياسين صالح | CodeMSA — مطور برمجيات متكامل | Full Stack React & .NET Developer',
    en: 'Mustafa Alsalhi | CodeMSA — Full Stack React & .NET Developer',
  } satisfies LocalizedText,
  description: {
    ar: 'الموقع الشخصي لمطور البرمجيات المتكامل مصطفى محمد ياسين صالح (Mustafa Alsalhi | CodeMSA) — Full Stack React & .NET Developer لبناء أنظمة إنتاجية متكاملة بـ ASP.NET Core وReact وAngular وFlutter وSQL Server.',
    en: 'Portfolio of Mustafa Mohammed Yaseen Saleh (Mustafa Alsalhi | CodeMSA) — Full Stack React & .NET Developer building end-to-end production systems with ASP.NET Core, React, Angular, Flutter, and SQL Server.',
  } satisfies LocalizedText,
};

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'hero', label: { ar: 'الرئيسية', en: 'Home' } },
  { id: 'about', label: { ar: 'عنّي', en: 'About' } },
  { id: 'projects', label: { ar: 'المشاريع', en: 'Projects' } },
  { id: 'skills', label: { ar: 'المهارات', en: 'Skills' } },
  { id: 'services', label: { ar: 'الخدمات', en: 'Services' } },
  { id: 'experience', label: { ar: 'الخبرات', en: 'Experience' } },
  { id: 'education', label: { ar: 'التعليم', en: 'Education' } },
  { id: 'contact', label: { ar: 'التواصل', en: 'Contact' } },
];

export const COMMON_UI = {
  skipToContent: {
    ar: 'تخطي إلى المحتوى الرئيسي',
    en: 'Skip to main content',
  } satisfies LocalizedText,
  brandTagline: {
    ar: 'مهندس برمجيات متكامل — React & .NET',
    en: 'Full Stack React & .NET Developer',
  } satisfies LocalizedText,
  toggleLanguage: {
    ar: 'التبديل إلى الإنجليزية',
    en: 'Switch to Arabic',
  } satisfies LocalizedText,
  languageCode: {
    ar: 'EN',
    en: 'AR',
  } satisfies LocalizedText,
  toggleThemeToLight: {
    ar: 'تفعيل الوضع الفاتح',
    en: 'Switch to light mode',
  } satisfies LocalizedText,
  toggleThemeToDark: {
    ar: 'تفعيل الوضع الداكن',
    en: 'Switch to dark mode',
  } satisfies LocalizedText,
  openMenu: {
    ar: 'فتح قائمة التنقل',
    en: 'Open navigation menu',
  } satisfies LocalizedText,
  closeMenu: {
    ar: 'إغلاق قائمة التنقل',
    en: 'Close navigation menu',
  } satisfies LocalizedText,
  downloadCv: {
    ar: 'السيرة الذاتية',
    en: 'Resume / CV',
  } satisfies LocalizedText,
  cvUnavailable: {
    ar: 'ملف السيرة الذاتية قيد التحديث حالياً',
    en: 'CV file is being updated',
  } satisfies LocalizedText,
  backToTop: {
    ar: 'العودة إلى الأعلى',
    en: 'Back to top',
  } satisfies LocalizedText,
  githubLabel: {
    ar: 'GitHub',
    en: 'GitHub',
  } satisfies LocalizedText,
  linkedinLabel: {
    ar: 'LinkedIn',
    en: 'LinkedIn',
  } satisfies LocalizedText,
  liveDemoLabel: {
    ar: 'معاينة حية',
    en: 'Live Demo',
  } satisfies LocalizedText,
  viewDetails: {
    ar: 'دراسة الحالة',
    en: 'Case Study',
  } satisfies LocalizedText,
  closeModal: {
    ar: 'إغلاق النافذة',
    en: 'Close dialog',
  } satisfies LocalizedText,
  rightsReserved: {
    ar: '© 2026 مصطفى محمد ياسين صالح — CodeMSA. جميع الحقوق محفوظة.',
    en: '© 2026 Mustafa Mohammed Yaseen Saleh — CodeMSA. All rights reserved.',
  } satisfies LocalizedText,
  builtWith: {
    ar: 'مبني بـ React 18 وTypeScript وTailwind CSS',
    en: 'Built with React 18, TypeScript & Tailwind CSS',
  } satisfies LocalizedText,
};

export const HERO_DATA = {
  availabilityBadge: {
    ar: 'متاح لفرص عمل Full Stack (React & .NET) ومشاريع تطوير الأنظمة (عن بُعد / حضورياً)',
    en: 'Available for Full Stack React & .NET roles & enterprise system projects (Remote / On-site)',
  } satisfies LocalizedText,
  greeting: {
    ar: 'مرحباً، أنا',
    en: "Hello, I'm",
  } satisfies LocalizedText,
  name: {
    ar: 'مصطفى محمد ياسين صالح',
    en: 'Mustafa Mohammed Yaseen Saleh',
  } satisfies LocalizedText,
  rolePrefix: {
    ar: 'مطور برمجيات متكامل |',
    en: '',
  } satisfies LocalizedText,
  roleKeyword: 'Full Stack React & .NET Developer',
  roleSuffix: {
    ar: 'Web, Mobile & Enterprise APIs — React · ASP.NET Core · Flutter · SQL Server',
    en: 'Web, Mobile & Enterprise APIs — React · ASP.NET Core · Flutter · SQL Server',
  } satisfies LocalizedText,
  valueStatement: {
    ar: 'أبني أنظمة مؤسسية متكاملة، ومنصات ERP ومحاسبة قيد مزدوج، وتطبيقات ويب وموبايل مرتبطة بواجهات API آمنة وفق Clean Architecture — من تحليل متطلبات العمل وحتى النشر السحابي.',
    en: 'Building end-to-end enterprise systems, ERP & double-entry accounting platforms, and web & mobile apps powered by secure Clean Architecture APIs—from business analysis to cloud deployment.',
  } satisfies LocalizedText,
  primaryCta: {
    ar: 'استعرض المشاريع',
    en: 'Explore Projects',
  } satisfies LocalizedText,
  secondaryCta: {
    ar: 'تواصل معي',
    en: 'Contact Me',
  } satisfies LocalizedText,
  archCardTitle: {
    ar: 'البنية المعمارية المعتمدة',
    en: 'Production Architecture Flow',
  } satisfies LocalizedText,
  archLayers: [
    {
      badge: 'UI',
      title: 'React 18 + TypeScript',
      subtitle: {
        ar: 'واجهات RTL/LTR سريعة ومكونات معيارية',
        en: 'Modular components & responsive RTL/LTR UI',
      } satisfies LocalizedText,
    },
    {
      badge: 'API',
      title: 'ASP.NET Core + Clean Arch',
      subtitle: {
        ar: 'منطق الأعمال، JWT، وصلاحيات متعددة الأدوار',
        en: 'Business rules, JWT auth & multi-role RBAC',
      } satisfies LocalizedText,
    },
    {
      badge: 'DATA',
      title: 'SQL Server + EF Core',
      subtitle: {
        ar: 'قيد مزدوج، تتبع FEFO، وتعدد المؤسسات',
        en: 'Double-entry ledger, FEFO & multi-tenancy',
      } satisfies LocalizedText,
    },
  ],
  metrics: [
    {
      value: 4,
      label: { ar: 'أنظمة ومنصات رئيسية', en: 'Core Systems & Platforms' },
      description: {
        ar: 'ERP، تجارة إلكترونية، وإدارة ضيافة',
        en: 'ERP, multi-vendor commerce & hospitality',
      },
    },
    {
      displayValue: { ar: 'Full Stack', en: 'Full Stack' },
      label: { ar: 'تغطية متكاملة (Full Stack)', en: 'Full Stack Delivery' },
      description: {
        ar: 'واجهات ASP.NET Core + ويب (React & Angular) + موبايل (Flutter)',
        en: 'ASP.NET Core APIs + Web (React & Angular) + Mobile (Flutter)',
      },
    },
    {
      displayValue: { ar: 'SOLID', en: 'SOLID' },
      label: { ar: 'منطق أعمال ومحاسبة', en: 'Business & Accounting Logic' },
      description: {
        ar: 'Clean Architecture & Double-Entry',
        en: 'Clean Architecture & Double-Entry',
      },
    },
    {
      displayValue: { ar: 'RTL/LTR', en: 'RTL/LTR' },
      label: { ar: 'واجهات ثنائية اللغة', en: 'Bilingual Engineering' },
      description: {
        ar: 'العربية والإنجليزية بتصميم منطقي',
        en: 'Arabic & English logical layouts',
      },
    },
  ] satisfies HeroMetric[],
};

export const ABOUT_DATA = {
  eyebrow: { ar: 'نبذة عني', en: 'About Me' } satisfies LocalizedText,
  title: {
    ar: 'مهندس برمجيات Full Stack وبناء الأنظمة المتكاملة',
    en: 'Full Stack Software Engineer & Systems Architect',
  } satisfies LocalizedText,
  subtitle: {
    ar: 'من قواعد البيانات والمنطق الخلفي إلى واجهات الويب والموبايل.',
    en: 'From relational databases and backend logic to web and mobile interfaces.',
  } satisfies LocalizedText,
  paragraphs: [
    {
      ar: 'مطور برمجيات متكامل (Full Stack React & .NET) أبني أنظمة إنتاجية شاملة تمتد من قواعد البيانات العلائقية وواجهات ASP.NET Core الآمنة، وصولاً إلى واجهات ويب عصرية بـ React (مع خبرة عملية في بناء أنظمة Angular أيضاً) وتطبيقات موبايل بـ Flutter، لمعالجة منطق أعمال معقد مثل محاسبة القيد المزدوج، وتعدد المؤسسات، وتتبع الدُفعات (FEFO)، والصلاحيات متعددة الأدوار، وحسابات التوصيل الجغرافية.',
      en: 'Full Stack React & .NET Developer building end-to-end production systems—from relational databases and secure ASP.NET Core APIs to modern React web interfaces (alongside hands-on experience delivering Angular systems) and Flutter mobile apps—handling complex business logic including double-entry accounting, multi-tenancy, FEFO batch tracking, role-based access control, and geo-based delivery workflows.',
    },
  ] satisfies LocalizedText[],
  quickInfoTitle: {
    ar: 'بيانات سريعة',
    en: 'Quick Profile',
  } satisfies LocalizedText,
  quickInfo: [
    {
      label: { ar: 'الاسم الكامل', en: 'Full Name' },
      value: { ar: 'مصطفى محمد ياسين صالح', en: 'Mustafa Mohammed Yaseen Saleh' },
    },
    {
      label: { ar: 'اللقب المهني', en: 'Brand / Handle' },
      value: { ar: 'Mustafa Alsalhi | CodeMSA', en: 'Mustafa Alsalhi | CodeMSA' },
    },
    {
      label: { ar: 'الموقع', en: 'Location' },
      value: { ar: 'اليمن', en: 'Yemen' },
    },
    {
      label: { ar: 'التخصص الأساسي', en: 'Primary Focus' },
      value: { ar: 'Full Stack React & .NET (+ Angular & Flutter)', en: 'Full Stack React & .NET (+ Angular & Flutter)' },
    },
    {
      label: { ar: 'اللغات', en: 'Languages' },
      value: { ar: 'العربية (الأم)، الإنجليزية (جيد جداً)', en: 'Arabic (Native), English (Very Good)' },
    },
    {
      label: { ar: 'الحالة', en: 'Availability' },
      value: { ar: 'متاح للعمل والمشاريع', en: 'Open to Opportunities' },
    },
  ] satisfies QuickInfoItem[],
  pillars: [
    {
      icon: 'architecture',
      title: {
        ar: 'الأنظمة المتكاملة والمعمارية الخلفية',
        en: 'End-to-End Systems & Clean Architecture',
      },
      description: {
        ar: 'تصميم أنظمة إنتاجية وفق Clean Architecture وSOLID باستخدام ASP.NET Core وقواعد البيانات العلائقية مع قواعد محاسبية ومخزنية صارمة.',
        en: 'Designing production systems with Clean Architecture & SOLID using ASP.NET Core and relational databases with strict accounting and inventory rules.',
      },
      highlights: ['ASP.NET Core', 'Clean Architecture', 'SOLID', 'Double-Entry'],
    },
    {
      icon: 'angular',
      title: {
        ar: 'واجهات ويب احترافية بـ React',
        en: 'Enterprise React Web Interfaces',
      },
      description: {
        ar: 'بناء تطبيقات ويب ولوحات تحكم عالية الأداء باستخدام React 18 وTypeScript وRedux Toolkit وReact Query مع دعم سلس للغتين (RTL/LTR).',
        en: 'Building high-performance web apps and dashboards with React 18, TypeScript, Redux Toolkit, and React Query with seamless RTL/LTR support.',
      },
      highlights: ['React 18', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS'],
    },
    {
      icon: 'layers',
      title: {
        ar: 'تطبيقات الموبايل وواجهات API',
        en: 'Flutter Mobile Apps & Unified APIs',
      },
      description: {
        ar: 'تطوير تطبيقات موبايل بـ Flutter مرتبطة بواجهات RESTful API آمنة وموثّقة بـ OpenAPI/Swagger ومتصلة بنفس قاعدة البيانات.',
        en: 'Developing Flutter mobile apps connected to secure, OpenAPI/Swagger-documented RESTful APIs sharing a unified backend and database.',
      },
      highlights: ['Flutter', 'RESTful API', 'JWT / RBAC', 'OpenAPI'],
    },
  ] satisfies ValuePillar[],
};

export const SECTION_HEADERS = {
  projects: {
    eyebrow: { ar: 'أبرز الأعمال', en: 'Featured Work' } satisfies LocalizedText,
    title: { ar: 'مشاريع وأنظمة إنتاجية', en: 'Production Systems & Platforms' } satisfies LocalizedText,
    subtitle: {
      ar: 'مجموعة من الأنظمة المتكاملة التي طورتها بـ React وASP.NET Core وLaravel وAngular لحل مشكلات أعمال حقيقية.',
      en: 'A selection of full-scale systems built with React, ASP.NET Core, Laravel, and Angular to solve real business operations.',
    } satisfies LocalizedText,
  },
  skills: {
    eyebrow: { ar: 'المهارات التقنية', en: 'Technical Stack' } satisfies LocalizedText,
    title: { ar: 'الأدوات والتقنيات المعتمدة', en: 'Technologies & Engineering Stack' } satisfies LocalizedText,
    subtitle: {
      ar: 'تخصص أساسي في واجهات React مدعوم بخبرة عملية في ASP.NET Core وLaravel وقواعد البيانات والنشر.',
      en: 'Core specialization in React frontends backed by hands-on ASP.NET Core, Laravel, database, and deployment expertise.',
    } satisfies LocalizedText,
  },
  services: {
    eyebrow: { ar: 'خدمات CodeMSA', en: 'CodeMSA Services' } satisfies LocalizedText,
    title: { ar: 'كيف أساعد فريقك أو مشروعك؟', en: 'How I Can Help Your Team' } satisfies LocalizedText,
    subtitle: {
      ar: 'حلول برمجية عملية مصممة للوضوح، القابلية للتوسع، وسهولة الصيانة.',
      en: 'Practical engineering solutions designed for clarity, scalability, and long-term maintainability.',
    } satisfies LocalizedText,
  },
  experience: {
    eyebrow: { ar: 'الخبرات والعمل الميداني', en: 'Experience & Volunteering' } satisfies LocalizedText,
    title: { ar: 'التنسيق الميداني والعمل التطوعي', en: 'Operations & Field Coordination' } satisfies LocalizedText,
    subtitle: {
      ar: 'خبرات عملية عززت مهارات التنظيم، التواصل، والعمل الجماعي تحت الضغط.',
      en: 'Hands-on experience strengthening organization, stakeholder communication, and teamwork.',
    } satisfies LocalizedText,
  },
  education: {
    eyebrow: { ar: 'المسار الأكاديمي والمهني', en: 'Education & Credentials' } satisfies LocalizedText,
    title: { ar: 'التعليم والشهادات المعتمدة', en: 'Academic Background & Certifications' } satisfies LocalizedText,
    subtitle: {
      ar: 'تعلم مستمر يجمع بين الدراسة الجامعية والشهادات التقنية والمهارات الإدارية.',
      en: 'Continuous learning spanning university studies, technical certifications, and professional skills.',
    } satisfies LocalizedText,
  },
  contact: {
    eyebrow: { ar: 'تواصل معي', en: 'Get in Touch' } satisfies LocalizedText,
    title: { ar: 'لنناقش مشروعك أو الفرصة القادمة', en: "Let's Discuss Your Next Project or Role" } satisfies LocalizedText,
    subtitle: {
      ar: 'هل لديك فرصة عمل Full Stack React & .NET أو مشروع نظام متكامل؟ دعنا نتحدث.',
      en: "Have a Full Stack React & .NET opportunity or an end-to-end system project? Let's talk.",
    } satisfies LocalizedText,
  },
};

export const PROJECT_MODAL_LABELS = {
  objective: { ar: 'هدف النظام', en: 'System Objective' } satisfies LocalizedText,
  angularRole: { ar: 'دور الواجهة الأمامية والـ UI', en: 'Frontend & UI Architecture' } satisfies LocalizedText,
  features: { ar: 'المميزات والقدرات الأساسية', en: 'Key Capabilities & Features' } satisfies LocalizedText,
  techStack: { ar: 'التقنيات المستخدمة', en: 'Technology Stack' } satisfies LocalizedText,
  screenshots: { ar: 'معاينة الشاشات', en: 'Interface Preview' } satisfies LocalizedText,
  noLiveDemo: {
    ar: 'المعاينة الحية غير مرفوعة حالياً — يمكنك استعراض الكود المصدري على GitHub.',
    en: 'Live demo is not hosted publicly yet — explore the source code on GitHub.',
  } satisfies LocalizedText,
};

export const CONTACT_DATA = {
  directTitle: { ar: 'قنوات التواصل المباشر', en: 'Direct Channels' } satisfies LocalizedText,
  directSubtitle: {
    ar: 'اختر الطريقة الأنسب للتواصل السريع أو أرسل رسالتك عبر النموذج.',
    en: 'Choose the fastest channel to reach out directly or send a message using the form.',
  } satisfies LocalizedText,
  copyEmail: { ar: 'نسخ البريد الإلكتروني', en: 'Copy Email' } satisfies LocalizedText,
  emailCopied: { ar: 'تم نسخ البريد الإلكتروني بنجاح', en: 'Email copied to clipboard' } satisfies LocalizedText,
  emailUnavailable: {
    ar: 'البريد الإلكتروني غير مهيأ بعد في الإعدادات',
    en: 'Email is not configured in site settings yet',
  } satisfies LocalizedText,
  whatsappCta: { ar: 'مراسلة عبر واتساب', en: 'Message on WhatsApp' } satisfies LocalizedText,
  mailtoCta: { ar: 'فتح تطبيق البريد', en: 'Open Mail App' } satisfies LocalizedText,
  githubCta: { ar: 'زيارة حساب GitHub', en: 'Visit GitHub Profile' } satisfies LocalizedText,
  form: {
    nameLabel: { ar: 'الاسم الكامل', en: 'Full Name' } satisfies LocalizedText,
    namePlaceholder: { ar: 'مثال: أحمد علي', en: 'e.g. Alex Morgan' } satisfies LocalizedText,
    emailLabel: { ar: 'البريد الإلكتروني', en: 'Email Address' } satisfies LocalizedText,
    emailPlaceholder: { ar: 'name@company.com', en: 'name@company.com' } satisfies LocalizedText,
    typeLabel: { ar: 'نوع الطلب', en: 'Inquiry Type' } satisfies LocalizedText,
    messageLabel: { ar: 'تفاصيل الرسالة', en: 'Message Details' } satisfies LocalizedText,
    messagePlaceholder: {
      ar: 'اكتب نبذة مختصرة عن الفرصة الوظيفية أو متطلبات المشروع...',
      en: 'Share a brief overview of the role, project scope, or timeline...',
    } satisfies LocalizedText,
    submit: { ar: 'إرسال الرسالة', en: 'Send Message' } satisfies LocalizedText,
    submitting: { ar: 'جاري الإرسال...', en: 'Sending...' } satisfies LocalizedText,
  },
  inquiryTypes: [
    { value: 'job' as ContactMessageType, label: { ar: 'فرصة وظيفية (Full Stack React & .NET)', en: 'Job Opportunity (Full Stack React & .NET)' } },
    { value: 'freelance' as ContactMessageType, label: { ar: 'تطوير نظام متكامل (مشروع)', en: 'End-to-End System Project' } },
    { value: 'consultation' as ContactMessageType, label: { ar: 'استشارة تقنية أو تعاون', en: 'Technical Consultation / Collaboration' } },
  ],
  validation: {
    nameRequired: { ar: 'يرجى إدخال الاسم.', en: 'Please enter your name.' } satisfies LocalizedText,
    nameMin: { ar: 'الاسم يجب أن يكون حرفين على الأقل.', en: 'Name must be at least 2 characters.' } satisfies LocalizedText,
    emailRequired: { ar: 'يرجى إدخال البريد الإلكتروني.', en: 'Please enter your email address.' } satisfies LocalizedText,
    emailInvalid: { ar: 'صيغة البريد الإلكتروني غير صحيحة.', en: 'Please enter a valid email address.' } satisfies LocalizedText,
    messageRequired: { ar: 'يرجى كتابة تفاصيل الرسالة.', en: 'Please write your message.' } satisfies LocalizedText,
    messageMin: { ar: 'الرسالة قصيرة جداً (15 حرفاً على الأقل).', en: 'Message is too short (minimum 15 characters).' } satisfies LocalizedText,
  },
  feedback: {
    sentSuccess: {
      ar: 'تم استلام رسالتك بنجاح! سأتواصل معك في أقرب وقت.',
      en: 'Your message has been sent successfully! I will get back to you soon.',
    } satisfies LocalizedText,
    fallbackNotice: {
      ar: 'نقطة الإرسال المباشر غير مفعّلة في الإعدادات بعد — استخدم زر البريد أو واتساب الجاهز أدناه لإرسال رسالتك المنسّقة فوراً.',
      en: 'Direct form endpoint is not configured yet — use the pre-filled Email or WhatsApp button below to send your message immediately.',
    } satisfies LocalizedText,
    sentError: {
      ar: 'تعذر الإرسال عبر الخادم حالياً. يمكنك استخدام البريد أو واتساب مباشرة.',
      en: 'Could not reach the mail server right now. Please use direct email or WhatsApp.',
    } satisfies LocalizedText,
  },
};

export const NOT_FOUND_DATA = {
  code: '404',
  title: {
    ar: 'الصفحة غير موجودة',
    en: 'Page Not Found',
  } satisfies LocalizedText,
  description: {
    ar: 'عذراً، الرابط الذي تحاول الوصول إليه غير متاح أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية لاستعراض المشاريع والمهارات.',
    en: 'Sorry, the page you are looking for does not exist or has been moved. Return to the home page to explore projects and skills.',
  } satisfies LocalizedText,
  backHome: {
    ar: 'العودة للرئيسية',
    en: 'Back to Home',
  } satisfies LocalizedText,
};
