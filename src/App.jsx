import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { TERRY_L_MEDIA_URL } from './config/redirect';
import Home from './pages/Home';

function LegacyRedirect() {
  useEffect(() => {
    window.location.replace(TERRY_L_MEDIA_URL);
  }, []);

  return (
    <main className="redirect-fallback">
      <p>High Tide Studios has closed. Terry L Media is continuing our work.</p>
      <a href={TERRY_L_MEDIA_URL}>Continue to terryloughran.com</a>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<LegacyRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}
