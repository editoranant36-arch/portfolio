export const PROFILE = {
  name: 'ANANT KUMAR',
  roles: 'Cybersecurity Enthusiast | SOC Analyst (L1) | Gen AI & Agentic AI Developer',
  headline: 'Securing Digital Worlds, Building Intelligent Solutions.',
  journeyBadge: 'A New Career Journey Begins!',
  intro:
    'BCA student (expected 2027) pursuing the Cybersecurity Certification Course at TechPath Research and Development Pvt Ltd. Focused on building practical skills across cybersecurity, network monitoring, Gen AI & agentic AI tools, cloud deployment, and IT infrastructure.',
  location: 'Mughalsarai, Chandauli, Uttar Pradesh, India',
  phone: '7080776451',
  email: 'akvns2007@gmail.com',
  resumeUrl: '/Anant_Kumar_Resume.pdf',
  githubUrl: null,
  linkedinUrl: null,
};

export const ABOUT_DATA = {
  paragraphs: [
    'I am a Bachelor of Computer Applications (BCA) student (expected 2027) at MP Institute of Management and Computer Application, currently pursuing a Cybersecurity Certification Course at TechPath Research and Development Pvt Ltd.',
    'My interests span cybersecurity, network security, SOC operations, Gen AI, Agentic AI, cloud technologies, and IT infrastructure. Alongside my coursework, I build hands-on academic and technical projects in USB device security, system port identification, network monitoring, and OpenVPN connectivity.',
    'My goal is to develop practical technical skills and build secure, intelligent solutions while preparing for entry-level opportunities in cybersecurity, Gen AI development, and cloud & IT support.',
  ],
  pillars: [
    {
      title: 'Learning',
      description: 'Building core foundations in CIA triad, networking, Linux, and MySQL log querying.',
      icon: 'BookOpen',
    },
    {
      title: 'Practicing',
      description: 'Hands-on labs in OpenVPN, Windows Event Viewer, firewalls, and port inspection.',
      icon: 'Terminal',
    },
    {
      title: 'Building',
      description: 'Creating security utilities, network agents, and LLM-powered tools with Python & APIs.',
      icon: 'Cpu',
    },
    {
      title: 'Growing',
      description: 'Preparing for SOC Analyst (L1), Junior Gen AI Developer, and Cloud/IT roles.',
      icon: 'TrendingUp',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    icon: 'Shield',
    courseNote: 'TechPath Course (In Progress)',
    skills: [
      { name: 'CIA Triad', inProgress: false },
      { name: 'Threats, Vulnerabilities & Risk', inProgress: false },
      { name: 'Firewalls & VPN Concepts', inProgress: false },
      { name: 'USB / Device Security', inProgress: false },
      { name: 'Windows Accounts & Event Viewer', inProgress: false },
      { name: 'Linux Permissions', inProgress: true },
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    icon: 'Network',
    courseNote: 'TechPath Course (In Progress)',
    skills: [
      { name: 'TCP/IP Model', inProgress: false },
      { name: 'IP & MAC Addresses', inProgress: false },
      { name: 'Packets & Common Ports', inProgress: false },
      { name: 'DNS & HTTP/HTTPS', inProgress: false },
      { name: 'Network Monitoring Basics', inProgress: false },
      { name: 'OpenVPN', inProgress: false },
    ],
  },
  {
    id: 'genai',
    title: 'Gen AI & Agentic AI',
    icon: 'Bot',
    skills: [
      { name: 'LLM-Powered Tools', inProgress: false },
      { name: 'AI Agents', inProgress: false },
      { name: 'Prompt Engineering', inProgress: false },
      { name: 'LLM APIs', inProgress: false },
      { name: 'AI-Assisted Log Review', inProgress: false },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    icon: 'Cloud',
    skills: [
      { name: 'GitHub', inProgress: false },
      { name: 'CI/CD Pipelines', inProgress: false },
      { name: 'GitHub Actions', inProgress: false },
      { name: 'Microsoft Azure Services', inProgress: false },
      { name: 'Application Deployment', inProgress: false },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    skills: [
      { name: 'C', inProgress: false },
      { name: 'C++', inProgress: false },
      { name: 'Python', inProgress: false },
      { name: 'Java', inProgress: false },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'Wrench',
    skills: [
      { name: 'MySQL Basics (Log Filtering)', inProgress: true },
      { name: 'Linux Command Line', inProgress: true },
      { name: 'MS Office (Word, Excel, PowerPoint)', inProgress: false },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'usb-security-manager',
    title: 'USB Security Manager',
    description:
      'Developed a project focused on USB device security and management to help monitor and control external USB device usage.',
    icon: 'Usb',
    category: 'Device Security',
    tags: ['USB Security', 'Device Management', 'Endpoint Safety'],
    githubUrl: null,
  },
  {
    id: 'system-port-finder',
    title: 'System Port Finder',
    description:
      'Built a tool to identify active ports and services used on a system, supporting basic system and network visibility.',
    icon: 'ScanSearch',
    category: 'System & Ports',
    tags: ['Ports & Services', 'TCP/IP', 'System Inspection'],
    githubUrl: null,
  },
  {
    id: 'network-agent',
    title: 'Network Agent',
    description:
      'Developed a project focused on network management and monitoring to observe connectivity and network status.',
    icon: 'Activity',
    category: 'Network Monitoring',
    tags: ['Network Monitoring', 'Agentic AI / Automation', 'Connectivity'],
    githubUrl: null,
  },
  {
    id: 'openvpn-connectivity',
    title: 'OpenVPN Connectivity',
    description:
      'Configured OpenVPN connectivity between a mobile phone and a computer to establish an encrypted tunnel.',
    icon: 'Lock',
    category: 'VPN & Tunneling',
    tags: ['OpenVPN', 'VPN Concepts', 'Cross-Device Setup'],
    githubUrl: null,
  },
  {
    id: 'cyber-path-roadmap',
    title: 'Cyber Path Roadmap',
    description:
      'Created a structured roadmap for learning core cybersecurity topics, networking fundamentals, and practical security skills.',
    icon: 'Map',
    category: 'Learning Architecture',
    tags: ['Cybersecurity Roadmap', 'CIA Triad', 'Structured Learning'],
    githubUrl: null,
  },
];

export const TRAINING = [
  {
    title: 'Cybersecurity Certification Course',
    institution: 'TechPath Research and Development Pvt Ltd',
    status: 'Currently pursuing',
    details:
      'Covering security fundamentals (CIA triad, threats, vulnerabilities, risk, firewalls, VPN, USB security, Windows Event Viewer, Linux permissions), networking (TCP/IP, IP/MAC, DNS, HTTP/HTTPS, ports, OpenVPN), and Linux command line.',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'MP Institute of Management and Computer Application',
    period: 'Expected 2027',
    status: 'In Progress',
  },
  {
    degree: 'Intermediate / Class XII',
    institution: 'Ram Manohar Lohia Inter College',
    period: '2024',
    status: 'Completed',
  },
  {
    degree: 'High School / Class X',
    institution: 'B. R. Ambedkar Inter College',
    period: '2022',
    status: 'Completed',
  },
];

export const CAREER_GOALS = [
  { title: 'SOC Analyst L1', track: 'Cybersecurity', icon: 'ShieldAlert' },
  { title: 'Security Analyst Trainee', track: 'Cybersecurity', icon: 'ShieldCheck' },
  { title: 'Junior Gen AI Developer', track: 'Gen AI', icon: 'Sparkles' },
  { title: 'AI Engineer Trainee', track: 'Agentic AI', icon: 'Bot' },
  { title: 'Cloud / DevOps Trainee', track: 'Cloud & CI/CD', icon: 'CloudCog' },
  { title: 'Network Support Engineer', track: 'Networking', icon: 'Network' },
  { title: 'IT Support / Helpdesk', track: 'IT Infrastructure', icon: 'Headset' },
  { title: 'System Administrator Trainee', track: 'Systems', icon: 'Server' },
];

export const STATS = [
  {
    value: '5+',
    label: 'Hands-On Projects',
    detail: 'Security, ports, networking & VPN',
  },
  {
    value: '6',
    label: 'Core Tech Domains',
    detail: 'Cyber, Net, Gen AI, Cloud, Code, Tools',
  },
  {
    value: '28+',
    label: 'Technical Skills',
    detail: 'Practiced & actively expanding',
  },
  {
    value: '2027',
    label: 'BCA Graduation',
    detail: 'MP Institute + TechPath Cyber Course',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What roles and opportunities are you currently looking for?',
    answer:
      'I am actively seeking internships, trainee programs, and entry-level opportunities across SOC Operations (SOC Analyst L1 / Security Analyst Trainee), Gen AI & Agentic AI Development, Cloud / DevOps Trainee, Network Support, and IT Infrastructure / System Administration.',
  },
  {
    question: 'What is your current educational and certification status?',
    answer:
      'I am pursuing a Bachelor of Computer Applications (BCA, expected 2027) at MP Institute of Management and Computer Application, alongside a Cybersecurity Certification Course at TechPath Research and Development Pvt Ltd.',
  },
  {
    question: 'What practical cybersecurity and networking skills have you practiced?',
    answer:
      'Through coursework and hands-on labs, I have practiced the CIA triad, threats & risk fundamentals, firewalls, OpenVPN cross-device tunneling, USB device security, Windows Accounts & Event Viewer, TCP/IP, DNS, HTTP/HTTPS, active port inspection, and Linux permissions & CLI (in progress).',
  },
  {
    question: 'How do you combine Cybersecurity with Gen AI & Cloud?',
    answer:
      'Alongside security and networking, I explore LLM-powered tools, AI agents, prompt engineering, and AI-assisted log review using Python and LLM APIs, while using GitHub, GitHub Actions, CI/CD workflows, and Microsoft Azure services for application deployment.',
  },
];
