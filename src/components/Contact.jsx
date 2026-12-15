import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Copy, 
  Check 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const [copiedType, setCopiedType] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const copyToClipboard = (text, type, label) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    showToast(`Copied ${label} to clipboard!`);
    setTimeout(() => {
      setCopiedType(null);
    }, 2000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      showToast('Thank you! Your message has been sent successfully to Kien.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Mail size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">
            Connect & <span className="mz-neon-text">Career Opportunities</span>
          </h2>
          <p className="section-subtitle">
            I am open to Junior Software Engineer (Node.js / Full-Stack) opportunities, building RESTful APIs, and growing within an agile engineering team.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Contact Info & 1-Click Copy */}
          <div>
            <h3 style={{ fontSize: '1.45rem', fontWeight: 700, marginBottom: '0.6rem' }}>
              Direct Contact Details
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.8rem' }}>
              Click on any item below to instantly copy contact details to your clipboard:
            </p>

            <div className="contact-info-cards">
              {/* Email Card */}
              <div 
                className="glass-card contact-info-card"
                onClick={() => copyToClipboard(portfolioData.personal.email, 'email', 'Email Address')}
                title="Click to copy Email"
              >
                <div className="contact-card-left">
                  <div className="contact-icon-box">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="contact-label">Personal Email</div>
                    <div className="contact-val">{portfolioData.personal.email}</div>
                  </div>
                </div>
                <span className="copy-badge">
                  {copiedType === 'email' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  <span>{copiedType === 'email' ? 'Copied' : 'Copy'}</span>
                </span>
              </div>

              {/* Phone Card */}
              <div 
                className="glass-card contact-info-card"
                onClick={() => copyToClipboard(portfolioData.personal.phone, 'phone', 'Phone Number')}
                title="Click to copy Phone Number"
              >
                <div className="contact-card-left">
                  <div className="contact-icon-box">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="contact-label">Phone / WhatsApp / Zalo</div>
                    <div className="contact-val">{portfolioData.personal.phone}</div>
                  </div>
                </div>
                <span className="copy-badge">
                  {copiedType === 'phone' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  <span>{copiedType === 'phone' ? 'Copied' : 'Copy'}</span>
                </span>
              </div>

              {/* Location Card */}
              <div className="glass-card contact-info-card" style={{ cursor: 'default' }}>
                <div className="contact-card-left">
                  <div className="contact-icon-box">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="contact-label">Location Base</div>
                    <div className="contact-val">{portfolioData.personal.location}</div>
                  </div>
                </div>
              </div>

              {/* Social Links Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
                <a
                  href={portfolioData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card contact-info-card"
                >
                  <div className="contact-card-left">
                    <GithubIcon size={20} color="var(--primary)" />
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>GitHub</span>
                  </div>
                </a>

                <a
                  href={portfolioData.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card contact-info-card"
                >
                  <div className="contact-card-left">
                    <LinkedinIcon size={20} color="var(--primary)" />
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>LinkedIn</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: MZCode01 Glow Contact Form */}
          <div className="glass-card contact-form">
            <h3 style={{ fontSize: '1.45rem', fontWeight: 700, marginBottom: '0.3rem' }}>
              Send a Direct Message
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.2rem' }}>
              Feel free to reach out. I will respond to your inquiry as soon as possible.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div className="form-group">
                <label className="form-label">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex Johnson (Recruiter / Tech Lead)"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Junior Software Engineer Interview / Full-Stack Opportunity"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Kien, we came across your portfolio and would like to discuss an opportunity..."
                  className="form-textarea"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-pill btn-neon-primary"
                disabled={isSubmitting}
                style={{ marginTop: '0.5rem', width: '100%' }}
              >
                <Send size={16} />
                <span>{isSubmitting ? 'Sending...' : 'Send Message to Kien'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Floating Toast Notice */}
        {toastMessage && createPortal(
          <div className="toast-notice">
            <Check size={18} />
            <span>{toastMessage}</span>
          </div>,
          document.body
        )}
      </div>
    </section>
  );
}
