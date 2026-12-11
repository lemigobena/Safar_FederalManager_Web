import { useState, type FormEvent } from 'react';
import type { RegionalManagerAccount } from '../types';

interface RegionalManagersPageProps {
  regionalManagers: RegionalManagerAccount[];
  onAddRegionalManager: (rm: Omit<RegionalManagerAccount, 'id' | 'stationsCount'>) => void;
}

export function RegionalManagersPage({ regionalManagers, onAddRegionalManager }: RegionalManagersPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [region, setRegion] = useState('');

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    onAddRegionalManager({ name, email, region });
    setName(''); setEmail(''); setRegion('');
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Regional Managers</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 20, marginBottom: 24, alignItems: 'start' }}>
        <form className="card" onSubmit={handleAdd}>
          <h2 style={{ fontSize: '1rem', marginBottom: 12 }}>Register Regional Manager</h2>
          <div className="form-group"><label htmlFor="rm-n">Full Name</label><input id="rm-n" required value={name} onChange={(e) => setName(e.target.value)} /></div>
          <div className="form-group"><label htmlFor="rm-e">Email</label><input id="rm-e" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div className="form-group"><label htmlFor="rm-r">Region</label><input id="rm-r" required value={region} onChange={(e) => setRegion(e.target.value)} /></div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Create Regional Manager</button>
        </form>

        <div tabIndex={0} role="region" aria-labelledby="rm-cap" className="table-wrapper">
          <table>
            <caption id="rm-cap" style={{ textAlign: 'left', padding: '12px 14px', fontWeight: 700 }}>Regional Managers</caption>
            <thead><tr><th>Name</th><th>Region</th><th>Email</th><th>Stations</th></tr></thead>
            <tbody>
              {regionalManagers.map((rm) => (
                <tr key={rm.id}>
                  <td><strong>{rm.name}</strong></td>
                  <td>{rm.region}</td>
                  <td className="mono">{rm.email}</td>
                  <td className="tabular">{rm.stationsCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
