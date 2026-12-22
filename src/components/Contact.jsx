import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motionConstants';
import { SectionHeaderReveal } from './MotionPrimitives';

const RESUME_HIGHLIGHTS = [
  'BCA Student (Expected 2027) — MP Institute of Management and Computer Application',
  'Cybersecurity Certification Course — TechPath Research and Development Pvt Ltd',
  '5+ Hands-On Projects in Security, Networking & OpenVPN',
  '28+ Skills across Security, Gen AI, Cloud & Programming',
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleQuickMessage = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Recruiter / Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeaderReveal>
          <span className="section-eyebrow">
            <Send size={14} />
            Contact
          </span>
          <h2 className="section-title gradient-text">Let&apos;s Connect</h2>
          <p className="section-subtitle">
            Open to internships, trainee programs, and entry-level roles in SOC Operations, Cybersecurity, Gen AI, and Cloud / IT Support.
          </p>
        </SectionHeaderReveal>

        <div className="contact-grid">
          <motion.div
            className="cyber-card contact-card"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          >
            <h3 style={{ fontSize: '1.25rem', marginBottom: '6px' }}>Direct Contact Details</h3>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
              Reach out directly via email, phone, or send a quick message below.
            </p>

            <div className="contact-list">
              <div className="contact-row">
                <div className="contact-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">{PROFILE.email}</div>
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-icon">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="contact-label">Phone</div>
                  <div className="contact-value">{PROFILE.phone}</div>
                </div>
              </div>

              <div className="contact-row contact-row-full">
                <div className="contact-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="contact-label">Location</div>
                  <div className="contact-value">{PROFILE.location}</div>
                </div>
              </div>
            </div>

            <div className="contact-actions" style={{ marginBottom: '22px' }}>
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <Mail size={17} />
                Email Anant
              </a>
              <button type="button" onClick={handleCopyEmail} className="btn btn-secondary">
                {copied ? <Check size={17} /> : <Copy size={17} />}
                {copied ? 'Email Copied' : 'Copy Email'}
              </button>
            </div>

            <form className="contact-form" onSubmit={handleQuickMessage}>
              <div className="contact-form-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Hiring Manager"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="form-input"
                    placeholder="you@company.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  placeholder="Share role details, internship opportunity, or project inquiry..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <div>
                <button type="submit" className="btn btn-secondary">
                  <Send size={16} />
                  {submitted ? 'Opening Email Client...' : 'Send via Email App'}
                </button>
              </div>
            </form>
          </motion.div>

          <motion.div
            className="cyber-card resume-box"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
          >
            <div>
              <div className="skill-icon-box" style={{ marginBottom: '16px' }}>
                <FileText size={22} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Resume / CV (PDF)</h3>
              <p style={{ margin: '0 0 18px', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Download or view Anant Kumar&apos;s complete resume including education, TechPath cybersecurity training, technical skills, and academic projects.
              </p>

              <div className="resume-highlights">
                {RESUME_HIGHLIGHTS.map((item) => (
                  <div key={item} className="resume-highlight-item">
                    <CheckCircle2 size={16} className="cyan-accent" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-actions">
              <a
                href={PROFILE.resumeUrl}
                download="Anant_Kumar_Resume.pdf"
                className="btn btn-primary"
              >
                <Download size={17} />
                Download Resume PDF
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <ExternalLink size={17} />
                View PDF
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
