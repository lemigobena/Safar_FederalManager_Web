import { useRef, useState, type FormEvent } from 'react';
import { loginFederalManager, type LoginFailure } from '../api/auth.api';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { MovingRoadScene, useDayNightCycle } from '../components/MovingRoadScene';
import { TRANSLATIONS } from '../i18n/translations';
import type { FederalUser, Language } from '../types';
import { isEmail } from '../utils/validation';
import './LoginPage.css';

interface LoginPageProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  onLogin: (user: FederalUser) => void;
  /** The server ended the last session, so the page says why the user is back here. */
  sessionEnded: boolean;
}

type EmailError = 'emailRequired' | 'emailInvalid';
type FormError = LoginFailure | { code: 'UNAVAILABLE' | 'SESSION_ENDED' };

function validateEmail(email: string): EmailError | null {
  if (!email.trim()) return 'emailRequired';
  return isEmail(email) ? null : 'emailInvalid';
}

export function LoginPage({ lang, onLangChange, onLogin, sessionEnded }: LoginPageProps) {
  const t = TRANSLATIONS[lang].login;
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState<EmailError | null>(null);
  const [passwordMissing, setPasswordMissing] = useState(false);
  const [formError, setFormError] = useState<FormError | null>(sessionEnded ? { code: 'SESSION_ENDED' } : null);
  const time = useDayNightCycle();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextEmailError = validateEmail(email);
    setEmailError(nextEmailError);
    setPasswordMissing(!password);
    setFormError(null);
    if (nextEmailError) {
      emailRef.current?.focus();
      return;
    }
    if (!password) {
      passwordRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const result = await loginFederalManager(email, password);
      if (result.ok) {
        onLogin(result.user);
        return;
      }
      setFormError(result.failure);
    } catch {
      setFormError({ code: 'UNAVAILABLE' });
    }
    setSubmitting(false);
  };

  const formErrorText = (error: FormError) => {
    switch (error.code) {
      case 'INVALID_CREDENTIALS':
        return t.invalidCredentials;
      case 'ACCOUNT_DISABLED':
        return t.accountDisabled;
      case 'TOO_MANY_REQUESTS':
        return t.tooManyRequests;
      case 'SESSION_ENDED':
        return t.sessionEnded;
      case 'ACCOUNT_LOCKED':
        return t.lockedOut(error.minutesLeft);
      case 'UNAVAILABLE':
        return t.unavailable;
    }
  };

  const rejected = formError?.code === 'INVALID_CREDENTIALS';

  return (
    <div className="sf-login-shell" data-time={time}>
      <div className="sf-login-arc" aria-hidden="true" />

      <header className="sf-login-topbar">
        <div className="sf-login-brand-row">
          <img
            src="/safar-logo-horizontal-light.svg"
            alt="Safar"
            className="sf-login-logo-img sf-login-logo-light-pill"
          />
        </div>
        <div className="sf-hero-copy">
          <h2 className="sf-hero-headline">
            Every intercity corridor in
            <br />
            <span className="sf-hero-headline-accent">one clear national view.</span>
          </h2>
          <p className="sf-hero-sub">
            Manage Regional Managers, compare how every region performs, and
            generate trusted Ministry of Logistics reports.
          </p>
        </div>
      </header>

      <div className="sf-login-lang">
        <LanguageSwitcher
          variant="card"
          lang={lang}
          label={TRANSLATIONS[lang].languageSwitcher}
          onChange={onLangChange}
        />
      </div>

      <MovingRoadScene />

      <div className="sf-login-grid">
        <main className="sf-login-card-wrap">
          <form className="sf-login-card" onSubmit={handleSubmit} noValidate>
            <div className="sf-login-card-logo">
              <img
                src="/safar-logo-horizontal-light.svg"
                alt="Safar"
                className="sf-login-card-logo-img sf-login-logo-light-pill"
              />
            </div>

            <h1 className="sf-login-card-title">{lang === 'EN' ? 'Welcome Back' : t.heading}</h1>
            <p className="sf-login-card-subtitle">{lang === 'EN' ? 'Sign in to Safar Federal' : t.subtitle}</p>

            <div className="sf-login-field">
              <label htmlFor="fm-email" className="sf-login-label-sr">
                {t.email}
              </label>
              <div className="sf-login-input-wrap">
                <span className="sf-login-input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="3" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  ref={emailRef}
                  id="fm-email"
                  className="sf-login-input"
                  type="email"
                  autoComplete="username"
                  placeholder={lang === 'EN' ? 'Email address' : t.email}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError(null);
                  }}
                  aria-invalid={emailError !== null || rejected}
                  aria-describedby={emailError ? 'fm-email-error' : undefined}
                />
              </div>
              {emailError && (
                <p id="fm-email-error" className="sf-login-field-error">
                  {t[emailError]}
                </p>
              )}
            </div>

            <div className="sf-login-field">
              <label htmlFor="fm-password" className="sf-login-label-sr">
                {t.password}
              </label>
              <div className="sf-login-input-wrap">
                <span className="sf-login-input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="3" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  ref={passwordRef}
                  id="fm-password"
                  className="sf-login-input has-toggle"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder={lang === 'EN' ? 'Password' : t.password}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordMissing(false);
                  }}
                  aria-invalid={passwordMissing || rejected}
                  aria-describedby={passwordMissing ? 'fm-password-error' : undefined}
                />
                <button
                  type="button"
                  className="sf-login-eye"
                  aria-label={showPassword ? t.hidePassword : t.showPassword}
                  title={showPassword ? t.hidePassword : t.showPassword}
                  onClick={() => setShowPassword((shown) => !shown)}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                    {showPassword && <path d="m4 4 16 16" />}
                  </svg>
                </button>
              </div>
              {passwordMissing && (
                <p id="fm-password-error" className="sf-login-field-error">
                  {t.passwordRequired}
                </p>
              )}
            </div>

            {formError && (
              <p className="sf-login-alert" role="alert">
                {formErrorText(formError)}
              </p>
            )}

            <button
              type="submit"
              className="sf-login-submit"
              disabled={submitting}
              style={{ marginTop: 22 }}
            >
              {!submitting && (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              )}
              <span>{submitting ? t.submitting : t.submit}</span>
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
