import { ArrowUp, Mail, MapPin, Phone, Shield } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#top" className="brand" style={{ marginBottom: '12px' }}>
              <span className="brand-badge">
                <Shield size={18} />
              </span>
              <span className="brand-text-wrap">
                <span>
                  ANANT <span className="cyan-accent">KUMAR</span>
                </span>
                <span className="brand-sub">Cyber &amp; Gen AI</span>
              </span>
            </a>
            <p style={{ margin: '12px 0 0', color: 'var(--text-dim)', fontSize: '0.88rem', maxWidth: '300px' }}>
              {PROFILE.headline}
            </p>
          </div>

          <div>
            <div className="footer-col-title">Navigation</div>
            <ul className="footer-links">
              <li><a href="#about" className="footer-link">About</a></li>
              <li><a href="#skills" className="footer-link">Technical Skills</a></li>
              <li><a href="#projects" className="footer-link">Projects</a></li>
              <li><a href="#education" className="footer-link">Education</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Explore</div>
            <ul className="footer-links">
              <li><a href="#goals" className="footer-link">Career Goals</a></li>
              <li><a href="#faq" className="footer-link">FAQ</a></li>
              <li><a href="#contact" className="footer-link">Contact</a></li>
              <li>
                <a
                  href={PROFILE.resumeUrl}
                  download="Anant_Kumar_Resume.pdf"
                  className="footer-link"
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Direct Info</div>
            <ul className="footer-links">
              <li>
                <a href={`mailto:${PROFILE.email}`} className="footer-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                  <Mail size={14} className="cyan-accent" />
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <span className="footer-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                  <Phone size={14} className="cyan-accent" />
                  {PROFILE.phone}
                </span>
              </li>
              <li>
                <span className="footer-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                  <MapPin size={14} className="cyan-accent" />
                  Chandauli, UP, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {CURRENT_YEAR} {PROFILE.name}. All rights reserved.
          </span>

          <a href="#top" className="btn btn-ghost btn-sm">
            <ArrowUp size={15} />
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
