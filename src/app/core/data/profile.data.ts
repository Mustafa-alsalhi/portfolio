import {
  CertificateGroup,
  EducationEntry,
  EducationTab,
  ExperienceItem,
  ServiceItem,
  SkillCategory,
} from '../models/portfolio.models';

export const SKILLS_DATA: readonly SkillCategory[] = [
  {
    id: 'frontend-mobile',
    icon: 'frontend',
    featured: true,
    title: {
      ar: 'الواجهات الأمامية والموبايل',
      en: 'Frontend & Mobile Engineering',
    },
    subtitle: {
      ar: 'تخصص أساسي في React لبناء واجهات ويب قابلة للتوسيع وتطبيقات Flutter',
      en: 'Primary React web specialization alongside cross-platform Flutter mobile UI',
    },
    skills: [
      {
        name: 'React 18',
        featured: true,
        note: { ar: 'التخصص الأساسي للويب', en: 'Primary Web Framework' },
      },
      {
        name: 'Redux Toolkit & React Query',
        featured: true,
        note: { ar: 'إدارة الحالة والبيانات', en: 'State & Server Cache' },
      },
      { name: 'TypeScript', featured: true },
      { name: 'Tailwind CSS', featured: true },
      { name: 'Vite & React Router' },
      { name: 'Bootstrap' },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'DOM' },
      { name: 'Responsive Web Design' },
      { name: 'Flutter' },
      {
        name: 'Angular (18 / 21)',
        note: { ar: 'خبرة عملية مساندة', en: 'Supporting Experience' },
      },
      { name: 'Angular Material' },
    ],
  },
  {
    id: 'backend-architecture',
    icon: 'backend',
    title: {
      ar: 'الواجهات الخلفية والمعمارية',
      en: 'Backend & Architecture',
    },
    subtitle: {
      ar: 'تصميم APIs موثوقة ومنطق أعمال نظيف قابل للاختبار',
      en: 'Reliable APIs and clean, testable business logic',
    },
    skills: [
      { name: 'ASP.NET Core', featured: true },
      { name: 'Laravel' },
      { name: 'RESTful API' },
      { name: 'LINQ' },
      { name: 'Entity Framework Core' },
      { name: 'Database Migrations' },
      { name: 'JWT' },
      { name: 'Authentication & Authorization' },
      { name: 'CORS' },
      { name: 'Middleware' },
      { name: 'Dependency Injection' },
      { name: 'Clean Architecture', featured: true },
      { name: 'SOLID Principles' },
      { name: 'xUnit' },
    ],
  },
  {
    id: 'languages',
    icon: 'code',
    title: {
      ar: 'لغات البرمجة',
      en: 'Programming Languages',
    },
    subtitle: {
      ar: 'تنوع لغوي يغطي الواجهات والخوادم والبيانات والسكربتات',
      en: 'Multi-language fluency across UI, backend services, and queries',
    },
    skills: [
      { name: 'TypeScript', featured: true },
      { name: 'C#' },
      { name: 'JavaScript' },
      { name: 'PHP' },
      { name: 'Python' },
      { name: 'SQL' },
    ],
  },
  {
    id: 'databases',
    icon: 'database',
    title: {
      ar: 'قواعد البيانات',
      en: 'Databases',
    },
    subtitle: {
      ar: 'تصميم المخططات العلائقية والفهرسة واستعلامات التقارير المالية',
      en: 'Relational schema design, indexing, and financial reporting queries',
    },
    skills: [
      { name: 'SQL Server', featured: true },
      { name: 'MySQL' },
      { name: 'PostgreSQL' },
    ],
  },
  {
    id: 'tools-deploy-maps',
    icon: 'tools',
    title: {
      ar: 'الأدوات والنشر والخرائط',
      en: 'Tools, Cloud & Maps',
    },
    subtitle: {
      ar: 'بيئات التطوير، توثيق الواجهات، الحاويات، والخرائط التفاعلية',
      en: 'IDEs, API documentation, containerization, cloud hosting, and maps',
    },
    skills: [
      { name: 'Visual Studio' },
      { name: 'VS Code' },
      { name: 'Cursor' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Postman' },
      { name: 'OpenAPI / Swagger' },
      { name: 'Docker' },
      { name: 'Railway' },
      { name: 'Leaflet' },
      { name: 'Google Maps' },
    ],
  },
  {
    id: 'systems-docs',
    icon: 'system',
    title: {
      ar: 'الأنظمة والتوثيق',
      en: 'Operating Systems & Office',
    },
    subtitle: {
      ar: 'إدارة البيئات اليومية وتوثيق العمليات والمخططات الهندسية',
      en: 'Cross-OS fluency and structured system documentation',
    },
    skills: [
      { name: 'Windows 11' },
      { name: 'Ubuntu' },
      { name: 'Kali Linux' },
      { name: 'macOS' },
      { name: 'Microsoft Word' },
      { name: 'Microsoft Excel' },
      { name: 'PowerPoint' },
      { name: 'Microsoft Visio' },
    ],
  },
];

export const SERVICES_DATA: readonly ServiceItem[] = [
  {
    id: 'erp-fullstack',
    icon: 'erp',
    title: {
      ar: 'الأنظمة المتكاملة والمعمارية الخلفية',
      en: 'Integrated ERP & Backend Architecture',
    },
    description: {
      ar: 'بناء أنظمة أعمال متكاملة (ASP.NET Core + Angular + SQL Server) تشمل المحاسبة بالقيد المزدوج، المخازن، الصلاحيات متعددة الأدوار، وتعدد المؤسسات.',
      en: 'End-to-end business platforms (ASP.NET Core + Angular + SQL Server) covering double-entry accounting, inventory control, multi-role RBAC, and multi-tenancy.',
    },
    deliverables: [
      { ar: 'معمارية Clean Architecture وSOLID قابلة للتوسع', en: 'Scalable Clean Architecture & SOLID backend' },
      { ar: 'تقارير مالية وقواعد محاسبية ومخزنية دقيقة', en: 'Accurate financial ledgers & inventory rules (FEFO)' },
      { ar: 'تصميم قواعد بيانات SQL Server / MySQL موثوق', en: 'Reliable SQL Server / MySQL relational modeling' },
    ],
  },
  {
    id: 'react-frontend',
    icon: 'angular',
    title: {
      ar: 'واجهات الويب الاحترافية بـ React',
      en: 'Enterprise React Web Interfaces',
    },
    description: {
      ar: 'تصميم وبناء لوحات التحكم ومنصات SaaS وERP بـ React 18 وTypeScript وRedux Toolkit، مع دعم كامل للغتين (RTL/LTR)، إمكانية الوصول (a11y)، وأداء سلس.',
      en: 'Architecting and building SaaS/ERP dashboards and interactive web apps with React 18, TypeScript & Redux Toolkit, full RTL/LTR support, accessibility, and smooth performance.',
    },
    deliverables: [
      { ar: 'مكونات معيارية وإدارة حالة بـ Redux Toolkit وReact Query', en: 'Modular components with Redux Toolkit & React Query' },
      { ar: 'دعم ثنائي اللغة RTL/LTR بدون كسر للتخطيط', en: 'Native bilingual RTL/LTR logical layouts' },
      { ar: 'نماذج تفاعلية معقدة وإدارة صلاحيات UI', en: 'Complex forms & role-based UI guards' },
    ],
  },
  {
    id: 'mobile-apis',
    icon: 'mobile',
    title: {
      ar: 'تطبيقات الموبايل (Flutter) وواجهات API',
      en: 'Flutter Mobile Apps & Documented APIs',
    },
    description: {
      ar: 'تطوير تطبيقات موبايل بـ Flutter مرتبطة بواجهات RESTful API آمنة وموثّقة بـ OpenAPI/Swagger للربط السلس مع تطبيقات الويب.',
      en: 'Building Flutter mobile applications backed by secure, OpenAPI/Swagger-documented RESTful APIs unified with web platforms.',
    },
    deliverables: [
      { ar: 'تطبيقات Flutter متصلة بنفس قاعدة البيانات والـ API', en: 'Flutter apps sharing unified backend & database' },
      { ar: 'توثيق احترافي عبر OpenAPI / Swagger وPostman', en: 'Clean API contracts with OpenAPI / Swagger' },
      { ar: 'تأمين الاتصالات بـ JWT ومراقبة الصلاحيات', en: 'JWT authentication & role-scoped endpoints' },
    ],
  },
];

export const EXPERIENCE_DATA: readonly ExperienceItem[] = [
  {
    id: 'arf-foundation',
    role: {
      ar: 'منسق فعاليات وعمليات (متطوع)',
      en: 'Events & Operations Coordinator (Volunteer)',
    },
    organization: {
      ar: 'مؤسسة أرف للتنمية',
      en: 'Arf Foundation for Development',
    },
    period: {
      ar: 'أكتوبر 2025 – ديسمبر 2025',
      en: 'Oct 2025 – Dec 2025',
    },
    type: {
      ar: 'عمل تطوعي وتنسيق',
      en: 'Volunteering & Coordination',
    },
    summary: {
      ar: 'تنسيق الجوانب التنظيمية واللوجستية للفعاليات، استقبال المستفيدين، وضمان دقة التوثيق الإداري للأنشطة.',
      en: 'Coordinated event logistics and operational readiness, welcomed beneficiaries, and managed structured activity documentation.',
    },
    responsibilities: [
      { ar: 'تنظيم الفعاليات وتنسيق جداول التنفيذ الميداني.', en: 'Organized events and coordinated on-site execution schedules.' },
      { ar: 'استقبال المستفيدين وتسهيل إجراءات التسجيل والتوجيه.', en: 'Welcomed beneficiaries and streamlined registration and guidance.' },
      { ar: 'إدارة توثيق الأنشطة وإعداد تقارير المتابعة.', en: 'Managed activity documentation and follow-up reporting.' },
    ],
  },
  {
    id: 'humanitarian-field',
    role: {
      ar: 'مساعد ميداني',
      en: 'Field Assistant',
    },
    organization: {
      ar: 'منظمة إنسانية',
      en: 'Humanitarian Organization',
    },
    period: {
      ar: 'يونيو 2023 – أغسطس 2023',
      en: 'Jun 2023 – Aug 2023',
    },
    type: {
      ar: 'عمل ميداني',
      en: 'Field Operations',
    },
    summary: {
      ar: 'المشاركة في جمع البيانات الميدانية بدقة، تسجيل بيانات المستفيدين، وتنسيق المهام اليومية مع الفريق الميداني.',
      en: 'Collected accurate field data, registered beneficiary records, and coordinated daily tasks with the field team.',
    },
    responsibilities: [
      { ar: 'جمع البيانات الميدانية والتحقق من اكتمالها ودقتها.', en: 'Collected field data and verified record completeness and accuracy.' },
      { ar: 'تسجيل بيانات المستفيدين وتحديث السجلات المنظمة.', en: 'Registered beneficiary information and maintained structured logs.' },
      { ar: 'تنسيق المهام الميدانية والتعاون المباشر مع أعضاء الفريق.', en: 'Coordinated field tasks in close collaboration with team members.' },
    ],
  },
];

export const EDUCATION_TABS: readonly EducationTab[] = [
  { id: 'education', label: { ar: 'التعليم والدبلومات', en: 'Education & Diplomas' } },
  { id: 'tech-certs', label: { ar: 'الشهادات التقنية والـ AI', en: 'Tech & AI Certifications' } },
  { id: 'professional', label: { ar: 'تطوير الذات (إدراك)', en: 'Professional Skills (Edraak)' } },
];

export const EDUCATION_ENTRIES: readonly EducationEntry[] = [
  {
    id: 'taiz-bsc',
    degree: {
      ar: 'بكالوريوس تقنية معلومات',
      en: 'B.Sc. in Information Technology',
    },
    institution: {
      ar: 'كلية الحاسبات وتقنية المعلومات — جامعة تعز (فرع التربة)',
      en: 'Faculty of Computing & Information Technology — Taiz University (Al-Turba Branch)',
    },
    period: {
      ar: 'التخرج المتوقع: 2026–2027',
      en: 'Expected Graduation: 2026–2027',
    },
    highlight: {
      ar: 'التركيز على هندسة البرمجيات، قواعد البيانات، وبناء الأنظمة الإنتاجية.',
      en: 'Focused on software engineering, databases, and production system architecture.',
    },
  },
  {
    id: 'genius-english',
    degree: {
      ar: 'دبلوم دراسات تقنية في اللغة الإنجليزية',
      en: 'Technical Studies Diploma in English Language',
    },
    institution: {
      ar: 'معهد جينياس للتدريب والتأهيل',
      en: 'Genius Institute for Training & Rehabilitation',
    },
    period: {
      ar: '2021–2022',
      en: '2021–2022',
    },
  },
  {
    id: 'newskills-icdl',
    degree: {
      ar: 'دبلوم دراسات تقنية ورخصة دولية',
      en: 'Technical Studies Diploma & International License',
    },
    institution: {
      ar: 'معهد نيوسكلز',
      en: 'NewSkills Institute',
    },
    period: {
      ar: 'نوفمبر 2021 – فبراير 2022',
      en: 'Nov 2021 – Feb 2022',
    },
  },
];

export const TECH_CERTIFICATIONS: readonly CertificateGroup[] = [
  {
    id: 'cisco',
    issuer: { ar: 'Cisco', en: 'Cisco' },
    program: { ar: 'مسارات البرمجة والشبكات والأمن والذكاء الاصطناعي', en: 'Programming, Networking, Security & AI' },
    items: [
      { ar: 'برمجة Python', en: 'Python Programming' },
      { ar: 'مقدمة في الأمن السيبراني', en: 'Introduction to Cybersecurity' },
      { ar: 'أساسيات الشبكات', en: 'Networking Essentials / Basics' },
      { ar: 'مقدمة في إنترنت الأشياء (IoT)', en: 'Introduction to IoT' },
      { ar: 'Kali Linux', en: 'Kali Linux' },
      { ar: 'مقدمة في الذكاء الاصطناعي', en: 'Introduction to Artificial Intelligence' },
    ],
  },
  {
    id: 'dubai-ai',
    issuer: {
      ar: 'مركز دبي لاستخدامات الذكاء الاصطناعي',
      en: 'Dubai Center for Artificial Intelligence',
    },
    program: {
      ar: 'برنامج "مليون خبير في الأوامر التوجيهية" (One Million Prompters)',
      en: 'One Million Prompters Program',
    },
    items: [
      { ar: 'الذكاء الاصطناعي التطبيقي', en: 'Applied Artificial Intelligence' },
      { ar: 'هندسة الأوامر التوجيهية (Prompt Engineering)', en: 'Prompt Engineering' },
      { ar: 'الإنتاجية الرقمية المدعومة بالذكاء الاصطناعي', en: 'AI-Powered Digital Productivity' },
    ],
  },
  {
    id: 'newskills-se',
    issuer: { ar: 'معهد نيوسكلز', en: 'NewSkills Institute' },
    items: [{ ar: 'شهادة هندسة البرمجيات', en: 'Software Engineering Certificate' }],
  },
  {
    id: 'mind-luster',
    issuer: { ar: 'Mind Luster', en: 'Mind Luster' },
    items: [
      { ar: 'تطوير الواجهات الأمامية والخلفية (Frontend & Backend)', en: 'Frontend & Backend Development' },
      { ar: 'تطوير التطبيقات', en: 'Application Development' },
      { ar: 'ربط قواعد بيانات Java مع MySQL باستخدام JDBC', en: 'Connecting Java Databases with MySQL using JDBC' },
    ],
  },
];

export const PROFESSIONAL_CERTIFICATIONS: readonly CertificateGroup[] = [
  {
    id: 'edraak',
    issuer: { ar: 'منصة إدراك', en: 'Edraak Platform' },
    program: {
      ar: 'تطوير الذات والمهارات المهنية والإدارية',
      en: 'Personal Development & Professional Management Skills',
    },
    items: [
      { ar: 'الإنجليزية للتواصل في بيئة العمل', en: 'English for Workplace Communication' },
      { ar: 'مهارات المحادثة الإنجليزية 1', en: 'English Conversation Skills 1' },
      { ar: 'علم البيانات وتعلم الآلة', en: 'Data Science & Machine Learning' },
      { ar: 'مهارات التفويض والتدريب الإداري', en: 'Delegation & Management Coaching Skills' },
      { ar: 'اتخاذ القرارات التجارية', en: 'Business Decision Making' },
      { ar: 'مبادئ إدارة الموارد البشرية', en: 'Principles of Human Resource Management' },
      { ar: 'نجاح العمل التعاوني', en: 'Collaborative Teamwork Success' },
      { ar: 'كتابة التقارير', en: 'Report Writing' },
    ],
  },
];
