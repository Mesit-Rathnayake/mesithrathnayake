export const profile = {
  name: "Mesith Rathnayake",
  headline:
    "Computer Engineering undergraduate building AI, computer vision and full-stack software.",
  now: "AI Engineer Intern, SLT Digital Lab",
  nowRole: "AI Engineer Intern",
  nowOrg: "SLT Digital Lab",
  location: "Sri Lanka",
  timezone: "Asia/Colombo",
  email: "mesithrathnayake0930@gmail.com",
  github: "https://github.com/Mesit-Rathnayake",
  githubUser: "Mesit-Rathnayake",
  linkedin: "https://www.linkedin.com/in/mesith-rathnayake-37647a213/",
  cv: "/Mesith-Rathnayake-CV.pdf",
}

export const about = {
  statement:
    "Computer Engineering undergraduate at the University of Ruhuna. I build intelligent software across AI, computer vision and full-stack web, and ship it with proper DevOps. Outside the editor: photography, video and design, plus leading IEEE, Leo and campus media teams.",
  stats: [
    { value: "10+", label: "Projects" },
    { value: "4+", label: "Domains" },
    { value: "5+", label: "Leadership roles" },
  ],
}

export const projects = [
  {
    title: "My Academia",
    category: "AI Academic System",
    description:
      "AI-powered academic assistant for contextual Q&A, automated quiz generation and module progress tracking.",
    highlights: [
      "RAG pipeline with FastAPI, Gemini API and Sentence-Transformers over PyMuPDF chunks indexed in ChromaDB with source citations.",
      "Full-stack React, Express.js and MongoDB app with authentication, module management and academic progress tracking.",
      "Dockerised microservices with Jenkins CI/CD deployed on a self-hosted Ubuntu Linux server via secure tunneling.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Gemini API",
      "ChromaDB",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Docker",
      "Jenkins",
    ],
    repo: "https://github.com/Mesit-Rathnayake/my_academia.git",
  },
  {
    title: "MOH Connect",
    category: "Healthcare Platform / Group project",
    status: "In progress",
    description:
      "Multi-role maternal and child healthcare management platform for Midwives, Mothers, Doctors and Administrators.",
    highlights: [
      "Interactive WHO growth charts, clinical risk alerts, Thriposha workflows and trilingual EPI immunization tracking (EN / SI / TA).",
      "Spring Boot & Spring Data JPA REST APIs on MySQL (TiDB Cloud) with JWT role-based auth, audit logs and NIC/email login.",
      "Spring Cache, TTL client caching, skeleton loading and automated tests with JUnit and React Testing Library.",
    ],
    stack: [
      "Java 17",
      "Spring Boot",
      "React",
      "Tailwind CSS",
      "MySQL",
      "TiDB Cloud",
      "JWT",
      "JUnit",
      "Jest",
    ],
    repo: "https://github.com/Mesit-Rathnayake/OHM.git",
  },
  {
    title: "AI Photo Enhancer",
    category: "Deep Learning / Computer Vision",
    description:
      "Privacy-first, local-execution image restoration pipeline combining deep learning models with classical OpenCV modules.",
    highlights: [
      "Orchestrates Real-ESRGAN, GFPGAN and Restormer for blind deblurring, 2x/4x super-resolution and facial reconstruction.",
      "Custom OpenCV & NumPy modules for lens distortion correction, artifact recovery and edge-preserving skin smoothing.",
      "Async FastAPI backend with memory-aware tiled GPU inference, batch ZIP exports and a React + TypeScript before/after slider.",
    ],
    stack: [
      "Python",
      "PyTorch",
      "OpenCV",
      "Real-ESRGAN",
      "GFPGAN",
      "Restormer",
      "FastAPI",
      "React",
      "TypeScript",
    ],
    repo: "",
  },
  {
    title: "Classroom Engagement Monitoring",
    category: "AI / Computer Vision",
    description:
      "Exploratory computer vision system analyzing student attention in real time from facial landmarks.",
    highlights: [
      "Estimates attention using Eye Aspect Ratio (EAR) and head pose tracking built with OpenCV, dlib, NumPy and SciPy.",
      "Live Streamlit dashboard visualizing the real-time video feed alongside engagement metrics.",
    ],
    stack: ["Python", "OpenCV", "dlib", "Streamlit", "NumPy", "SciPy"],
    repo: "https://github.com/Mesit-Rathnayake/classroom-engagement-system.git",
  },
  {
    title: "BudgetBuddy",
    category: "DevOps / Cloud",
    description:
      "Budget manager built to practise the full DevOps loop: Jenkins CI/CD from GitHub webhooks, Terraform and Ansible provisioning on AWS EC2, Grafana and Prometheus monitoring.",
    stack: [
      "React",
      "Node.js",
      "MongoDB",
      "Docker",
      "Jenkins",
      "Terraform",
      "Ansible",
      "AWS",
      "Grafana",
      "Prometheus",
    ],
    repo: "https://github.com/Mesit-Rathnayake/budgetbuddy.git",
  },
  {
    title: "FoundIT",
    category: "Mobile / Android",
    description:
      "Lost-and-found Android app with real-time sync and CRUD on Firebase Realtime Database.",
    stack: ["Kotlin", "Android SDK", "Firebase"],
    repo: "https://github.com/Mesit-Rathnayake/FoundIT-Kotlin-.git",
  },
]

export const skills = [
  {
    group: "AI & ML",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Neural Networks",
      "TensorFlow",
      "PyTorch",
    ],
  },
  {
    group: "Computer Vision",
    items: [
      "OpenCV",
      "Image Processing",
      "CNNs",
      "Object Detection",
      "Segmentation",
    ],
  },
  {
    group: "Languages",
    items: ["Python", "JavaScript", "Go", "Java", "C", "C++"],
  },
  {
    group: "Frontend",
    items: ["React", "Vite", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    group: "Backend",
    items: ["Node.js", "NestJS", "REST APIs", "JWT", "Prisma"],
  },
  {
    group: "DevOps & Cloud",
    items: ["Docker", "Jenkins", "Kubernetes", "GitHub Actions", "AWS", "Linux"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Neon", "Supabase"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "VS Code", "Apache NiFi", "Postman", "Google Colab"],
  },
]

export const experience = [
  {
    when: "Now",
    entries: [
      {
        role: "AI Engineer Intern",
        org: "SLT Digital Lab",
        period: "2026 — Present",
      },
      {
        role: "District Treasurer",
        org: "Leo District 306 D8",
        period: "2026/27",
      },
      {
        role: "Vice Chair",
        org: "IEEE CIS Student Branch, University of Ruhuna",
        period: "Present",
      },
      {
        role: "Junior Treasurer",
        org: "REF Media, University of Ruhuna",
        period: "Present",
      },
      {
        role: "Computer Engineering Undergraduate",
        org: "University of Ruhuna",
        period: "Present",
      },
    ],
  },
  {
    when: "Earlier",
    entries: [
      {
        role: "Software Engineer Intern",
        org: "Botcalm Pvt Ltd",
        period: "2026",
      },
      {
        role: "District Director, Member Relations & Fellowship",
        org: "Leo District 306 D8",
        period: "2025/26",
      },
      {
        role: "Publicity & Public Visibility Lead",
        org: "IEEE Student Branch, University of Ruhuna",
        period: "2025/26",
      },
      {
        role: "Club President & Executive Member",
        org: "Leo Club of Southern Metro",
        period: "2021 — Present",
      },
    ],
  },
]
