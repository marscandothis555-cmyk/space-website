import { Link, useParams } from 'react-router-dom';
import NavBar from '../components/NavBar';
import { topicCatalog } from '../data/topics';
import { topicMetaBySlug } from '../data/topicMeta';
import { getReadTimeMinutes, usePageSeo } from '../utils/seo';
import SubtopicCard from '../components/cards/SubtopicCard';
import ImageWithSkeleton from '../components/ImageWithSkeleton';

function TopicPage() {
  const { slug, itemSlug } = useParams();
  const topic = topicCatalog.find((entry) => entry.slug === slug);
  const selectedSubtopic = topic?.subtopics?.find((entry) => entry.slug === itemSlug);
  const topicMeta = topic ? topicMetaBySlug[topic.slug] : null;
  const relatedTopics = topicCatalog.filter((entry) => entry.slug !== slug).slice(0, 3);

  const readingMinutes = selectedSubtopic
    ? getReadTimeMinutes(selectedSubtopic.summary, selectedSubtopic.overview, ...(selectedSubtopic.facts ?? []), ...(selectedSubtopic.observing ?? []))
    : topic
      ? getReadTimeMinutes(topic.hero, topic.intro, ...(topic.facts ?? []), ...(topic.observingTips ?? []))
      : 1;

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  usePageSeo({
    title: selectedSubtopic
      ? `Stellar Dominion | ${selectedSubtopic.title}`
      : topic
        ? `Stellar Dominion | ${topic.title}`
        : 'Stellar Dominion | Topic not found',
    description: selectedSubtopic?.summary || topic?.hero || 'Explore astronomy topics and observing guides.',
  });

  if (!topic) {
    return (
      <div className="page-shell topic-page">
        <NavBar />
        <div className="topic-hero">
          <p className="eyebrow">Missing topic</p>
          <h1>That page is not available yet.</h1>
          <p>Choose one of the cosmic topics from the home page to explore more detail.</p>
          <Link className="button primary" to="/">
            Back home
          </Link>
        </div>
      </div>
    );
  }

  if (selectedSubtopic) {
    const subtopicIndex = topic.subtopics.findIndex((entry) => entry.slug === selectedSubtopic.slug);
    const previousSubtopic = subtopicIndex > 0 ? topic.subtopics[subtopicIndex - 1] : null;
    const nextSubtopic = subtopicIndex < topic.subtopics.length - 1 ? topic.subtopics[subtopicIndex + 1] : null;

    return (
      <div className="page-shell topic-page" style={{ '--topic-accent': topicMeta?.accent, '--topic-accent-soft': topicMeta?.accentSoft }}>
        <NavBar />
        <header className="topic-hero">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to={`/topic/${topic.slug}`}>{topic.title}</Link>
            <span>/</span>
            <span>{selectedSubtopic.title}</span>
          </nav>
          <p className="eyebrow">Astronomy deep dive</p>
          <h1>{selectedSubtopic.title}</h1>
          <p>{selectedSubtopic.summary}</p>
          <p className="topic-meta">{readingMinutes} min read · Updated {topicMeta?.lastUpdated || '2026-07-17'}</p>
          <div className="topic-actions">
            <Link className="button primary" to={`/topic/${topic.slug}`}>
              Back to {topic.title}
            </Link>
            <Link className="button secondary" to="/">
              Back home
            </Link>
          </div>
        </header>

        <main className="topic-content" id="main-content">
          <aside className="topic-toc" aria-label="On this page">
            <h2>On this page</h2>
            <button type="button" onClick={() => scrollToSection('overview')}>Overview</button>
            <button type="button" onClick={() => scrollToSection('key-facts')}>Key facts</button>
            <button type="button" onClick={() => scrollToSection('how-to-explore')}>How to explore it</button>
            <button type="button" onClick={() => scrollToSection('sources')}>Sources</button>
          </aside>

          <section className="topic-section">
            <div id="overview"></div>
            <div className="topic-media">
              <ImageWithSkeleton src={selectedSubtopic.image} alt={selectedSubtopic.title} className="topic-image-shell" />
            </div>
            <h2>Overview</h2>
            <p>{selectedSubtopic.overview}</p>
            <blockquote className="did-you-know">
              <p>{topicMeta?.didYouKnow}</p>
            </blockquote>
          </section>

          <section className="topic-section">
            <div id="key-facts"></div>
            <h2>Key facts</h2>
            <ul className="topic-list">
              {selectedSubtopic.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </section>

          <section className="topic-section">
            <div id="how-to-explore"></div>
            <h2>How to explore it</h2>
            <ul className="topic-list">
              {selectedSubtopic.observing.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>

          <section className="topic-section" id="sources">
            <h2>Glossary</h2>
            <div className="glossary-grid">
              {(topicMeta?.glossary ?? []).map((entry) => (
                <span key={entry.term} className="glossary-item" title={entry.meaning}>
                  {entry.term}
                </span>
              ))}
            </div>
            <h2>Sources</h2>
            <ul className="topic-list">
              {(topicMeta?.sources ?? []).map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noreferrer">{source.label}</a>
                </li>
              ))}
            </ul>
          </section>

          <section className="topic-section">
            <h2>Recommended observing gear</h2>
            <ul className="topic-list">
              <li><strong>Naked eye:</strong> Track visibility and color shifts over multiple nights.</li>
              <li><strong>Binoculars (7x50 / 10x50):</strong> Best first upgrade for brighter detail and context.</li>
              <li><strong>Small telescope (70–130mm):</strong> Ideal for structure and high-contrast features.</li>
            </ul>
          </section>

          <section className="topic-section nav-next-prev" aria-label="Continue exploring">
            {previousSubtopic ? (
              <Link to={`/topic/${topic.slug}/${previousSubtopic.slug}`} className="topic-nav-card">
                <p className="eyebrow">Previous</p>
                <h3>{previousSubtopic.title}</h3>
              </Link>
            ) : <div className="topic-nav-card muted"><p>You are at the first spotlight.</p></div>}
            {nextSubtopic ? (
              <Link to={`/topic/${topic.slug}/${nextSubtopic.slug}`} className="topic-nav-card">
                <p className="eyebrow">Next</p>
                <h3>{nextSubtopic.title}</h3>
              </Link>
            ) : <div className="topic-nav-card muted"><p>You reached the final spotlight.</p></div>}
          </section>

          <section className="topic-section">
            <h2>Related topics</h2>
            <div className="topic-subtopic-list">
              {relatedTopics.map((entry) => (
                <Link key={entry.slug} to={`/topic/${entry.slug}`} className="topic-subtopic-card">
                  <h3>{entry.title}</h3>
                  <p>{entry.hero}</p>
                  <span className="link-pill">Explore →</span>
                </Link>
              ))}
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="page-shell topic-page" style={{ '--topic-accent': topicMeta?.accent, '--topic-accent-soft': topicMeta?.accentSoft }}>
      <NavBar />
      <header className="topic-hero">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{topic.title}</span>
        </nav>
        <p className="eyebrow">Astronomy deep dive</p>
        <h1>{topic.title}</h1>
        <p>{topic.hero}</p>
        <p className="topic-meta">{readingMinutes} min read · Updated {topicMeta?.lastUpdated || '2026-07-17'}</p>
        <div className="topic-actions">
          <Link className="button primary" to="/">
            Back to home
          </Link>
        </div>
      </header>

      <main className="topic-content" id="main-content">
        <aside className="topic-toc" aria-label="On this page">
          <h2>On this page</h2>
          <button type="button" onClick={() => scrollToSection('why-matters')}>Why it matters</button>
          <button type="button" onClick={() => scrollToSection('spotlights')}>Choose a spotlight</button>
          <button type="button" onClick={() => scrollToSection('key-highlights')}>Key highlights</button>
          <button type="button" onClick={() => scrollToSection('quick-facts')}>Quick facts</button>
          <button type="button" onClick={() => scrollToSection('observing')}>How to observe</button>
          <button type="button" onClick={() => scrollToSection('sources')}>Sources</button>
        </aside>

        <section className="topic-section">
          <div id="why-matters"></div>
          <h2>Why it matters</h2>
          <p>{topic.intro}</p>
          <p className="topic-intro-note">This guide covers essentials first, then gives practical observing and exploration pointers for each spotlight.</p>
          <blockquote className="did-you-know">
            <p>{topicMeta?.didYouKnow}</p>
          </blockquote>
        </section>

        <section className="topic-section">
          <div id="spotlights"></div>
          <h2>Choose a spotlight</h2>
          <div className="topic-subtopic-list">
            {topic.subtopics?.map((item) => (
              <SubtopicCard key={item.slug} topicSlug={topic.slug} item={item} />
            ))}
          </div>
        </section>

        <section className="topic-section">
          <div id="key-highlights"></div>
          <h2>Key highlights</h2>
          <div className="topic-grid">
            {topic.highlights.map((item) => (
              <article key={item.title} className="topic-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="topic-section">
          <div id="quick-facts"></div>
          <h2>Quick facts</h2>
          <ul className="topic-list">
            {topic.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </section>

        <section className="topic-section">
          <div id="observing"></div>
          <h2>How to observe or explore</h2>
          <ul className="topic-list">
            {topic.observingTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        <section className="topic-section" id="sources">
          <h2>Glossary</h2>
          <div className="glossary-grid">
            {(topicMeta?.glossary ?? []).map((entry) => (
              <span key={entry.term} className="glossary-item" title={entry.meaning}>
                {entry.term}
              </span>
            ))}
          </div>
          <h2>Sources</h2>
          <ul className="topic-list">
            {(topicMeta?.sources ?? []).map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noreferrer">{source.label}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="topic-section">
          <h2>Recommended observing gear</h2>
          <ul className="topic-list">
            <li><strong>Naked eye:</strong> Start by identifying bright anchors and seasonal sky motion.</li>
            <li><strong>Binoculars (7x50 / 10x50):</strong> Great for clusters, bright nebulae, and context-rich fields.</li>
            <li><strong>Small telescope (70–130mm):</strong> Useful for planetary detail and deeper objects.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>Related topics</h2>
          <div className="topic-subtopic-list">
            {relatedTopics.map((entry) => (
              <Link key={entry.slug} to={`/topic/${entry.slug}`} className="topic-subtopic-card">
                <h3>{entry.title}</h3>
                <p>{entry.hero}</p>
                <span className="link-pill">Explore →</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default TopicPage;
