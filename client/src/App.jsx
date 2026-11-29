// Part of: App routes: which page each address shows.
// Uses: AdminPage.jsx, CdPage.jsx, HomePage.jsx, LoginPage.jsx, MusicPage.jsx, ProfilePage.jsx, RoomPage.jsx, RoomScreen.jsx, music.css, workshop.css.
// Used by: main.jsx.
import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { trackPage } from './analytics.js';
import HomePage from './pages/HomePage.jsx';
import RoomPage from './pages/RoomPage.jsx';
const CdPage = lazy(() => import('./pages/CdPage.jsx'));
const MusicPage = lazy(() => import('./pages/MusicPage.jsx'));
const LoginPage = lazy(() => import('./pages/LoginPage.jsx'));
import ProfilePage from './pages/ProfilePage.jsx';
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'));
import './music/music.css';
import './music/workshop.css';
import RoomScreen from './room/RoomScreen.jsx';

// The pages most visitors never open (login, admin, the CD workshop and CD page) are loaded only when they are visited (lazy), so the room opens sooner.
// Every address of the site and its page. /new and /r/:code both show RoomScreen (new vs saved room).
// Unknown addresses fall through to the "Page not found" route. music.css / workshop.css are loaded here because several pages share them.
export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    trackPage(pathname); // an anonymous page count, see analytics.js
    const isWorkshop = pathname === '/music';
    document.title = isWorkshop ? 'Make a CD — Libsic Studio' : 'Libsic Studio — Your cozy music room';
    const description = isWorkshop
      ? 'Make and share a custom CD with music links or studio tracks in Libsic Studio.'
      : 'Create a cozy music room for studying, working or relaxing. Decorate your space, play ambient music and share your room with Libsic Studio.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (pathname === '/' || isWorkshop) {
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
      canonical.href = `https://libsic.id.vn${isWorkshop ? '/music' : '/'}`;
    } else canonical?.remove();
  }, [pathname]);
  return (
    <Suspense fallback={<main className="message-page"><p>Loading…</p></main>}>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/new" element={<RoomScreen />} />
      <Route path="/r/:code" element={<RoomPage />} />
      <Route path="/cd/:code" element={<CdPage />} />
      <Route path="/music" element={<MusicPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/me" element={<ProfilePage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route
        path="*"
        element={
          <main className="message-page">
            <h1>Page not found</h1>
            <Link to="/">Back to the start page</Link>
          </main>
        }
      />
    </Routes>
    </Suspense>
  );
}
