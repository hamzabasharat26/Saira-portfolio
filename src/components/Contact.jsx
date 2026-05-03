import { Mail, Linkedin, Github, Download } from 'lucide-react';

const CARDS = [
  {
    label: 'Email',
    value: 'gillani.saira002@gmail.com',
    href: 'mailto:gillani.saira002@gmail.com',
    Icon: Mail,
    color: 'var(--accent-blue)',
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/saira-gillani',
    href: 'https://www.linkedin.com/in/saira-gillani/',
    Icon: Linkedin,
    color: 'var(--accent-sky)',
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/sairagillani18k',
    href: 'https://github.com/sairagillani18k',
    Icon: Github,
    color: 'var(--accent-purple)',
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" data-section="contact" className="contact">
      <div className="container">
        <span className="eyebrow">// GET.IN.TOUCH</span>
        <h2 className="section-heading gradient-text">Let&apos;s Build Something Together</h2>
        <p className="section-subtitle" style={{ marginInline: 'auto' }}>
          Open to Data Analyst, Research Analyst, BI Analyst, and AI Engineer opportunities.
          Based in Seattle, WA — open to remote.
        </p>

        <div className="contact-cards">
          {CARDS.map(({ label, value, href, Icon, color, external }) => (
            <a
              key={label}
              className="contact-card"
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
              style={{ '--card-accent': color }}
            >
              <div className="contact-icon">
                <Icon size={22} />
              </div>
              <div className="contact-label">{label}</div>
              <div className="contact-value">{value}</div>
            </a>
          ))}
        </div>

        <div className="contact-cta">
          <a href="/resume.pdf" download className="btn btn-primary btn-magnetic">
            <Download size={16} />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
