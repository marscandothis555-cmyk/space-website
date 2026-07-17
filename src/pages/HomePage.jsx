import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import { usePageSeo } from '../utils/seo';
import { topicCatalog } from '../data/topics';
import TopicCard from '../components/cards/TopicCard';
import SearchResultCard from '../components/cards/SearchResultCard';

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
  {
    title: 'Black Holes',
    content: 'Black holes are extreme gravity wells where spacetime bends so strongly that even light cannot escape.',
  },
];

const topicCards = topicCatalog.map((topic) => ({
  slug: topic.slug,
  title: topic.title,
  content: topic.hero,
}));

const learningPaths = [
  {
    id: 'beginner',
    title: 'Beginner path',
    duration: '12 min',
    description: 'Start with big-picture essentials: planets, bright stars, and easy sky targets.',
    targetSlug: 'planets',
  },
  {
    id: 'intermediate',
    title: 'Intermediate path',
    duration: '18 min',
    description: 'Build deeper context with stellar evolution and galaxy structure.',
    targetSlug: 'stars',
  },
  {
    id: 'deep-dive',
    title: 'Deep dive path',
    duration: '24 min',
    description: 'Explore nebula physics, star nurseries, and observational strategy.',
    targetSlug: 'nebulae',
  },
];

const quickOutcomes = [
  'Spot what is visible tonight with confidence.',
  'Understand differences between planets, stars, galaxies, and nebulae.',
  'Learn practical observing tips for binoculars and small telescopes.',
  'Build a personal roadmap from basics to deep-space exploration.',
];

function HomePage() {
  usePageSeo({
    title: 'Stellar Dominion | Explore the Universe',
    description: 'Browse space topics with guided learning paths, practical sky tips, and deep-dive astronomy explainers.',
  });

  const [topicFilter, setTopicFilter] = useState('all');
  const [topicQuery, setTopicQuery] = useState('');
  const [highlightedResultIndex, setHighlightedResultIndex] = useState(0);
  const normalizedQuery = topicQuery.trim().toLowerCase();

  const scrollToTopics = () => {
    const section = document.getElementById('astronomy-categories');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredTopics = useMemo(() => {
    return topicCards.filter((topic) => {
      const passesFilter = topicFilter === 'all' || topic.slug === topicFilter;
      const passesQuery =
        topic.title.toLowerCase().includes(normalizedQuery)
        || topic.content.toLowerCase().includes(normalizedQuery);
      return passesFilter && passesQuery;
    });
  }, [topicFilter, normalizedQuery]);

  const subtopicSearchResults = useMemo(() => {
    if (!normalizedQuery) return [];

    return topicCatalog
      .flatMap((topic) => (topic.subtopics ?? []).map((subtopic) => ({
        topicSlug: topic.slug,
        topicTitle: topic.title,
        itemSlug: subtopic.slug,
        title: subtopic.title,
        summary: subtopic.summary,
        overview: subtopic.overview,
      })))
      .filter((item) => (
        item.title.toLowerCase().includes(normalizedQuery)
        || item.summary.toLowerCase().includes(normalizedQuery)
        || item.overview.toLowerCase().includes(normalizedQuery)
        || item.topicTitle.toLowerCase().includes(normalizedQuery)
      ))
      .slice(0, 12);
  }, [normalizedQuery]);

  const onSearchKeyDown = (event) => {
    if (!subtopicSearchResults.length) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedResultIndex((index) => (index + 1) % subtopicSearchResults.length);
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedResultIndex((index) => (index - 1 + subtopicSearchResults.length) % subtopicSearchResults.length);
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      const selected = subtopicSearchResults[highlightedResultIndex];
      if (selected) {
        window.location.hash = `#/topic/${selected.topicSlug}/${selected.itemSlug}`;
      }
    }
  };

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
            <button type="button" className="button primary" onClick={scrollToTopics}>
              Explore Topics
            </button>
            <Link className="button secondary" to="/topic/stars/sun">Tonight&apos;s target: The Sun</Link>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="section section-accent" aria-labelledby="outcome-heading">
          <h2 id="outcome-heading">What you&apos;ll get in 60 seconds</h2>
          <div className="outcome-grid">
            {quickOutcomes.map((item) => (
              <article key={item} className="outcome-card">
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-alt" aria-labelledby="start-here-heading">
          <h2 id="start-here-heading">Start here</h2>
          <div className="path-grid">
            {learningPaths.map((path) => (
              <Link key={path.id} to={`/topic/${path.targetSlug}`} className="path-card">
                <p className="path-meta">{path.duration}</p>
                <h3>{path.title}</h3>
                <p>{path.description}</p>
                <span className="link-pill">Open path →</span>
              </Link>
            ))}
          </div>
        </section>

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
          <div className="topic-discovery-controls">
            <label htmlFor="topic-search" className="topic-search-label">Search topics</label>
            <input
              id="topic-search"
              type="search"
              value={topicQuery}
              onChange={(event) => {
                setTopicQuery(event.target.value);
                setHighlightedResultIndex(0);
              }}
              onKeyDown={onSearchKeyDown}
              className="topic-search"
              placeholder="Search planets, stars, galaxies..."
              aria-describedby="search-result-count"
            />
            <div className="search-inline-actions">
              <button
                type="button"
                className="clear-search"
                onClick={() => {
                  setTopicQuery('');
                  setHighlightedResultIndex(0);
                }}
                disabled={!topicQuery}
              >
                Clear search
              </button>
              <p id="search-result-count" className="search-result-count" aria-live="polite">
                {subtopicSearchResults.length} subtopic result{subtopicSearchResults.length === 1 ? '' : 's'}
              </p>
            </div>
            <div className="topic-filter-group" role="group" aria-label="Topic filters">
              <button type="button" className={topicFilter === 'all' ? 'active' : ''} onClick={() => setTopicFilter('all')}>All</button>
              {topicCards.map((topic) => (
                <button
                  key={topic.slug}
                  type="button"
                  className={topicFilter === topic.slug ? 'active' : ''}
                  onClick={() => setTopicFilter(topic.slug)}
                >
                  {topic.title}
                </button>
              ))}
            </div>
          </div>

          {subtopicSearchResults.length > 0 && (
            <div className="search-results-block">
              <h3>Subtopic results</h3>
              <div className="search-results-grid">
                {subtopicSearchResults.map((result, index) => (
                  <SearchResultCard
                    key={`${result.topicSlug}-${result.itemSlug}`}
                    result={result}
                    query={topicQuery}
                    highlighted={index === highlightedResultIndex}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="card-grid">
            {filteredTopics.map((topic) => (
              <TopicCard key={topic.title} topic={topic} />
            ))}
          </div>
          {filteredTopics.length === 0 && subtopicSearchResults.length === 0 && (
            <p className="empty-state">No topics match that search yet. Try another term.</p>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <p>Built for space lovers. Share your own images and discoveries.</p>
      </footer>
    </div>
  );
}

export default HomePage;
