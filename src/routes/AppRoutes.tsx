import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { onSessionEnded } from '../api/client';
import { clearSession, loadSession } from '../api/session';
import { loadLanguage, saveLanguage } from '../i18n/language';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { ReportsPage } from '../pages/ReportsPage';
import { RegionalManagersPage } from '../pages/RegionalManagersPage';
import type { FederalUser, Language } from '../types';

export function AppRoutes() {
  const [user, setUser] = useState<FederalUser | null>(() => loadSession()?.user ?? null);
  const [sessionEnded, setSessionEnded] = useState(false);
  const [lang, setLang] = useState<Language>(loadLanguage);

  useEffect(() => saveLanguage(lang), [lang]);

  useEffect(
    () =>
      onSessionEnded(() => {
        setSessionEnded(true);
        setUser(null);
      }),
    [],
  );

  const handleLogin = (signedIn: FederalUser) => {
    setSessionEnded(false);
    setUser(signedIn);
  };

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
            user ? (
              <Navigate to="/" replace />
            ) : (
              <LoginPage lang={lang} onLangChange={setLang} onLogin={handleLogin} sessionEnded={sessionEnded} />
            )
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
          <Route index element={<DashboardPage lang={lang} />} />
          <Route path="regional-managers" element={<RegionalManagersPage lang={lang} />} />
          <Route path="reports" element={<ReportsPage lang={lang} actorName={user?.name ?? ''} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
