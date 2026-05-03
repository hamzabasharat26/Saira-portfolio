import { Linkedin, Github, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-divider" />
        <div className="footer-inner">
          <div className="footer-left">
            <span className="footer-isg">ISG</span>
            <div>
              <p>© 2025 Ismat Saira Gillani</p>
              <p className="footer-sub">Research Data Analyst · AI Engineer · Seattle, WA</p>
            </div>
          </div>
          <div className="footer-social">
            <a
              href="https://www.linkedin.com/in/saira-gillani/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://github.com/sairagillani18k"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a href="mailto:gillani.saira002@gmail.com" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
