import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Lenis from 'lenis';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Scene } from './components/three/Scene';
import { AuroraBackground } from './components/three/AuroraBackground';
import { CustomCursor } from './components/common/CustomCursor';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Loader } from './components/common/Loader';
import { ErrorBoundary } from './components/common/ErrorBoundary';

import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { NotFoundPage } from './pages/NotFoundPage';

const routerBase =
  import.meta.env.BASE_URL === '/'
    ? '/'
    : import.meta.env.BASE_URL.replace(/\/+$/, '');

export const App: React.FC = () => {
  useEffect(() => {
    console.log('[App] Mounted — React 19 runtime active ✓');

    const lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const animId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animId);
      lenis.destroy();
    };
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter basename={routerBase}>
        {/* Loading Screen */}
        <Loader />

        {/* Fixed Background Layers (z-0) */}
        <AuroraBackground />
        <Scene />

        {/* Main Application Shell */}
        <ErrorBoundary>
          <div className="relative min-h-screen text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200" style={{ zIndex: 1 }}>
            <ScrollProgress />
            <CustomCursor />
            <Navbar />

            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>

            <Footer />
          </div>
        </ErrorBoundary>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;
