export interface CertificateItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  date?: string;
  description: string;
  credentialId?: string;
  image?: string;
  pdfUrl?: string;
  verifyUrl?: string;
}

export interface CvItem {
  id: "fr" | "en";
  label: string;
  title: string;
  subtitle: string;
  image: string;
  pdfUrl: string;
  downloadName: string;
}

export const portfolioData = {
  name: "Aziz Ouhibi",
  age:22,
  title: "Software Engineering Student | Agentic AI & Software Quality Engineer",
  location: "Ariana, Tunisia",
  email: "ouhibi.aziz@esprit.tn",
  phone: "+216 93 177 115",
  github: "https://github.com/azizwhibi",
  linkedin: "https://www.linkedin.com/in/azizouhibi/",
  hero: {
    headline: "Engineering Agentic AI workflows, intelligent systems, and automated code validation.",
    description:
      "Software engineering student at ESPRIT specializing in Agentic AI, LLM & RAG integrations, AIOps, and automated code validation—building AI-powered full-stack, mobile, and CI/CD systems with strong software quality guarantees.",
    ctaPrimary: "View My Projects",
    ctaSecondary: "Get In Touch",
  },
  cvs: [
    {
      id: "fr",
      label: "French CV",
      title: "Aziz Ouhibi — CV (Français)",
      subtitle: "Curriculum Vitae — Version Française",
      image: "/cv/aziz_cv.png",
      pdfUrl: "/cv/aziz_cv.pdf",
      downloadName: "Aziz_Ouhibi_CV_FR.pdf",
    },
    {
      id: "en",
      label: "English CV",
      title: "Aziz Ouhibi — Resume (English)",
      subtitle: "Curriculum Vitae — English Version",
      image: "/cv/aziz_resume.png",
      pdfUrl: "/cv/aziz_resume.pdf",
      downloadName: "Aziz_Ouhibi_Resume_EN.pdf",
    },
  ] as readonly CvItem[],
  about: {
    summary:
      "I am a software engineering student at ESPRIT specializing in Agentic AI, AI-powered software engineering, and automated code validation. With a strong foundation in full-stack, mobile, and DevOps engineering, I focus on turning LLM, deep learning, and machine learning capabilities into reliable, production-ready systems.",
    experience:
      "Across roles at WeHackLabs, Tunisie Telecom, and ArabSoft, I have engineered automated agent workflows (Agy, Codex, Claude Code) with custom skills, subagents, and automated code validation; built decoupled AI-powered applications and scalable REST APIs (React, Next.js, NestJS); developed a Python/Flask CI/CD observability dashboard reducing incident diagnosis time by 30% alongside 4 GitHub Actions pipelines with Agentic AI and ML/LLM anomaly detection; and shipped a prompt-tuned production AI chatbot with automated context retrieval, as well as Gemini Vision integration in Karhebti.",
    interests:
      "I am deeply interested in Agentic AI automation, multi-agent orchestration, LLM and Vision API integration, Retrieval-Augmented Generation (RAG), AI code generation and evaluation, AIOps, deep learning, predictive maintenance, and automated software quality assurance.",
  },
  experience: [
    {
      role: "Part-Time Full-Stack & AI Developer",
      company: "WeHackLabs",
      location: "Tunis, Tunisia",
      period: "September 2025 – Present",
      responsibilities: [
        "Built decoupled AI-powered applications and scalable REST APIs (React, Next.js, NestJS) through Agentic AI-assisted code generation workflows.",
        "Engineered automated agent workflows (Agy, Codex, Claude Code) leveraging custom skills, subagents, and automated code validation.",
        "Delivered responsive web applications and collaborated in requirements analysis and iterative prioritization within an Agile team.",
      ],
    },
    {
      role: "DevOps & AIOps Intern",
      company: "Tunisie Telecom",
      location: "Tunis, Tunisia",
      period: "June 2026 – August 2026",
      responsibilities: [
        "Built a Python/Flask CI/CD observability dashboard centralizing logs and impact metrics, reducing incident diagnosis time by 30%.",
        "Automated 4 GitHub Actions pipelines with Agentic AI and ML/LLM anomaly detection to prevent regressions, saving ~15 hours per month.",
        "Created Docker Compose health checks and diagnostic workflows to improve CI/CD pipeline reliability.",
      ],
    },
    {
      role: "AI & Mobile Developer Intern",
      company: "ArabSoft",
      location: "Tunis, Tunisia",
      period: "June 2025 – August 2025",
      responsibilities: [
        "Engineered a prompt-tuned AI chatbot powered by a JSON knowledge base with automated context retrieval.",
        "Developed a complete React Native mobile application with secure sign-up and login flows, delivering the AI assistant in production within 2 months.",
        "Delivered 100% of planned features through iterative development and user feedback.",
      ],
    },
  ],
  projects: [
    {
      name: "Karhebti Android",
      fullTitle: "Karhebti Android — Vehicle Maintenance Management App",
      period: "November 2025 – February 2026",
      platforms: "Android",
      technologies: ["Kotlin", "Jetpack Compose", "Material Design 3", "MongoDB", "Retrofit", "OkHttp", "JWT"],
      description: "A modern Android application for managing vehicle maintenance, documents, and garage appointments with beautiful Material Design 3 UI.",
      keyFeatures: [
        "Native Android application with Kotlin and Jetpack Compose",
        "Material Design 3 UI with modern rounded corners and shadows",
        "MongoDB data storage",
        "JWT-based authentication",
        "Vehicle tracking and management",
        "Maintenance scheduling and history",
        "Garage search and booking functionality",
        "Document upload and management",
        "French localization and date formatting",
      ],
      tags: ["Kotlin", "Jetpack Compose", "Material Design 3", "MongoDB", "Retrofit", "OkHttp", "JWT", "Android", "Mobile Development", "Car Management"],
      github: "https://github.com/karhebti-app/karhebti-android",
      linkStatus: "Link coming soon",
    },
    {
      name: "Karhebti iOS",
      fullTitle: "Karhebti iOS — Vehicle Maintenance and Tracking App",
      period: "November 2025 – February 2026",
      platforms: "iOS",
      technologies: ["Swift", "SwiftUI", "NestJS", "MongoDB", "JWT", "REST APIs"],
      description: "A native iOS application for tracking vehicle maintenance history, managing vehicle profiles, and scheduling garage service appointments.",
      keyFeatures: [
        "Native iOS development with Swift and SwiftUI",
        "Vehicle maintenance tracking",
        "Garage service scheduling",
        "MongoDB backend integration",
        "JWT authentication",
        "REST API endpoints",
        "Modern declarative UI framework",
      ],
      tags: ["Swift", "SwiftUI", "NestJS", "MongoDB", "JWT", "REST APIs", "iOS", "Mobile Development", "Car Management"],
      github: "https://github.com/karhebti-app/karhebti-ios",
      linkStatus: "Link coming soon",
    },
    {
      name: "Karhebti Backend",
      fullTitle: "Karhebti Backend — Complete Car Management Platform API",
      period: "November 2025 – February 2026",
      platforms: "Node.js / NestJS",
      technologies: ["NestJS", "TypeScript", "MongoDB", "Mongoose", "JWT", "Socket.IO", "Firebase", "Twilio", "OpenStreetMap"],
      description: "Backend API for Karhebti platform handling authentication, vehicles, maintenance, documents, garages, marketplace, and real-time communication.",
      keyFeatures: [
        "JWT and Argon2 authentication with OTP flows",
        "Vehicle CRUD operations with image management",
        "Maintenance scheduling and recommendations",
        "Document upload with expiration monitoring",
        "Garage operations with geocoding",
        "Marketplace with buyer/seller conversations",
        "Real-time chat with Socket.IO",
        "Firebase push notifications and email delivery",
        "Swagger API documentation",
        "REST API with 30+ endpoints",
      ],
      tags: ["NestJS", "TypeScript", "MongoDB", "Mongoose", "JWT", "Socket.IO", "Firebase", "Twilio", "OpenStreetMap", "Backend", "API Development", "Authentication"],
      linkStatus: "Link coming soon",
    },
    {
      name: "Vet Contract",
      fullTitle: "Vet Contract — Ethereum Smart Contract for Veterinary Records",
      period: "June 2026 – August 2026",
      platforms: "Blockchain",
      technologies: ["Solidity", "Hardhat", "Sepolia", "Ethereum", "IPFS", "Smart Contract Security"],
      description: "Permissioned Ethereum smart contract for recording and verifying veterinary health events on-chain with permission-based access control and data integrity via hashing.",
      keyFeatures: [
        "Permission-based access control (owner, writers, readers)",
        "Hash-based storage for health event integrity",
        "IPFS metadata support",
        "Timestamp tracking for recording and updates",
        "On-chain verification of health events",
        "Granular read/write permissions",
        "Built with Solidity 0.8.20 and Hardhat",
      ],
      tags: ["Solidity", "Hardhat", "Sepolia", "Ethereum", "IPFS", "Smart Contract Security", "Blockchain", "Data Integrity", "Access Control"],
      linkStatus: "Link coming soon",
    },
    {
      name: "Arabsoft",
      fullTitle: "Arabsoft RN AI Assistant — Company Knowledge Chatbot",
      period: "June 2025 – August 2025",
      platforms: "React Native and Spring Boot",
      technologies: ["React Native", "Spring Boot", "Java", "REST API", "AI Chatbot", "Authentication", "Chatbot"],
      description: "Mobile AI assistant with React Native frontend and Spring Boot backend featuring secure authentication and prompt-tuned AI chatbot for instant company knowledge retrieval.",
      keyFeatures: [
        "React Native mobile application",
        "Spring Boot backend API",
        "Secure authentication and login flows",
        "AI-powered chatbot with prompt tuning",
        "Company knowledge base integration",
        "User authentication and authorization",
        "REST API endpoints",
      ],
      tags: ["React Native", "Spring Boot", "Java", "REST API", "AI Chatbot", "Authentication", "Mobile", "Backend", "AI/ML", "Chatbot"],
      linkStatus: "Link coming soon",
    },
    {
      name: "CI/CD AI Anomaly Detection",
      fullTitle: "CI/CD AI Anomaly Detection — Intelligent Pipeline Monitoring",
      period: "June 2026 – August 2026",
      platforms: "Python / DevOps",
      technologies: ["Python", "Flask", "GitHub Actions", "Docker", "Kubernetes", "Scikit-learn", "Pandas", "Docker Compose"],
      description: "AI-powered DevOps project that monitors CI/CD pipeline logs, detects anomalies using machine learning, and identifies failure patterns before they become recurring issues.",
      keyFeatures: [
        "CI/CD Pipeline Log Analysis",
        "Anomaly Detection using Isolation Forest",
        "Failure Pattern Identification",
        "Interactive Web Dashboard",
        "REST API for programmatic access",
        "Health Check Endpoint",
        "Docker Compose deployment",
        "Kubernetes-ready deployment",
        "Automated GitHub Actions workflows",
        "Approximately 15 hours per month saved through automation",
      ],
      tags: ["Python", "Flask", "GitHub Actions", "Docker", "Kubernetes", "Scikit-learn", "AIOps", "CI/CD", "Machine Learning", "DevOps", "Security", "Cloud"],
      github: "https://github.com/azizwhibi/ci-cd-ai-anomaly",
      linkStatus: "Link coming soon",
    },
  ],
  skills: {
    aiAndAgents: [
      "Agentic AI Automation",
      "LLM API Integration",
      "AI Code Generation & Evaluation",
      "RAG (Retrieval-Augmented Generation)",
      "AIOps",
      "Automated Agent Workflows (Agy, Codex, Claude Code)",
      "Gemini Vision API",
      "Prompt Engineering",
      "ML/LLM Anomaly Detection",
      "Deep Learning",
    ],
    programmingLanguages: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "Kotlin", "Swift"],
    backendAndApis: ["Node.js", "NestJS", "Spring Boot", "Flask", "REST APIs", "JWT", "Backend architecture", "API integration"],
    mobileDevelopment: ["React Native", "Flutter", "Kotlin", "Swift", "SwiftUI", "Native Android development", "Native iOS development", "Cross-platform mobile development", "Mobile UI/UX"],
    webDevelopment: ["React", "Next.js", "Symfony", "Progressive Web Applications"],
    databases: ["PostgreSQL", "MongoDB", "MySQL", "SQL data modelling", "Blockchain-oriented medical dossier concepts", "Data integrity and traceability concepts"],
    cicdAndDevops: ["Git", "GitHub Actions", "Docker", "Docker Compose", "Linux", "Jenkins", "CI/CD automation", "Deployment workflows", "Pipeline monitoring", "Diagnostic workflows"],
    engineeringPractices: [
      "Automated Code Validation",
      "Regression Testing",
      "CI/CD Pipelines",
      "Testing",
      "Debugging",
      "Monitoring",
      "Agile development",
      "Requirements analysis",
      "Iterative development",
      "Secure authentication",
    ],
  },
  cicd: {
    title: "AIOps, CI/CD & Automated Code Validation",
    description:
      "Combining Agentic AI, ML/LLM anomaly detection, and CI/CD automation to catch regressions early, centralize pipeline observability, and validate code quality across delivery pipelines.",
    tunisieTelecomHighlights: [
      "Python/Flask CI/CD observability dashboard centralizing logs and impact metrics",
      "30% reduction in incident diagnosis time",
      "4 automated GitHub Actions pipelines with Agentic AI & ML/LLM anomaly detection",
      "Regression prevention and automated deployment workflows",
      "Docker Compose health checks and pipeline diagnostics",
      "Approximately 15 hours per month saved through automation",
    ],
    pipelineStages: ["Code", "AI Validation", "Tests", "Anomaly Detection", "Metrics", "Deployment"],
  },
  education: {
    espretEngineering: {
      location: "Ariana, Tunisia",
      program: "Engineering Cycle, Software Engineering Specialization",
      period: "September 2024 – Present",
      coursework: ["Software Architecture", "Distributed Systems", "Cloud Computing", "DevOps"],
    },
    espretPreparatory: {
      location: "Ariana, Tunisia",
      program: "Preparatory Cycle, Software Engineering Specialization",
      period: "September 2022 – June 2024",
    },
    lyceeJendouba: {
      location: "Jendouba, Tunisia",
      qualification: "Baccalaureate in Computer Science",
      year: "2022",
    },
    certification: {
      name: "AWS Certified Cloud Practitioner",
      year: "2026",
    },
    certifications: [
      {
        id: "aws",
        name: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services (AWS)",
        year: "2026",
        date: "2026",
        description: "Cloud computing certification validating foundational knowledge of cloud services, security, architecture, and pricing models.",
        verifyUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential/acc28ea1e9034413802a68609c1efd89",
      },
      {
        id: "hcda",
        name: "Hedera Certified Developer Associate (HCDA)",
        issuer: "Hedera / Hashgraph",
        year: "2026",
        date: "October 25, 2026",
        description: "Developer certification validating expertise in developing decentralized applications, smart contract deployment, consensus service, and token service on the Hedera network.",
        image: "/certificates/hcda.png",
        pdfUrl: "/certificates/hcda.pdf",
      },
      {
        id: "hcf",
        name: "Hedera Certified Foundation (HCF)",
        issuer: "Hedera / Hashgraph",
        year: "2026",
        date: "October 24, 2026",
        description: "Foundational certification validating core understanding of distributed ledger technology (DLT), consensus mechanisms, and decentralized architecture on Hedera.",
        image: "/certificates/hcf.png",
        pdfUrl: "/certificates/hcf.pdf",
      },
      {
        id: "nvidia",
        name: "Generative AI with Diffusion Models",
        issuer: "NVIDIA (Certificate of Competency)",
        year: "2026",
        date: "October 28, 2026",
        credentialId: "-nr04UduTE2Ww6WMwO-jAA",
        description: "Competency certification in Generative AI architectures, denoising diffusion probabilistic models, conditioning, and image generation pipelines.",
        image: "/certificates/nvidia.png",
        pdfUrl: "/certificates/nvidia.pdf",
        verifyUrl: "https://learn.nvidia.com/certificates?id=-nr04UduTE2Ww6WMwO-jAA",
      },
      {
        id: "nvidia-predictive-maintenance",
        name: "Applications of AI for Predictive Maintenance",
        issuer: "NVIDIA (Certificate of Competency)",
        year: "2026",
        date: "November 6, 2026",
        credentialId: "-WIs4RDMR-alGpUmvBr1kA",
        description: "Competency certification in applying AI and machine learning techniques to sensor data, anomaly detection, and predictive maintenance workflows.",
        image: "/certificates/nvidia-predictive-maintenance.png",
        pdfUrl: "/certificates/nvidia-predictive-maintenance.pdf",
        verifyUrl: "https://learn.nvidia.com/certificates?id=-WIs4RDMR-alGpUmvBr1kA",
      },
      {
        id: "nvidia-fundamentals-deep-learning",
        name: "Fundamentals of Deep Learning",
        issuer: "NVIDIA (Certificate of Competency)",
        year: "2026",
        date: "November 18, 2026",
        credentialId: "85ZdRC0-QU6h4wsRvlh7Nw",
        description: "Competency certification in deep learning fundamentals, neural network training, convolutional architectures, and model optimization workflows.",
        image: "/certificates/nvidia-fundamentals-deep-learning.png",
        pdfUrl: "/certificates/nvidia-fundamentals-deep-learning.pdf",
        verifyUrl: "https://learn.nvidia.com/certificates?id=85ZdRC0-QU6h4wsRvlh7Nw",
      },
    ] as readonly CertificateItem[],
  },
  languages: [
    { language: "Arabic", level: "Native" },
    { language: "French", level: "Fluent" },
    { language: "English", level: "Fluent" },
  ],
  chatbotKnowledgeBase: {
    generalProfile:
      "Aziz Ouhibi is a software engineering student at ESPRIT in Ariana, Tunisia specializing in Agentic AI, Automated Code Validation, AIOps, and AI-powered software engineering. He combines full-stack, mobile, and CI/CD engineering with LLM/RAG integrations, multi-agent workflows (Agy, Codex, Claude Code), and ML/LLM anomaly detection. He holds certifications from AWS (Certified Cloud Practitioner), Hedera (HCDA & HCF), and NVIDIA (Generative AI with Diffusion Models, Applications of AI for Predictive Maintenance, and Fundamentals of Deep Learning).",
    ai:
      "Aziz specializes in Agentic AI automation, LLM & Vision API integration, RAG, AI code generation and evaluation, AIOps, and automated code validation. He has engineered automated agent workflows (Agy, Codex, Claude Code) with custom skills and subagents at WeHackLabs, automated 4 GitHub Actions pipelines with Agentic AI and ML/LLM anomaly detection at Tunisie Telecom, shipped a prompt-tuned AI chatbot with JSON knowledge base context retrieval at ArabSoft, and integrated the Gemini Vision API into Karhebti.",
    certifications:
      "Aziz holds six professional certifications earned in 2026: 1) AWS Certified Cloud Practitioner (validates foundational cloud architecture, security, and services). 2) Hedera Certified Developer Associate - HCDA (issued Oct 25, 2026, validating smart contracts, consensus service, token service, and dApp engineering on Hedera). 3) Hedera Certified Foundation - HCF (issued Oct 24, 2026, validating distributed ledger principles, hashgraph consensus, and Hedera network architecture). 4) NVIDIA Generative AI with Diffusion Models (Certificate of Competency, issued Oct 28, 2026, ID: -nr04UduTE2Ww6WMwO-jAA, validating diffusion probabilistic models, conditioning, and generative AI pipelines). 5) NVIDIA Applications of AI for Predictive Maintenance (Certificate of Competency, issued Nov 6, 2026, ID: -WIs4RDMR-alGpUmvBr1kA, validating AI and ML workflows for sensor data, anomaly detection, and predictive maintenance). 6) NVIDIA Fundamentals of Deep Learning (Certificate of Competency, issued Nov 18, 2026, ID: 85ZdRC0-QU6h4wsRvlh7Nw, validating neural network training, deep learning fundamentals, and model optimization).",
    hedera:
      "Aziz earned two Hedera certifications in October 2026: Hedera Certified Developer Associate (HCDA, issued Oct 25, 2026) demonstrating practical dApp and smart contract development skills, and Hedera Certified Foundation (HCF, issued Oct 24, 2026) validating comprehensive knowledge of the Hedera network, hashgraph consensus, and token services.",
    nvidia:
      "Aziz holds three NVIDIA Certificates of Competency earned in 2026: 1) Generative AI with Diffusion Models (issued Oct 28, 2026, ID: -nr04UduTE2Ww6WMwO-jAA) covering diffusion architectures, denoising models, conditioning, and image synthesis workflows; 2) Applications of AI for Predictive Maintenance (issued Nov 6, 2026, ID: -WIs4RDMR-alGpUmvBr1kA) covering AI/ML techniques for anomaly detection and predictive maintenance; and 3) Fundamentals of Deep Learning (issued Nov 18, 2026, ID: 85ZdRC0-QU6h4wsRvlh7Nw) covering deep learning foundations, neural network training, and model optimization.",
    wehacklabs:
      "Aziz works as a Part-Time Full-Stack & AI Developer at WeHackLabs in Tunis, Tunisia (September 2025–Present). He builds decoupled AI-powered applications and scalable REST APIs (React, Next.js, NestJS) through Agentic AI-assisted code generation workflows, and engineers automated agent workflows (Agy, Codex, Claude Code) leveraging custom skills, subagents, and automated code validation.",
    tunisietelecom:
      "Aziz was a DevOps & AIOps Intern at Tunisie Telecom in Tunis, Tunisia (June 2026–August 2026). He built a Python/Flask CI/CD observability dashboard centralizing logs and impact metrics that reduced incident diagnosis time by 30%, and automated 4 GitHub Actions pipelines with Agentic AI and ML/LLM anomaly detection to prevent regressions—saving ~15 hours per month.",
    ciCdAiAnomaly:
      "The CI/CD AI Anomaly Detection project is an AIOps tool developed during Aziz's internship at Tunisie Telecom. It centralizes CI/CD pipeline logs and impact metrics in a Python/Flask observability dashboard (reducing incident diagnosis time by 30%), detects anomalies using ML/LLM and Isolation Forest models across 4 automated GitHub Actions pipelines, and saves ~15 hours per month.",
    arabsoft:
      "Aziz was an AI & Mobile Developer Intern at ArabSoft in Tunis, Tunisia (June 2025–August 2025). He engineered a prompt-tuned AI chatbot powered by a JSON knowledge base with automated context retrieval, and delivered the React Native assistant with secure authentication in production within 2 months.",
    karhebti:
      "Karhebti is an AI cross-platform vehicle management and maintenance app (Android Kotlin, iOS SwiftUI, NestJS, MongoDB, Gemini API) developed from November 2025 to February 2026. Aziz built the native Android/iOS apps and decoupled NestJS backend (15+ REST endpoints) using Agentic AI code generation, and integrated the Gemini Vision API for automated vehicle model recognition.",
    vetaiAnimalia:
      "VetAI / Animalia is a veterinary platform for veterinarians and pet owners developed from February 2026 to June 2026. Aziz used Flutter, NestJS, Next.js, PostgreSQL, Docker, and REST APIs. It includes appointments, pet-care workflows, veterinarian and pet-owner interactions, authentication, scheduling, notifications, and more than 15 PostgreSQL-backed REST endpoints.",
    blockchain:
      "Aziz has blockchain-related experience through the VetAI / Animalia project. He worked on a blockchain-oriented approach for veterinary medical dossiers within the Flutter-based application. The purpose was to improve the integrity, traceability, and reliability of veterinary medical information.",
    blockchainDetailsUnavailable:
      "I know Aziz worked on a blockchain-oriented veterinary medical dossier concept in the Flutter-based VetAI / Animalia project, focused on data integrity and traceability. I don't have more specific implementation details yet.",
    planvent:
      "Planvent is an event management platform developed from January 2025 to June 2025. Aziz used Symfony, Java, Spring Boot, MySQL, Docker, REST APIs, and JWT. It includes web and desktop solutions for events, vendors, booking workflows, role-based JWT access control, REST APIs, and MySQL data models.",
    skills: {
      aiAndAgents: "Agentic AI Automation, LLM API Integration, AI Code Generation & Evaluation, RAG, AIOps, Gemini Vision API, Automated Agent Workflows (Agy, Codex, Claude Code), Deep Learning.",
      programming: "Java, Python, TypeScript, JavaScript, SQL, Kotlin, Swift.",
      backend: "Node.js, NestJS, Spring Boot, Flask, REST APIs, JWT.",
      webMobile: "React, Next.js, React Native, Flutter, Kotlin, Swift, SwiftUI, Symfony.",
      databases: "PostgreSQL, MongoDB, MySQL.",
      devops: "Git, GitHub Actions, Docker, Docker Compose, Linux, Jenkins, CI/CD automation, pipeline monitoring, diagnostic workflows.",
      practices: "Automated Code Validation, Regression Testing, CI/CD Pipelines, Testing, Debugging, Monitoring, Agile development.",
    },
    education:
      "Aziz is enrolled in the Engineering Cycle, Software Engineering Specialization, at ESPRIT in Ariana, Tunisia (September 2024 – Present), after completing the Preparatory Cycle in Software Engineering at ESPRIT (September 2022 – June 2024). He earned a Baccalaureate in Computer Science from Lycée de Jendouba in 2022. Relevant coursework includes Software Architecture, Distributed Systems, Cloud Computing, and DevOps.",
    languages: "Arabic is Aziz's native language. French is fluent. English is fluent.",
    contact: "Email: ouhibi.aziz@esprit.tn\nPhone: +216 93 177 115\nLocation: Ariana, Tunisia\nGitHub: https://github.com/azizwhibi\nLinkedIn: https://www.linkedin.com/in/azizouhibi/",
    suggestedQuestions: [
      "Who is Aziz Ouhibi?",
      "What is Aziz's Agentic AI experience?",
      "What technologies does Aziz use?",
      "Tell me about Aziz's CI/CD and AIOps experience.",
      "What did Aziz build at Tunisie Telecom?",
      "What did Aziz build at WeHackLabs?",
      "What is the CI/CD AI Anomaly Detection project?",
      "What did Aziz build at ArabSoft?",
      "What is Karhebti?",
      "What is VetAI / Animalia?",
      "Does Aziz have blockchain experience?",
      "What backend technologies does Aziz use?",
      "Is Aziz AWS certified?",
      "What certifications does Aziz have?",
      "Tell me about Aziz's NVIDIA AI certifications.",
      "Tell me about Aziz's Hedera certifications.",
      "How can I contact Aziz?",
    ],
  },
} as const;
