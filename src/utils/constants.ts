export const PERSONAL = {
  name: 'Jandérik Marins',
  title: 'Cybersecurity | DFIR | Data Forensics',
  email: 'janderik@email.com',
  location: 'Brazil',
  github: 'https://github.com/janderik',
  linkedin: 'https://linkedin.com/in/j4nderik',
  tryhackme: 'https://tryhackme.com/p/janderik',
} as const;

export const SECTIONS = [
  'hero', 'about', 'skills', 'projects', 'certifications', 'contact',
] as const;

export const SKILLS = [
  { name: 'HTML5', icon: '🌐', desc: 'Semantic markup, accessibility, SEO' },
  { name: 'CSS3', icon: '🎨', desc: 'Flexbox, Grid, animations, responsive' },
  { name: 'JavaScript', icon: '⚡', desc: 'ES6+, async, DOM manipulation' },
  { name: 'TypeScript', icon: '📘', desc: 'Type safety, generics, interfaces' },
  { name: 'Python', icon: '🐍', desc: 'Automation, scripting, data analysis' },
  { name: 'React', icon: '⚛️', desc: 'Hooks, state management, JSX' },
  { name: 'Node.js', icon: '🖥️', desc: 'REST APIs, backend services' },
  { name: 'Kali Linux', icon: '🐉', desc: 'Pentesting, recon, exploitation' },
  { name: 'Bash', icon: '⌨️', desc: 'Shell scripting, automation' },
  { name: 'Docker', icon: '🐳', desc: 'Containerization, Dockerfiles' },
  { name: 'Git', icon: '🔀', desc: 'Version control, collaboration' },
  { name: 'SQL', icon: '🗄️', desc: 'Queries, database forensics' },
] as const;

export const CERTIFICATIONS = [
  {
    title: 'Certified Ethical Hacker (CEH)',
    issuer: 'EC-Council',
    date: '2024',
    status: 'certified',
    color: '#ffb000',
  },
  {
    title: 'Computer Hacking Forensic Investigator (CHFI)',
    issuer: 'EC-Council',
    date: '2024',
    status: 'certified',
    color: '#0affed',
  },
  {
    title: 'OSCP',
    issuer: 'Offensive Security',
    date: 'In Progress',
    status: 'in-progress',
    color: '#ff3355',
  },
] as const;

export const TERMINAL_COMMANDS = [
  { cmd: 'whoami', output: '>>> Jandérik Marins' },
  { cmd: 'cat /etc/skills', output: [
    '- Offensive Security & Pentesting',
    '- Digital Forensics & Incident Response',
    '- Threat Intelligence & OSINT',
    '- Malware Analysis & Reverse Engineering',
    '- Full-Stack Development',
    '- Data Engineering & Analytics',
  ]},
  { cmd: './contact.sh', output: [
    '>>> janderik@email.com',
    '>>> linkedin.com/in/j4nderik',
  ]},
] as const;
