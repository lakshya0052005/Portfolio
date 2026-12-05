import profilePhoto from '../assets/profile.jpg';
import nptelCert from '../assets/certificates/nptel-certificate.png';
import cCert from '../assets/certificates/c-certificate.png';
import cyberCert from '../assets/certificates/cyber-certificate.jpg';
import compTheoryCert from '../assets/certificates/comp-theory-certificate.png';

export const personalInfo = {
  name: 'Lakshya Giri',
  firstName: 'Lakshya',
  monogram: 'LG_',
  headline: 'Full-Stack Developer | Software Engineer | Problem Solver',
  typingRoles: [
    'Full-Stack Developer',
    'React.js Developer',
    'Node.js Developer',
    'Software Engineer',
    'Problem Solver'
  ],
  heroSummary:
    'I build dynamic, scalable, and intelligent applications. Passionate about problem-solving and full-stack development.',
  availabilityText: 'Open to Software Engineering & Full-Stack Roles',
  location: 'Jalandhar, Punjab, India',
  email: 'girilakshya598@gmail.com',
  phone: '+91-7001226487',
  github: 'https://github.com/lakshya0052005',
  linkedin: 'https://www.linkedin.com/in/lakshyagiri057/',
  whatsapp: 'https://wa.me/917001226487',
  resumePath: '/Finalized_CV.pdf',
  resumeFileName: 'Lakshya_Giri_CV.pdf',
  profileImage: profilePhoto,
  formEndpoint: 'https://formsubmit.co/ajax/girilakshya598@gmail.com',
  copyrightYear: 2026
};

export const aboutData = {
  journey: [
    "Hello! I'm Lakshya Giri, a passionate developer with a deep fascination for transforming complex problems into elegant digital solutions.",
    'My journey in tech began with curious exploration and has evolved into a focused expertise in full-stack development. I specialize in crafting responsive, user-centered applications using modern technologies and robust backend architectures.',
    "What drives me is the intersection of technology and creativity—finding that perfect balance between functional code and intuitive design. I'm constantly expanding my skills through hands-on projects and keeping up with emerging technologies."
  ],
  approach:
    "I believe in creating technology that's not just functional but meaningful. Every line of code I write aims to solve real problems and enhance user experiences. I value clean architecture, collaborative development, and continuous learning as the foundations of great software.",
  quickFacts: [
    {
      label: 'Location',
      value: 'Punjab, India',
      detail: 'Lovely Professional University, Jalandhar'
    },
    {
      label: 'Education',
      value: 'B.Tech — Computer Science & Engineering',
      detail: 'Since Aug 2023 · CGPA: 7.8'
    },
    {
      label: 'Current Focus',
      value: 'Undergraduate Developer (Actively Building)',
      detail: 'Full-Stack Web Apps, REST APIs & Problem Solving'
    }
  ],
  highlights: [
    {
      title: '100+ DSA Problems',
      subtitle: 'LeetCode & GeeksforGeeks',
      description: 'Consistent algorithmic practice strengthening data structures and problem-solving speed.'
    },
    {
      title: 'Top 10% Global',
      subtitle: 'TryHackMe Ranking',
      description: 'Hands-on vulnerability assessment and practical web security fundamentals.'
    },
    {
      title: 'NPTEL Silver Medal',
      subtitle: 'IIT Madras · Social Networks',
      description: 'Elite certification (75%) in graph theory, centrality, and network diffusion models.'
    }
  ],
  interests: [
    { label: 'Surfing Web', note: 'Exploring engineering blogs & emerging tech' },
    { label: 'Reading', note: 'Software craft, systems & tech perspectives' },
    { label: 'Music', note: 'Deep focus playlists during late-night builds' }
  ]
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core foundations for algorithms, backend logic, and markup',
    items: [
      { name: 'Java', tag: 'OOP & DSA' },
      { name: 'Python', tag: 'AI & Backend' },
      { name: 'C++', tag: 'Algorithms' },
      { name: 'C', tag: 'Systems' },
      { name: 'JavaScript', tag: 'ES6+' },
      { name: 'SQL', tag: 'Queries' },
      { name: 'HTML5', tag: 'Semantic' },
      { name: 'CSS3', tag: 'Responsive' }
    ]
  },
  {
    id: 'frontend',
    title: 'Frontend & Web UI',
    subtitle: 'Component architecture, styling systems, and modern bundling',
    items: [
      { name: 'React.js', tag: 'Components' },
      { name: 'Angular', tag: 'Framework' },
      { name: 'Tailwind CSS', tag: 'Design System' },
      { name: 'Bootstrap', tag: 'UI Grid' },
      { name: 'Vite', tag: 'Build Tool' }
    ]
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'Server-side architectures, authentication, and RESTful services',
    items: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'REST API' },
      { name: 'PHP', tag: 'Server Side' },
      { name: 'Django', tag: 'Python Web' },
      { name: 'REST APIs', tag: 'Architecture' }
    ]
  },
  {
    id: 'databases',
    title: 'Database Management',
    subtitle: 'Relational and document storage with structured schemas',
    items: [
      { name: 'MySQL', tag: 'Relational' },
      { name: 'Oracle DB', tag: 'Enterprise SQL' },
      { name: 'MongoDB', tag: 'NoSQL' }
    ]
  },
  {
    id: 'tools',
    title: 'Dev Tools & Platforms',
    subtitle: 'Version control, API verification, containers, and security labs',
    items: [
      { name: 'Docker', tag: 'Containers' },
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Collaboration' },
      { name: 'Postman', tag: 'API Testing' },
      { name: 'TryHackMe', tag: 'Security Labs' }
    ]
  },
  {
    id: 'soft',
    title: 'Engineering & Soft Skills',
    subtitle: 'Team collaboration, analytical thinking, and execution discipline',
    items: [
      { name: 'Problem-Solving', tag: 'Analytical' },
      { name: 'Leadership', tag: 'Ownership' },
      { name: 'Communication', tag: 'Clarity' },
      { name: 'Critical Thinking', tag: 'Architecture' },
      { name: 'Adaptability', tag: 'Fast Learner' }
    ]
  }
];

export const featuredProjects = [
  {
    id: 'grading-system',
    title: 'Gradech — Homework Submission & Grading System',
    shortTitle: 'Homework Submission & Grading System',
    category: 'Full-Stack Web Application',
    period: 'Nov 2025 – Dec 2025',
    featured: true,
    summary:
      'A role-based academic management platform built with React.js, Node.js, and RESTful APIs that streamlines student assignment submissions, criteria-based teacher evaluation, and progress analytics.',
    features: [
      'Role-based dashboards separating student submission portals and teacher evaluation workflows',
      'Criteria rubrics, structured grading feedback, and real-time submission status tracking',
      'RESTful API architecture handling assignments, submissions, access control, and analytics'
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Vite'],
    githubUrl: 'https://github.com/lakshya0052005/Grading-System',
    liveUrl: null,
    previewKind: 'grading'
  },
  {
    id: 'vaccine-management',
    title: 'Vaccine Management System',
    shortTitle: 'Vaccine Management System',
    category: 'Full-Stack Healthcare Application',
    period: 'Feb 2025 – Mar 2025',
    featured: true,
    summary:
      'An end-to-end healthcare web portal enabling citizen registration, secure authentication, real-time form validation, appointment scheduling, and administrative vaccination record tracking.',
    features: [
      'User registration, login authentication, and intuitive vaccine appointment booking flow',
      'Administrative dashboard for monitoring vaccination records, appointments, and center efficiency',
      'Client-side and server-side validation backed by a structured PHP & MySQL schema'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    githubUrl: 'https://github.com/lakshya0052005/Vaccine-management-system',
    liveUrl: null,
    previewKind: 'vaccine'
  },
  {
    id: 'campus-parcel-manager',
    title: 'Campus Parcel Manager (CPM)',
    shortTitle: 'Campus Parcel Manager',
    category: 'Django Web Application',
    period: 'Recent GitHub Release',
    featured: false,
    summary:
      'A smart digital Django application built for campus parcel tracking, timely recipient notifications, and secure 6-digit OTP verification during physical pickup.',
    features: [
      'End-to-end campus parcel intake, storage logging, and real-time status tracking',
      'Automated arrival notifications to streamline student parcel collection',
      '6-digit OTP pickup verification ensuring accountable handoff at campus desks'
    ],
    techStack: ['Python', 'Django', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/lakshya0052005/campus-parcel-manager',
    liveUrl: null,
    previewKind: 'parcel'
  },
  {
    id: 'review-lens',
    title: 'ReviewLens — Customer Review Insights Engine',
    shortTitle: 'ReviewLens',
    category: 'AI & Data Analysis',
    period: 'Recent GitHub Release',
    featured: false,
    summary:
      'An AI-powered customer review insights and analysis engine built in Python to transform raw product feedback into structured, actionable sentiment and theme intelligence.',
    features: [
      'Automated ingestion and parsing of unstructured customer review datasets',
      'AI-driven sentiment classification and recurring feedback pattern extraction',
      'Structured insights presentation for faster product and service decision-making'
    ],
    techStack: ['Python', 'AI Analysis', 'NLP Workflows'],
    githubUrl: 'https://github.com/lakshya0052005/ReviewLens',
    liveUrl: null,
    previewKind: 'reviewlens'
  }
];

export const experienceHighlights = [
  {
    id: 'nptel-social-networks',
    type: 'Certification & Medal',
    title: 'Social Networks — Elite + Silver Medal',
    organization: 'NPTEL · Indian Institute of Technology Madras (SWAYAM)',
    period: 'Jul – Oct 2025 (Certified Nov 2025)',
    badge: 'Silver Medal · 75%',
    description:
      'Earned an Elite + Silver Medal certification in a 12-week IIT Madras NPTEL course (consolidated score 75%: 24.38/25 online assignments, 50.5/75 proctored exam) covering graph theory, community detection, centrality, and diffusion models.',
    certificateImage: nptelCert,
    credentialCode: 'Roll No: NPTEL25CS102S1058701395'
  },
  {
    id: 'cse-pathshala-training',
    type: 'Summer Training',
    title: 'C Programming Language — Live Summer Training',
    organization: 'CSE Pathshala',
    period: 'Jun 2025 – Jul 2025',
    badge: '35+ Hours · Certificate',
    description:
      'Completed an intensive 35+ hour live summer training program covering core C programming concepts (loops, functions, arrays, pointers, structures), debugging, and real-time coding assessments with a final project.',
    certificateImage: cCert,
    credentialCode: 'Cert No: CP-20250607-CPL-040'
  },
  {
    id: 'tryhackme-top-10',
    type: 'Achievement',
    title: 'Top 10% Global Ranking',
    organization: 'TryHackMe',
    period: 'Sep 2024',
    badge: 'Global Top 10%',
    description:
      'Achieved a Top 10% global ranking on TryHackMe through hands-on labs in vulnerability assessment, practical cybersecurity challenges, and network security.',
    certificateImage: null,
    credentialCode: null
  },
  {
    id: 'dsa-problem-solver',
    type: 'Achievement',
    title: '100+ DSA Problems Solved',
    organization: 'LeetCode & GeeksforGeeks',
    period: 'Jul 2024 – Present',
    badge: 'Algorithmic Practice',
    description:
      'Solved over 100 data structures and algorithms problems across LeetCode and GeeksforGeeks, strengthening analytical problem-solving, recursion, graphs, and optimization skills.',
    certificateImage: null,
    credentialCode: null
  }
];

export const educationEntries = [
  {
    id: 'lpu-btech',
    institution: 'Lovely Professional University',
    location: 'Jalandhar, Punjab, India',
    degree: 'Bachelor of Technology (B.Tech) — Computer Science & Engineering',
    period: 'Since Aug 2023',
    grade: 'Current CGPA: 7.8',
    highlights: [
      'Core coursework in Data Structures, Algorithms, Computer Networks, Operating Systems, and Database Management',
      'Active builder across full-stack web applications, AI tooling, and cybersecurity security labs'
    ]
  },
  {
    id: 'kv-12',
    institution: 'Kendriya Vidyalaya',
    location: 'Amritsar, Punjab',
    degree: '12th Standard (Intermediate) — Science (PCM)',
    period: '2021 – 2022',
    grade: 'Result: 84.6%',
    highlights: ['Physics, Chemistry, and Mathematics track with strong analytical foundation']
  },
  {
    id: 'kv-10',
    institution: 'Kendriya Vidyalaya',
    location: 'Siliguri, West Bengal',
    degree: '10th Standard (Matriculate)',
    period: '2019 – 2020',
    grade: 'Result: 95.2%',
    highlights: ['Distinction academic standing across secondary board examinations']
  }
];

export const certifications = [
  {
    id: 'cert-nptel',
    title: 'Social Networks (Elite + Silver Medal)',
    issuer: 'NPTEL · IIT Madras',
    date: 'Nov 2025',
    category: 'Academic Certification',
    details: 'Consolidated Score: 75% (12-Week Course · 1,754 certified candidates)',
    image: nptelCert
  },
  {
    id: 'cert-comp-theory',
    title: 'Computational Theory: Language Principle & Finite Automata Theory',
    issuer: 'Infosys Springboard',
    date: 'Aug 2025',
    category: 'Course Completion',
    details: 'Formal languages, automata models, and theoretical foundations of computation',
    image: compTheoryCert
  },
  {
    id: 'cert-c-training',
    title: 'C Programming Language (35+ Hours Live Training)',
    issuer: 'CSE Pathshala',
    date: 'Aug 2025',
    category: 'Summer Training',
    details: 'Pointers, memory structures, algorithmic problem solving & final assessment',
    image: cCert
  },
  {
    id: 'cert-genai',
    title: 'Master Generative AI & Generative AI Tools (ChatGPT & more)',
    issuer: 'Infosys Springboard',
    date: 'Jul 2025',
    category: 'Certification',
    details: 'LLMs, prompt engineering, and applied generative AI developer workflows',
    image: null
  },
  {
    id: 'cert-cyber-symposium',
    title: 'CyberSec Symposium 2.0 — Cyber Security Conference',
    issuer: 'iGen Community & School of CSE, LPU (with Quick Heal & CompTIA)',
    date: 'Apr 2024',
    category: 'Conference Participation',
    details: "North India's cybersecurity conference covering threat intelligence and security posture",
    image: cyberCert
  }
];

export const githubSnapshot = {
  profile: {
    login: 'lakshya0052005',
    name: 'LAKSHYA GIRI',
    bio: 'COLLEGE STUDENT | PURSUING B. TECH IN CSE FROM LOVELY PROFESSIONAL UNIVERSITY | CURRENTLY IN JALANDHAR',
    company: 'LOVELY PROFESSIONAL UNIVERSITY',
    location: 'Jalandhar, Punjab, India',
    avatarUrl: 'https://avatars.githubusercontent.com/u/152588461?v=4',
    htmlUrl: 'https://github.com/lakshya0052005',
    publicRepos: 15,
    followers: 0,
    following: 1,
    contributionsLastYear: 16
  },
  repositories: [
    {
      name: 'campus-parcel-manager',
      description:
        'Campus Parcel Manager (CPM) - Smart digital Django application for campus parcel tracking, notifications, and 6-digit OTP pickup verification.',
      language: 'HTML',
      stars: 0,
      forks: 0,
      topics: ['django', 'python', 'campus-tech'],
      url: 'https://github.com/lakshya0052005/campus-parcel-manager',
      updatedAt: 'Recent'
    },
    {
      name: 'Grading-System',
      description:
        'Modern Full-Stack Homework Submission & Grading System with Role-Based Portals, Criteria Rubrics, and Analytics.',
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      topics: ['react', 'nodejs', 'mongodb', 'expressjs', 'vite'],
      url: 'https://github.com/lakshya0052005/Grading-System',
      updatedAt: 'Sep 2026'
    },
    {
      name: 'ReviewLens',
      description: 'AI-powered customer review insights and analysis engine',
      language: 'Python',
      stars: 0,
      forks: 0,
      topics: ['python', 'ai'],
      url: 'https://github.com/lakshya0052005/ReviewLens',
      updatedAt: 'Recent'
    },
    {
      name: 'sunbright-voice-sales-agent',
      description: '',
      language: 'Python',
      stars: 0,
      forks: 0,
      topics: [],
      url: 'https://github.com/lakshya0052005/sunbright-voice-sales-agent',
      updatedAt: 'Recent'
    },
    {
      name: 'doc-intel-service',
      description: '',
      language: 'Python',
      stars: 0,
      forks: 0,
      topics: [],
      url: 'https://github.com/lakshya0052005/doc-intel-service',
      updatedAt: 'Sep 2026'
    },
    {
      name: 'Vaccine-management-system',
      description:
        'Full-stack web application using HTML, CSS, JavaScript, PHP, and MySQL for appointment scheduling and vaccination records.',
      language: 'PHP',
      stars: 0,
      forks: 0,
      topics: ['php', 'mysql', 'javascript'],
      url: 'https://github.com/lakshya0052005/Vaccine-management-system',
      updatedAt: 'Mar 2026'
    },
    {
      name: 'BugMart-AutomationTesting',
      description: '',
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      topics: [],
      url: 'https://github.com/lakshya0052005/BugMart-AutomationTesting',
      updatedAt: 'Sep 2026'
    },
    {
      name: 'BugMart-Manual-Testing',
      description: '',
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      topics: [],
      url: 'https://github.com/lakshya0052005/BugMart-Manual-Testing',
      updatedAt: 'Sep 2026'
    }
  ]
};
