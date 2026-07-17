import { HashRouter, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TopicPage from './pages/TopicPage';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/topic/:slug/:itemSlug" element={<TopicPage />} />
        <Route path="/topic/:slug" element={<TopicPage />} />
        <Route
          path="*"
          element={
            <div className="page-shell topic-page">
              <div className="topic-hero">
                <p className="eyebrow">Page not found</p>
                <h1>The page you are looking for is missing.</h1>
                <p>Return home to explore the astronomy universe.</p>
              </div>
            </div>
          }
        />
      </Routes>
    </HashRouter>
  );
}

export default App;
