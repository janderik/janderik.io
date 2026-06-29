import Terminal from './Terminal';

const commands = [
  { cmd: 'whoami', output: '>>> Jandérik Marins' },
  {
    cmd: 'cat /etc/skills',
    output: [
      '- Offensive Security & Pentesting',
      '- Digital Forensics & Incident Response',
      '- Threat Intelligence & OSINT',
      '- Malware Analysis & Reverse Engineering',
      '- Full-Stack Development',
      '- Data Engineering & Analytics',
    ],
  },
  { cmd: 'cat /etc/bio', output: [
    'Dedicated cybersecurity professional with expertise in',
    'offensive security, digital forensics, and incident',
    'response. Passionate about protecting systems and data',
    'through proactive defense and continuous research.',
  ]},
  { cmd: './contact.sh', output: [
    '>>> janderik@email.com',
    '>>> linkedin.com/in/j4nderik',
  ]},
];

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-container">
        <h2 className="section-title">
          <span className="title-hash">#</span> about<span className="title-cursor">_</span>
        </h2>
        <p className="section-subtitle">Whoami — get to know the person behind the terminal</p>
        <Terminal commands={commands} prompt="root@janderik:~#" />
      </div>
    </section>
  );
}
