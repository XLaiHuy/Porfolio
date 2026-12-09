import { useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { PROFILE_META } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';
import { Icon } from './fx/Icons';
import { NetworkCanvas } from './fx/NetworkCanvas';
import { Reveal, WordHeading } from './fx/Reveal';

export function Contact() {
  const { lang, t } = usePreferences();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    trackEvent('contact_email_copy', { source: 'contact' });
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE_META.email).then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      });
    }
  };

  return (
    <footer data-section-id="contact" className="section band-navy">
      <div style={{ position: 'absolute', inset: 0, zIndex: -1, overflow: 'hidden', pointerEvents: 'none' }}>
        <NetworkCanvas variant="hero" density={0.72} />
      </div>
      <div className="container">
        <Reveal>
          <div className="reveal-item scroll-glide-in" style={{ maxWidth: '42rem' }}>
            <WordHeading text={t.contact.title} />
            <p className="section-subtitle">{t.contact.subtitle}</p>
          </div>

          <div
            className="reveal-item scroll-glide-in"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginTop: '1.65rem',
            }}
          >
            <a
              href={`mailto:${PROFILE_META.email}`}
              className="btn-primary magnetic"
              onClick={() => trackEvent('contact_email_click', { source: 'contact' })}
            >
              <Icon name="mail" size={16} />
              <span>{t.contact.emailMe} ({PROFILE_META.email})</span>
            </a>

            <button type="button" onClick={handleCopy} className="btn-on-dark magnetic">
              <Icon name={copied ? 'check' : 'copy'} size={16} />
              <span>{copied ? t.contact.copiedEmail : t.contact.copyEmail}</span>
            </button>

            <a
              href={`tel:${PROFILE_META.phone.replace(/\s+/g, '')}`}
              className="btn-on-dark magnetic"
              onClick={() => trackEvent('contact_phone_click', { source: 'contact' })}
            >
              <Icon name="phone" size={16} />
              <span>{PROFILE_META.phone}</span>
            </a>

            <a
              href={PROFILE_META.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-dark magnetic"
            >
              <Icon name="github" size={16} />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE_META.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-dark magnetic"
            >
              <Icon name="external" size={16} />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE_META.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-dark magnetic"
              onClick={() => trackEvent('cv_download', { source: 'contact' })}
            >
              <Icon name="download" size={16} />
              <span>{t.contact.downloadResume}</span>
            </a>
          </div>
        </Reveal>

        <div
          style={{
            marginTop: '2.75rem',
            paddingTop: '1.25rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.14)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontSize: '0.84rem',
            color: 'rgba(199, 224, 248, 0.78)',
          }}
        >
          <span>{t.contact.footerNote}</span>
          <span>{PROFILE_META.location[lang]}</span>
        </div>
      </div>
    </footer>
  );
}
