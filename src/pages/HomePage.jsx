import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';

const factCards = [
  {
    title: 'Planets',
    content: 'From molten Mercury to icy Neptune, planets are the most familiar worlds in our solar system.',
  },
  {
    title: 'Stars',
    content: 'Stars are glowing spheres of gas; some are young and blue, while older stars can become red giants.',
  },
  {
    title: 'Galaxies',
    content: 'Our Milky Way is one of hundreds of billions of galaxies across the observable universe.',
  },
  {
    title: 'Nebulae',
    content: 'Nebulae are cosmic clouds of gas and dust where stars are born and spectacular colors form.',
  },
];

const topicCards = [
  {
    slug: 'planets',
    title: 'Planets',
    content: 'Explore the rocky worlds and giant planets that orbit our Sun in astonishing variety.',
  },
  {
    slug: 'stars',
    title: 'Stars',
    content: 'Learn how stars form, shine, and end their lives in dramatic cosmic events.',
  },
  {
    slug: 'galaxies',
    title: 'Galaxies',
    content: 'Journey through the vast structures that hold billions of stars and strange phenomena.',
  },
  {
    slug: 'nebulae',
    title: 'Nebulae',
    content: 'See the glowing clouds of gas and dust where stars are born and where cosmic art appears.',
  },
];

function HomePage() {
  return (
    <div className="app-shell">
      <NavBar />

      <header className="site-header">
        <div className="header-overlay"></div>
        <div className="header-content">
          <p className="eyebrow">Space Website for fellow stargazers</p>
          <h1>Explore the Universe</h1>
          <p>Explore a polished collection of astronomy facts, cosmic guides, and topic pages for space lovers.</p>
          <div className="header-actions">
            <a className="button primary" href="#astronomy-categories">
              Explore Topics
            </a>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="section cards" id="cool-facts">
          <h2>Cool Space Facts</h2>
          <div className="card-grid">
            {factCards.map((fact) => (
              <article key={fact.title} className="info-card">
                <h3>{fact.title}</h3>
                <p>{fact.content}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section cards" id="astronomy-categories">
          <h2>Explore the Cosmos</h2>
          <div className="card-grid">
            {topicCards.map((topic) => (
              <Link to={`/topic/${topic.slug}`} key={topic.title} className="info-card topic-link-card">
                <h3>{topic.title}</h3>
                <p>{topic.content}</p>
                <span className="link-pill">Read more →</span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>Built for space lovers. Share your own images and discoveries.</p>
      </footer>
    </div>
  );
}

export default HomePage;
