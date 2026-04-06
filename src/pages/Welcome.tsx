import React from 'react';
import { Button } from '../components/Button';
import { APP_VARIANT_CONFIG } from '../config/appVariant';
import './Welcome.css';
import { Stethoscope } from 'lucide-react';

interface WelcomeProps {
  onNext: () => void;
  onBack: () => void;
  onPartnerView: () => void;
  showPartnerView: boolean;
}

export const Welcome: React.FC<WelcomeProps> = ({ onNext, onBack, onPartnerView, showPartnerView }) => {
  const personalTone = APP_VARIANT_CONFIG.features.personalTone;
  const welcomeHighlights = personalTone
    ? ['Shift support', 'Partner care', 'Focus resets']
    : ['Hydration', 'Shift tracking', 'Recovery habits'];

  return (
    <div className="welcome-container">
      <div className="welcome-kicker-row">
        <span className="welcome-kicker">{personalTone ? 'Private Care Board' : 'Care Essentials'}</span>
        <span className="welcome-kicker secondary">{showPartnerView ? 'Personal Mode' : 'Simple Mode'}</span>
      </div>

      <div className="welcome-graphics">
        <div className="welcome-circle main-circle">
          <Stethoscope size={64} className="welcome-illustration" />
        </div>
        <div className="welcome-data-card welcome-data-card-primary">
          <span>Ready</span>
          <strong>{personalTone ? 'For long shifts' : 'For everyday care'}</strong>
        </div>
        <div className="welcome-data-card welcome-data-card-secondary">
          <span>Tracks</span>
          <strong>{personalTone ? 'Rest, meals, study' : 'The basics that matter'}</strong>
        </div>
        <div className="welcome-circle decor-1"></div>
        <div className="welcome-circle decor-2"></div>
      </div>

      <div className="welcome-text-section">
        <p className="welcome-eyebrow">{personalTone ? 'Soft support, built into the day' : 'A calm tool for staying steady'}</p>
        <h1 className="welcome-heading">
          {personalTone ? 'This is for you, baby.' : 'Your simple care space.'}
        </h1>
        <p className="welcome-description">
          {personalTone ? (
            <>
              For your long shifts, pagod days, and quiet moments.
              <br />
              A small space where you can pause, breathe,
              <br />
              and remember someone&apos;s always here for you.
            </>
          ) : (
            <>
              Track your basics for long shifts, busy days, and recovery time.
              <br />
              A calm space for hydration, meals, mood,
              <br />
              sleep, notes, and focus.
            </>
          )}
        </p>

        <div className="welcome-highlights">
          {welcomeHighlights.map((highlight) => (
            <span key={highlight}>{highlight}</span>
          ))}
        </div>
      </div>

      <div className="welcome-actions">
        <Button variant="primary" fullWidth onClick={onNext} className="mb-12">Get Started</Button>
        {showPartnerView && (
          <Button variant="outline" fullWidth onClick={onPartnerView} className="mb-12">Partner View</Button>
        )}
        <Button variant="ghost" fullWidth onClick={onBack}>Go back</Button>
      </div>
    </div>
  );
};
