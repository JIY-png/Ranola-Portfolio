export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "Facebook";
  href: string;
  handle: string;
}

export interface ProjectDeliverable {
  id: string;
  title: string;
  category: string;
  description: string;
  href: string;
  linkLabel: string;
  icon: "code" | "globe" | "network";
}

export interface GalleryProject {
  id: string;
  title: string;
  category: "Mobile" | "Web" | "Data & Systems";
  image: string;
  description: string;
  techStack: string[];
  role: string;
  problem: string;
  solution: string;
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface TimelineItem {
  id: string;
  type: "Education" | "Experience" | "Certification";
  period: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
}

export const PORTFOLIO_INFO = {
  name: "Jay Ralph T. Rañola",
  shortBrand: "Portfolio",
  program: "Bachelor of Science in Information Technology",
  school: "Davao del Norte State College (DNSC)",
  email: "ranola.jayralph@dnsc.edu.ph",
  cvUrl: "/Jay-Ralph-Ranola-CV.pdf",
  roles: ["Student", "Developer", "Learner", "Designer"],
  socials: [
    {
      name: "GitHub",
      href: "https://github.com/JIY-png",
      handle: "@JIY-png",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/jay-ralph-ra%C3%B1ola-451a27369/",
      handle: "Jay Ralph Rañola",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/jay.ralph.0807/",
      handle: "jay.ralph.0807",
    },
  ] as SocialLink[],
  bio: [
    "I am an Information Technology student with a strong academic foundation and a deep interest in programming, technology, and analytical problem-solving. Throughout my studies, I have cultivated the ability to bridge technical implementation with strategic business objectives, enabling me to approach system development with both efficiency and purpose. I am particularly focused on designing and developing scalable, reliable software solutions that address real-world challenges.",
    "I remain committed to continuous professional growth by advancing my knowledge of modern development frameworks and responsive design principles. With a dedication to excellence and innovation, I aim to contribute meaningfully to the technology sector and pursue a career that delivers impactful and sustainable solutions.",
  ],
  skills: [
    "Full-Stack Web Development",
    "Laravel & PHP Development",
    "JavaScript & Dynamic Interfaces",
    "Next.js & React",
    "Database Design (MySQL)",
    "System Analysis & Design",
    "RESTful API Integration",
    "Responsive UI/UX Design",
    "Version Control (Git)",
    "Software Development Life Cycle",
  ],
  web3formsKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY ||
    "ee447968-23d7-4bd7-825f-3a5e5ce16b43",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "dnsc-bsit",
    type: "Education",
    period: "Present",
    title: "Bachelor of Science in Information Technology",
    organization: "Davao del Norte State College (DNSC)",
    description:
      "Pursuing a comprehensive BSIT curriculum focused on full-stack software engineering, database architecture, networking, and applied machine learning.",
    highlights: [
      "Full-Stack Web Development & RESTful API Integration",
      "Database Management Systems (MySQL) & System Analysis",
      "Object-Oriented Programming, Mobile Dev & ML Workflows",
    ],
  },
  {
    id: "campus-systems",
    type: "Experience",
    period: "Academic Projects",
    title: "Full-Stack & Mobile Student Developer",
    organization: "Campus & Community Software Initiatives",
    description:
      "Designed and built end-to-end web and mobile solutions addressing real campus workflows—from student government service delivery to AVR room reservation analytics.",
    highlights: [
      "Built Syncra for Integrated IC-LSG student services",
      "Developed Libra Tech smart AVR booking & analytics system",
      "Created PawsPect ML-powered dog breed classification mobile app",
    ],
  },
  {
    id: "networking-ml-archive",
    type: "Certification",
    period: "Coursework & Labs",
    title: "Networking, Data Science & Web Engineering Labs",
    organization: "Cisco Packet Tracer & Google Colab Archives",
    description:
      "Completed hands-on laboratory tracks covering enterprise LAN topology design, routing/security protocols, and Python-based machine learning preprocessing pipelines.",
    highlights: [
      "LAN topology design, VLANs, and network security in Cisco Packet Tracer",
      "Data preprocessing, regression modeling, and visualization in Python",
      "Modern responsive UI/UX and version control with Git & GitHub",
    ],
  },
];

export const DELIVERABLES: ProjectDeliverable[] = [
  {
    id: "colab",
    title: "Colab Notebooks",
    category: "Data Science & ML",
    description:
      "A collection of Google Colab notebooks containing Python scripts and data analysis projects, primarily focusing on data preprocessing and visualization techniques for machine learning workflows.",
    href: "https://drive.google.com/drive/folders/1Awfsixp_0w8JrJfVH2r0K65wuDOTc8LK?usp=sharing",
    linkLabel: "View Colab Notebooks",
    icon: "code",
  },
  {
    id: "puhon",
    title: "Puhon Website",
    category: "Web Application",
    description:
      "A responsive website for an Online Game Community displaying Family/Guild members, events, and milestones, complete with fun user interactions like Spin the Wheel and a Name Generator.",
    href: "https://puhon.lovable.app/",
    linkLabel: "View Website",
    icon: "globe",
  },
  {
    id: "packet-tracer",
    title: "Cisco Packet Tracer",
    category: "Networking & Security",
    description:
      "A collection of Cisco Packet Tracer projects covering LAN design, protocol configuration, and network security fundamentals.",
    href: "https://drive.google.com/drive/folders/188cVkjJp8jFVI0DQiTOPszMJoZKiBfPH?usp=sharing",
    linkLabel: "View Packet Tracer Projects",
    icon: "network",
  },
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: "pawspect",
    title: "PawsPect",
    category: "Mobile",
    image: "/images/PawsPect.png",
    description:
      "PawsPect is a Machine Learning-Based Dog Breed Classification Mobile Application. It enables users to classify dog breeds from photos and contribute to the community database by uploading dog pictures.",
    techStack: ["Mobile App", "Machine Learning", "Python", "Image Classification"],
    role: "Mobile & ML Developer",
    problem:
      "Pet owners and enthusiasts often struggle to accurately identify dog breeds or mixed-breed characteristics from casual photos without relying on slow manual lookup.",
    solution:
      "Built a mobile application integrated with a trained image classification model that predicts dog breeds in seconds while allowing users to upload labeled photos to grow the dataset.",
    highlights: [
      "Real-time dog breed classification from camera or gallery images",
      "Community contribution flow for uploading new dog images",
      "Clean mobile-first interface designed for fast everyday lookup",
    ],
    githubUrl: "https://github.com/JIY-png",
  },
  {
    id: "syncra",
    title: "Syncra",
    category: "Mobile",
    image: "/images/syncrass.png",
    description:
      "Syncra is a Mobile Application for Integrated IC-LSG Services. It bridges the gap between the local student government and the community by providing a platform for seamless communication and service delivery.",
    techStack: ["Mobile App", "REST API", "UI/UX Design", "Database"],
    role: "Full-Stack Mobile Developer",
    problem:
      "Student government announcements, requests, and campus services were scattered across multiple channels, making it difficult for students to track updates and access support.",
    solution:
      "Designed and developed Syncra to centralize IC-LSG services, announcements, and student requests into a single accessible mobile hub.",
    highlights: [
      "Centralized access to IC-LSG student services and announcements",
      "Streamlined communication channel between students and officers",
      "Intuitive mobile navigation built for campus-wide adoption",
    ],
    githubUrl: "https://github.com/JIY-png",
  },
  {
    id: "libratech",
    title: "Libra Tech",
    category: "Web",
    image: "/images/libratech.png",
    description:
      "A smart Audio-Visual Room (AVR) reservation and management system that streamlines booking and managing AVRs with real-time availability, automated reminders, and comprehensive analytics.",
    techStack: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap"],
    role: "Full-Stack Web Developer",
    problem:
      "Manual logbook-based AVR reservations frequently led to scheduling conflicts, double bookings, and lack of visibility into room utilization.",
    solution:
      "Created Libra Tech, a web-based reservation platform with live schedule availability, automated booking reminders, and administrative usage analytics.",
    highlights: [
      "Real-time AVR availability calendar to prevent double bookings",
      "Automated scheduling reminders for approved reservations",
      "Admin analytics dashboard for tracking room utilization trends",
    ],
    githubUrl: "https://github.com/JIY-png",
  },
  {
    id: "goodies",
    title: "Goodies",
    category: "Web",
    image: "/images/Goodies.png",
    description:
      "An interactive recipe and food-ordering website featuring an attractive card-based layout, intuitive search and filtering capabilities to discover dishes, and a robust order management system.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    role: "Front-End Web Developer",
    problem:
      "Food enthusiasts wanted a single clean interface where they could both explore step-by-step recipes and place orders without navigating cluttered menus.",
    solution:
      "Built a responsive card-based web experience with instant dish search, category filtering, and an integrated order management flow.",
    highlights: [
      "Responsive card-based recipe showcase with clean visual hierarchy",
      "Fast search and category filtering to discover dishes effortlessly",
      "Structured order management interface for smooth food ordering",
    ],
    githubUrl: "https://github.com/JIY-png",
  },
  {
    id: "regression-model",
    title: "Regression Model",
    category: "Data & Systems",
    image: "/images/Regression Model.png",
    description:
      "An analytical data tool developed to compute and visualize linear and multiple regression models. It supports custom dataset uploads, displays scatter plots, and calculates statistical coefficients.",
    techStack: ["Python", "Data Analytics", "Linear Regression", "Data Viz"],
    role: "Data & Software Developer",
    problem:
      "Students and analysts needed an accessible way to run linear and multiple regression on custom datasets and inspect statistical metrics without writing repetitive boilerplate code.",
    solution:
      "Developed an interactive regression modeling tool that accepts dataset uploads, computes regression coefficients, and renders clear scatter plots.",
    highlights: [
      "Supports both simple linear and multiple regression computations",
      "Custom dataset upload with automated statistical coefficient output",
      "Visual scatter plots for interpreting data trends and model fit",
    ],
    githubUrl: "https://github.com/JIY-png",
  },
  {
    id: "buffet-crud",
    title: "Buffet Reservation CRUD (Java)",
    category: "Data & Systems",
    image: "/images/buffet.png",
    description:
      "A robust Java-based CRUD system for managing restaurant buffet table reservations. Developed as part of object-oriented database coursework, it provides check-ins, table mapping, and billing calculations.",
    techStack: ["Java", "OOP", "MySQL", "CRUD"],
    role: "Java Application Developer",
    problem:
      "High-volume buffet restaurants need reliable desktop tooling to track table availability, guest check-ins, and accurate per-head billing without manual errors.",
    solution:
      "Engineered an object-oriented Java CRUD desktop application with database persistence, interactive table mapping, guest check-in tracking, and automated billing.",
    highlights: [
      "Full Create, Read, Update, and Delete reservation management",
      "Table mapping and live guest check-in status tracking",
      "Automated billing calculations backed by relational database storage",
    ],
    githubUrl: "https://github.com/JIY-png",
  },
];
