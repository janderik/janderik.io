export interface Project {
  title: string;
  description: string;
  tech: string[];
  repo: string;
  icon: string;
}

export const projects: Project[] = [
  {
    title: 'Sentinel Eye',
    description: 'SIEM-based threat detection platform with real-time alerting, log correlation, and incident response orchestration for enterprise environments.',
    tech: ['Python', 'ELK Stack', 'Docker', 'Kafka'],
    repo: 'https://github.com/janderik/sentinel-eye',
    icon: '🛡️',
  },
  {
    title: 'Threat Pulse',
    description: 'Automated threat intelligence feed aggregator that pulls, normalizes, and enriches IoCs from multiple OSINT sources with live dashboards.',
    tech: ['Python', 'Redis', 'React', 'PostgreSQL'],
    repo: 'https://github.com/janderik/threat-pulse',
    icon: '📡',
  },
  {
    title: 'Data Guardian',
    description: 'Data loss prevention toolkit with file integrity monitoring, USB audit logging, and policy-based access enforcement for endpoints.',
    tech: ['C#', '.NET', 'SQLite', 'WMI'],
    repo: 'https://github.com/janderik/data-guardian',
    icon: '🔒',
  },
  {
    title: 'Forensis',
    description: 'Digital forensics automation framework for disk imaging, memory analysis, registry extraction, and timeline reconstruction.',
    tech: ['Python', 'LibVirt', 'Sleuth Kit', 'Volatility'],
    repo: 'https://github.com/janderik/forensis',
    icon: '🔍',
  },
  {
    title: 'Vuln Forge',
    description: 'Vulnerability research and PoC development environment with configurable vulnerable containers and automated exploitation pipelines.',
    tech: ['Docker', 'Python', 'Terraform', 'Metasploit'],
    repo: 'https://github.com/janderik/vuln-forge',
    icon: '⚔️',
  },
  {
    title: 'Crypta Pipe',
    description: 'Encrypted data pipeline toolkit supporting AES-256, ChaCha20, and multi-factor key derivation for secure data transit and storage.',
    tech: ['Go', 'Rust', 'NaCl', 'gRPC'],
    repo: 'https://github.com/janderik/crypta-pipe',
    icon: '🔐',
  },
  {
    title: 'Log Sentinel',
    description: 'Centralized log aggregation and analysis platform with anomaly detection using ML, real-time search, and compliance reporting.',
    tech: ['Go', 'Elasticsearch', 'Kibana', 'TensorFlow'],
    repo: 'https://github.com/janderik/log-sentinel',
    icon: '📊',
  },
];
