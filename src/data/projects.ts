export type ProjectCategory = 'C# / .NET' | 'Python / Full-Stack' | 'Angular' | 'Java' | 'Web';

export interface Project {
  id: number;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  language: string;
  category: ProjectCategory;
  githubUrl: string;
  liveUrl?: string;
  tags: string[];
  color: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 0,
    name: "Marsa — Clinic Management Platform",
    nameAr: "مرساة — منصة إدارة العيادة النفسية",
    description:
      "A secure, Arabic-first psychiatric clinic management platform with patient & session workflows, staff access controls, Flutter tablet handwritten clinical notes, Next.js web portal, and a FastAPI + PostgreSQL + Redis backend.",
    descriptionAr:
      "منصة آمنة باللغة العربية لإدارة عيادة نفسية تتضمن سير عمل المرضى والجلسات، صلاحيات الطاقم، تدوين الملاحظات السريرية بخط اليد عبر تطبيق Flutter للتابلت، بوابة Next.js، وخادم FastAPI وPostgreSQL وRedis.",
    language: "Python / Next.js / Flutter",
    category: "Python / Full-Stack",
    githubUrl: "https://github.com/KierllosMedhat/Marsa",
    liveUrl: "https://marsa-clinic-xi.vercel.app",
    tags: ["FastAPI", "Next.js", "Flutter", "PostgreSQL", "Redis", "Docker"],
    color: "blue",
    featured: true,
  },
  {
    id: 8,
    name: "Full-Stack .NET & Angular Curriculum",
    nameAr: "منهج تطوير الويب المتكامل (.NET و Angular)",
    description:
      "Comprehensive 54-lecture (144-hour) Full-Stack Web Development curriculum engineered for Angular & ASP.NET Core — covering frontend fundamentals, MSSQL, C#, CQRS, MediatR, and DevOps.",
    descriptionAr:
      "منهج شامل من 54 محاضرة (144 ساعة) لتطوير الويب المتكامل بـ Angular وASP.NET Core، يغطي الواجهات، قواعد البيانات MSSQL، C#، Clean Architecture وDevOps.",
    language: "C# / Angular / T-SQL",
    category: "C# / .NET",
    githubUrl: "https://github.com/KierllosMedhat/course-data",
    liveUrl: "https://full-stack-course-seven.vercel.app/",
    tags: ["ASP.NET Core", "Angular", "SQL Server", "Docker"],
    color: "purple",
  },
  {
    id: 3,
    name: "FakeBook",
    nameAr: "FakeBook — منصة تواصل اجتماعي",
    description:
      "A full-featured social media platform built with Angular, TypeScript & Tailwind CSS. Features user authentication, profiles, posts, comments, and dynamic interactions.",
    descriptionAr:
      "منصة تواصل اجتماعي مطوّرة باستخدام Angular وTypeScript وTailwind CSS، تتضمن حسابات المستخدمين، المنشورات، والتفاعلات الديناميكية.",
    language: "Angular / TypeScript",
    category: "Angular",
    githubUrl: "https://github.com/KierllosMedhat/fake-book",
    liveUrl: "https://fake-book.vercel.app",
    tags: ["Angular", "TypeScript", "Tailwind CSS", "REST API"],
    color: "blue",
    featured: true,
  },
  {
    id: 5,
    name: "Python 101",
    nameAr: "Python 101 — تعليم بايثون للنشء",
    description:
      "Interactive Angular learning interface for kids & teens with lesson routes and JSON-based exercises, integrating Ace Editor and Pyodide to execute Python code directly in the browser and display live output.",
    descriptionAr:
      "منصة تعليمية تفاعلية مبنية بـ Angular لتعليم أساسيات Python مع مسارات دروس وتمارين JSON، ودمج محرر Ace وPyodide لتشغيل كود Python مباشرة في المتصفح وعرض النتائج.",
    language: "Angular / TypeScript",
    category: "Angular",
    githubUrl: "https://github.com/KierllosMedhat/python101",
    liveUrl: "https://python101-nu.vercel.app",
    tags: ["Angular", "TypeScript", "Pyodide", "Ace Editor"],
    color: "yellow",
  },
  {
    id: 9,
    name: "Imago Dei 2026",
    nameAr: "Imago Dei 2026 — موقع تفاعلي للذكريات",
    description:
      "Arabic-first RTL interactive memory collection and event website featuring refined typography, curated photo galleries, and responsive animations.",
    descriptionAr:
      "موقع عربي تفاعلي لجمع الذكريات وتوثيق فعالية حفلة الوعد الكشفية 2026 بتصميم عربي متجاوب ومعرض صور أنيق.",
    language: "HTML / CSS / JS",
    category: "Web",
    githubUrl: "https://github.com/KierllosMedhat/imago-di-2026",
    liveUrl: "https://imago-di-2026.vercel.app",
    tags: ["HTML5", "CSS3", "JavaScript", "Arabic RTL"],
    color: "green",
  },
  {
    id: 1,
    name: "MediSecure",
    nameAr: "MediSecure — نظام السجلات الطبية الآمن",
    description:
      "PDPL-compliant healthcare platform built with React 19, Django REST Framework, and PostgreSQL. Built staff-management, appointment availability & conflict validation, notifications, audit-log modules, and shared UI layouts.",
    descriptionAr:
      "منصة رعاية صحية آمنة متوافقة مع PDPL باستخدام React 19 وDjango REST Framework وPostgreSQL. طوّرت وحدات إدارة الموظفين، التحقق من توافر وتعارض المواعيد، الإشعارات، سجل التدقيق، والمكونات المشتركة.",
    language: "Python / React / Django",
    category: "Python / Full-Stack",
    githubUrl: "https://github.com/KierllosMedhat/MediSecure",
    tags: ["Django REST", "React 19", "PostgreSQL", "JWT Auth", "Python"],
    color: "green",
    featured: true,
  },
  {
    id: 2,
    name: "Samaritan",
    nameAr: "Samaritan — نظام إدارة الجمعيات الخيرية",
    description:
      "Backend API for managing charity operations and patient assistance workflows. Built with ASP.NET Core Web API, Repository Pattern, EF Core, and SQL Server with role-based JWT security (Admin / Subleader / Dialler).",
    descriptionAr:
      "واجهة برمجية خلفية لإدارة عمليات الجمعيات الخيرية وطلبات مساعدة المرضى باستخدام ASP.NET Core Web API وRepository Pattern وEF Core وSQL Server مع أمان JWT وصلاحيات متعددة.",
    language: "C# / ASP.NET Core",
    category: "C# / .NET",
    githubUrl: "https://github.com/KierllosMedhat/Samaritan",
    tags: ["ASP.NET Core", "C#", "SQL Server", "EF Core", "JWT Auth"],
    color: "green",
    featured: true,
  },
  {
    id: 4,
    name: "Blood Donation Platform",
    nameAr: "منصة إدارة التبرع بالدم",
    description:
      "Blood Donation Management Platform built with ASP.NET Core MVC, EF Core, and SQL Server. Features donor, patient, and hospital models, blood-type & location searches, donation-request workflows, and administrative views.",
    descriptionAr:
      "منصة إدارة التبرع بالدم مبنية بـ ASP.NET Core MVC وEF Core وSQL Server، تتضمن نماذج المتبرعين والمرضى والمستشفيات، البحث بفصيلة الدم والموقع، طلبات التبرع، ولوحات الإدارة.",
    language: "C# / ASP.NET MVC",
    category: "C# / .NET",
    githubUrl: "https://github.com/KierllosMedhat/Blood-Donation-Website",
    tags: ["ASP.NET MVC", "C#", "EF Core", "SQL Server"],
    color: "red",
    featured: true,
  },
  {
    id: 6,
    name: "E-Commerce Application",
    nameAr: "تطبيق التجارة الإلكترونية",
    description:
      "A modern e-commerce web application built with Angular, TypeScript & Tailwind CSS featuring product browsing, category filters, cart management, and checkout flow.",
    descriptionAr:
      "تطبيق تجارة إلكترونية حديث مبني بـ Angular وTypeScript وTailwind CSS يتضمن عرض المنتجات، الفلاتر، إدارة السلة، وإتمام الطلبات.",
    language: "Angular / TypeScript",
    category: "Angular",
    githubUrl: "https://github.com/KierllosMedhat/e-commerce-application",
    tags: ["Angular", "TypeScript", "Tailwind CSS", "RxJS"],
    color: "blue",
  },
  {
    id: 7,
    name: "Order Management System",
    nameAr: "نظام إدارة الطلبات (API)",
    description:
      "Enterprise-style Order Management System REST API built with ASP.NET Core following Clean Architecture and 3-Tier Repository Pattern with JWT auth and role-based access control.",
    descriptionAr:
      "واجهة REST API لإدارة الطلبات والعملاء والمنتجات مبنية بـ ASP.NET Core وفق Clean Architecture وRepository Pattern مع مصادقة JWT وصلاحيات الأدوار.",
    language: "C# / ASP.NET Core",
    category: "C# / .NET",
    githubUrl: "https://github.com/KierllosMedhat/Order-Management-System",
    tags: ["ASP.NET Core", "C#", "SQL Server", "Clean Architecture"],
    color: "yellow",
  },
  {
    id: 10,
    name: "Adasa Blog",
    nameAr: "مدونة عدسة للمصورين",
    description:
      "A photography-focused blog application developed with Angular 20 and TypeScript, featuring curated photography articles, categories, and a clean editorial layout.",
    descriptionAr:
      "منصة مدونة مخصصة للمصورين مطوّرة بـ Angular 20 وTypeScript لعرض المقالات والتصنيفات بتصميم تحريري أنيق.",
    language: "Angular / TypeScript",
    category: "Angular",
    githubUrl: "https://github.com/KierllosMedhat/adasa-blog",
    tags: ["Angular", "TypeScript", "CSS3", "HTML5"],
    color: "red",
  },
  {
    id: 11,
    name: "Social Application",
    nameAr: "تطبيق تواصل اجتماعي (JavaFX)",
    description:
      "A JavaFX-based social media desktop application with user authentication, friend connections, and message sharing built with clean object-oriented design.",
    descriptionAr:
      "تطبيق سطح مكتب للتواصل الاجتماعي مبني بـ Java وJavaFX يتضمن تسجيل الدخول، إدارة الأصدقاء، ومشاركة الرسائل.",
    language: "Java / JavaFX",
    category: "Java",
    githubUrl: "https://github.com/KierllosMedhat/social-application",
    tags: ["Java", "JavaFX", "OOP", "Desktop App"],
    color: "purple",
  },
  {
    id: 12,
    name: "Elite Homes",
    nameAr: "Elite Homes — منصة العقارات",
    description:
      "Real estate discovery platform showcasing properties in prime locations — from modern condos to luxury estates with responsive UI.",
    descriptionAr:
      "منصة استعراض عقارات لعرض الشقق الحديثة والوحدات الفاخرة في أبرز المواقع بواجهة مستخدم متجاوبة.",
    language: "HTML / CSS / JS",
    category: "Web",
    githubUrl: "https://github.com/KierllosMedhat/elite-homes",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    color: "blue",
  },
  {
    id: 13,
    name: "Mudabbir Finance",
    nameAr: "مدبّر — لوحة إدارة المصاريف الشخصية",
    description:
      "A personal finance management dashboard helping users track income, expenses, and budgets for smarter financial decisions.",
    descriptionAr:
      "لوحة تحكم لإدارة المصاريف الشخصية تساعد المستخدمين على تتبع الدخل والنفقات والميزانيات بوضوح.",
    language: "HTML / CSS",
    category: "Web",
    githubUrl: "https://github.com/KierllosMedhat/mudabbir",
    tags: ["HTML5", "CSS3", "Dashboard UI"],
    color: "yellow",
  },
  {
    id: 14,
    name: "Kanban Board",
    nameAr: "لوحة كانبان لإدارة المهام",
    description:
      "A project management Kanban board with drag-and-drop task organization across customizable workflow columns.",
    descriptionAr:
      "لوحة كانبان لإدارة المشاريع والمهام تدعم السحب والإفلات وتنظيم سير العمل عبر أعمدة قابلة للتخصيص.",
    language: "CSS / JS",
    category: "Web",
    githubUrl: "https://github.com/KierllosMedhat/kanban-board",
    tags: ["HTML5", "CSS3", "JavaScript", "Drag & Drop"],
    color: "red",
  },
];

export const projectCategories: ('All' | 'Live Demos' | ProjectCategory)[] = [
  'All',
  'Live Demos',
  'Python / Full-Stack',
  'C# / .NET',
  'Angular',
  'Java',
  'Web',
];
