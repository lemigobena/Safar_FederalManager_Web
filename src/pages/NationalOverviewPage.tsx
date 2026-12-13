import { useState, type FormEvent } from 'react';
import type { OfficialRoute, RegionalManagerAccount } from '../types';

interface NationalOverviewPageProps {
  regionalManagers: RegionalManagerAccount[];
  routes: OfficialRoute[];
  onUpdateFare: (routeId: string, newFare: number) => void;
  onAddRegionalManager: (rm: Omit<RegionalManagerAccount, 'id' | 'stationsCount'>) => void;
}

export function NationalOverviewPage({
  regionalManagers,
  routes,
  onUpdateFare,
  onAddRegionalManager,
}: NationalOverviewPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [region, setRegion] = useState('');
  const [fareDrafts, setFareDrafts] = useState<Record<string, number>>({});

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    onAddRegionalManager({ name, email, region });
    setName(''); setEmail(''); setRegion('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Regions &amp; Official Ministry Fares</h1>
          <p className="page-subtitle">Manage Regional Managers and set official intercity tariffs (ETB)</p>
        </div>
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

      <div tabIndex={0} role="region" aria-labelledby="fares-cap" className="table-wrapper">
        <table>
          <caption id="fares-cap" style={{ textAlign: 'left', padding: '12px 14px', fontWeight: 700 }}>Official Intercity Fares</caption>
          <thead><tr><th>Corridor</th><th>Distance</th><th>Official Fare</th><th>Update Tariff</th></tr></thead>
          <tbody>
            {routes.map((r) => (
              <tr key={r.id}>
                <td><strong>{r.origin} → {r.destination}</strong></td>
                <td className="tabular">{r.distanceKm} km</td>
                <td className="tabular"><strong>{r.officialFareEtb} ETB</strong></td>
                <td>
                  <div style={{ display: 'flex', gap: 6, maxWidth: 240 }}>
                    <input
                      type="number"
                      min={1}
                      aria-label={`New fare for ${r.origin} to ${r.destination}`}
                      value={fareDrafts[r.id] ?? r.officialFareEtb}
                      onChange={(e) => setFareDrafts((p) => ({ ...p, [r.id]: Number(e.target.value) }))}
                    />
                    <button type="button" className="btn btn-outline" onClick={() => onUpdateFare(r.id, fareDrafts[r.id] ?? r.officialFareEtb)}>
                      Save
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
