import { useState, type FormEvent } from 'react';

export function LoginPage({ onLogin }: { onLogin: (email: string) => void }) {
  const [email, setEmail] = useState('solomon.mol@safar.gov.et');
  const [password, setPassword] = useState('********');
  const handleSubmit = (e: FormEvent) => { e.preventDefault(); onLogin(email); };

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="brand" style={{ paddingLeft: 0 }}>
          <div className="brand-mark">S</div>
          <div><div className="brand-name">SAFAR</div><div className="brand-role">Ministry of Logistics</div></div>
        </div>
        <h1 style={{ fontSize: '1.25rem', marginBottom: 14 }}>Federal Portal Sign In</h1>
        <div className="form-group"><label htmlFor="fm-email">Ministry Email</label><input id="fm-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div className="form-group"><label htmlFor="fm-pass">Password</label><input id="fm-pass" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Sign In</button>
      </form>
    </div>
  );
}
