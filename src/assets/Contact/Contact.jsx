import { useState } from 'react';
import { FaFacebook, FaYoutube, FaLinkedin, FaGithub } from 'react-icons/fa';
import { useReveal } from '../Tools/useStaggerReveal';
import './Contact.css';

const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com/DaredEvily', icon: FaGithub },
  { name: 'YouTube', href: 'https://www.youtube.com/@ahmadgamal6802', icon: FaYoutube },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ahmed-gamal-fattouh-88589a293/',
    icon: FaLinkedin,
  },
  { name: 'Facebook', href: 'https://www.facebook.com/hackerCBI', icon: FaFacebook },
];

const INITIAL_FORM = { name: '', email: '', message: '' };

const Contact = () => {
  const headerRef = useReveal();
  const cardRef = useReveal(100);

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      nextErrors.message = 'Please write a short message (at least 5 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitted({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    setCopied(false);
    setForm(INITIAL_FORM);
  };

  const handleCopy = async () => {
    if (!submitted) return;
    const text = `Hi Ahmed,\n\nFrom: ${submitted.name} (${submitted.email})\n\n${submitted.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-header" ref={headerRef}>
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle">
            Have a question or want to work together? Send me a message.
          </p>
        </div>

        <div className="contact-card" ref={cardRef}>
          {submitted ? (
            <div className="contact-success" role="status" aria-live="polite">
              <h4>Message Ready, {submitted.name}</h4>
              <p>Copy your formatted message below or reach out on any social profile.</p>
              <div className="contact-preview">
                <div className="contact-preview-meta">
                  <span>{submitted.name}</span>
                  <span>{submitted.email}</span>
                </div>
                <p>{submitted.message}</p>
              </div>
              <div className="contact-footer-row">
                <div className="contact-success-actions">
                  <button type="button" className="contact-submit-btn" onClick={handleCopy}>
                    {copied ? 'Copied!' : 'Copy Message'}
                  </button>
                  <button
                    type="button"
                    className="contact-reset-btn"
                    onClick={() => setSubmitted(null)}
                  >
                    New Message
                  </button>
                </div>
                <div className="social">
                  {SOCIAL_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.name}
                      >
                        <Icon />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  required
                />
                {errors.name && (
                  <span className="field-error" id="name-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  required
                />
                {errors.email && (
                  <span className="field-error" id="email-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  required
                />
                {errors.message && (
                  <span className="field-error" id="message-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <div className="contact-footer-row">
                <button type="submit" className="contact-submit-btn">
                  Send Message
                </button>
                <div className="social">
                  {SOCIAL_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.name}
                      >
                        <Icon />
                      </a>
                    );
                  })}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
