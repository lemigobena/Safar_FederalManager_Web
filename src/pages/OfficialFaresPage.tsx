import { useState } from 'react';
import type { OfficialRoute } from '../types';

interface OfficialFaresPageProps {
  routes: OfficialRoute[];
  onUpdateFare: (routeId: string, newFare: number) => void;
}

export function OfficialFaresPage({ routes, onUpdateFare }: OfficialFaresPageProps) {
  const [fareDrafts, setFareDrafts] = useState<Record<string, number>>({});

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Official Fares</h1>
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
