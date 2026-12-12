import { useRef, useState, type FormEvent } from 'react';
import { loginFederalManager, type LoginFailure } from '../api/auth.api';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { TRANSLATIONS } from '../i18n/translations';
import type { FederalUser, Language } from '../types';

interface LoginPageProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  onLogin: (user: FederalUser) => void;
}

type EmailError = 'emailRequired' | 'emailInvalid';
type FormError = LoginFailure | { code: 'UNAVAILABLE' };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(email: string): EmailError | null {
  if (!email.trim()) return 'emailRequired';
  return EMAIL_PATTERN.test(email.trim()) ? null : 'emailInvalid';
}

export function LoginPage({ lang, onLangChange, onLogin }: LoginPageProps) {
  const t = TRANSLATIONS[lang].login;
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState<EmailError | null>(null);
  const [passwordMissing, setPasswordMissing] = useState(false);
  const [formError, setFormError] = useState<FormError | null>(null);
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
        return t.invalidCredentials(error.attemptsLeft);
      case 'ACCOUNT_LOCKED':
        return t.lockedOut(error.minutesLeft);
      case 'UNAVAILABLE':
        return t.unavailable;
    }
  };

  const rejected = formError?.code === 'INVALID_CREDENTIALS';

  return (
    <div className="login-page">
      <section className="login-brand">
        <p className="login-brand-name">SAFAR</p>
        <p className="login-brand-portal">{t.portal}</p>
        <p className="login-brand-tagline">
          {t.taglineLine1}
          <br />
          {t.taglineLine2}
        </p>
        <p className="login-brand-ministry">{t.ministry}</p>
      </section>

      <main className="login-main">
        <form className="login-card" onSubmit={handleSubmit} noValidate>
          <LanguageSwitcher
            variant="card"
            lang={lang}
            label={TRANSLATIONS[lang].languageSwitcher}
            onChange={onLangChange}
          />
          <h1 className="page-title">{t.heading}</h1>
          <p className="page-subtitle">{t.subtitle}</p>

          <div className="login-field">
            <label htmlFor="fm-email">{t.email}</label>
            <input
              ref={emailRef}
              id="fm-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailError(null);
              }}
              aria-invalid={emailError !== null || rejected}
              aria-describedby={emailError ? 'fm-email-error' : undefined}
            />
            {emailError && <p id="fm-email-error" className="field-error">{t[emailError]}</p>}
          </div>

          <div className="login-field">
            <label htmlFor="fm-password">{t.password}</label>
            <div className="password-field">
              <input
                ref={passwordRef}
                id="fm-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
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
                className="password-toggle"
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
            {passwordMissing && <p id="fm-password-error" className="field-error">{t.passwordRequired}</p>}
          </div>

          {formError && <p className="login-alert" role="alert">{formErrorText(formError)}</p>}

          <button type="submit" className="btn btn-primary login-submit" disabled={submitting}>
            {submitting ? t.submitting : t.submit}
          </button>

          <p className="login-note">
            {t.provisioned}
            <br />
            {t.noSelfRegistration}
          </p>
        </form>
      </main>
    </div>
  );
}
