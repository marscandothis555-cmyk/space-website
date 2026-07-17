import { useEffect } from 'react';
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TopicPage from './pages/TopicPage';
import NavBar from './components/NavBar';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/topic/:slug/:itemSlug" element={<TopicPage />} />
        <Route path="/topic/:slug" element={<TopicPage />} />
        <Route
          path="*"
          element={
            <>
              <NavBar />
              <div className="page-shell topic-page">
                <div className="topic-hero">
                  <p className="eyebrow">Page not found</p>
                  <h1>The page you are looking for is missing.</h1>
                  <p>Return home to explore the astronomy universe.</p>
                  <Link className="button primary" to="/">Back to home</Link>
                </div>
              </div>
            </>
          }
        />
      </Routes>
    </HashRouter>
  );
}

export default App;
