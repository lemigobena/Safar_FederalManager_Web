import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { INITIAL_AUDIT_LOGS } from '../api/audit.api';
import { clearSession, loadSession } from '../api/auth.api';
import { INITIAL_OFFICIAL_ROUTES, INITIAL_REGIONAL_MANAGERS } from '../api/regions.api';
import { loadLanguage, saveLanguage } from '../i18n/language';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { AuditLogsPage } from '../pages/AuditLogsPage';
import { DashboardPage } from '../pages/DashboardPage';
import { FlaggedTripsPage } from '../pages/FlaggedTripsPage';
import { LoginPage } from '../pages/LoginPage';
import { MinistryReportsPage } from '../pages/MinistryReportsPage';
import { OfficialFaresPage } from '../pages/OfficialFaresPage';
import { RegionalManagersPage } from '../pages/RegionalManagersPage';
import type { FederalUser, Language, OfficialRoute, RegionalManagerAccount } from '../types';

export function AppRoutes() {
  const [user, setUser] = useState<FederalUser | null>(loadSession);
  const [lang, setLang] = useState<Language>(loadLanguage);
  const [regionalManagers, setRegionalManagers] = useState<RegionalManagerAccount[]>(INITIAL_REGIONAL_MANAGERS);
  const [routes, setRoutes] = useState<OfficialRoute[]>(INITIAL_OFFICIAL_ROUTES);

  useEffect(() => saveLanguage(lang), [lang]);

  const handleLogout = () => {
    clearSession();
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            user ? <Navigate to="/" replace /> : <LoginPage lang={lang} onLangChange={setLang} onLogin={setUser} />
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute isAuthenticated={Boolean(user)}>
              <DashboardLayout
                managerName={user?.name ?? ''}
                lang={lang}
                onLangChange={setLang}
                onLogout={handleLogout}
              />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage regionalManagers={regionalManagers} routes={routes} />} />
          <Route
            path="regional-managers"
            element={
              <RegionalManagersPage
                regionalManagers={regionalManagers}
                onAddRegionalManager={(rm) =>
                  setRegionalManagers((p) => [{ ...rm, id: `rm-${Date.now()}`, stationsCount: 0 }, ...p])
                }
              />
            }
          />
          <Route
            path="fares"
            element={
              <OfficialFaresPage
                routes={routes}
                onUpdateFare={(id, fare) =>
                  setRoutes((p) => p.map((r) => (r.id === id ? { ...r, officialFareEtb: fare } : r)))
                }
              />
            }
          />
          <Route path="reports" element={<MinistryReportsPage />} />
          <Route path="flagged" element={<FlaggedTripsPage />} />
          <Route path="audit" element={<AuditLogsPage logs={INITIAL_AUDIT_LOGS} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
