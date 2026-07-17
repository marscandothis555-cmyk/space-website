import { Link, useParams } from 'react-router-dom';
import NavBar from '../components/NavBar';
import { topicCatalog } from '../data/topics';

function TopicPage() {
  const { slug, itemSlug } = useParams();
  const topic = topicCatalog.find((entry) => entry.slug === slug);
  const selectedSubtopic = topic?.subtopics?.find((entry) => entry.slug === itemSlug);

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
    return (
      <div className="page-shell topic-page">
        <NavBar />
        <header className="topic-hero">
          <p className="eyebrow">Astronomy deep dive</p>
          <h1>{selectedSubtopic.title}</h1>
          <p>{selectedSubtopic.summary}</p>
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
          <section className="topic-section">
            <div className="topic-media">
              <img src={selectedSubtopic.image} alt={selectedSubtopic.title} loading="lazy" />
            </div>
            <h2>Overview</h2>
            <p>{selectedSubtopic.overview}</p>
          </section>

          <section className="topic-section">
            <h2>Key facts</h2>
            <ul className="topic-list">
              {selectedSubtopic.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </section>

          <section className="topic-section">
            <h2>How to explore it</h2>
            <ul className="topic-list">
              {selectedSubtopic.observing.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="page-shell topic-page">
      <NavBar />
      <header className="topic-hero">
        <p className="eyebrow">Astronomy deep dive</p>
        <h1>{topic.title}</h1>
        <p>{topic.hero}</p>
        <div className="topic-actions">
          <Link className="button primary" to="/">
            Back to home
          </Link>
        </div>
      </header>

      <main className="topic-content" id="main-content">
        <section className="topic-section">
          <h2>Why it matters</h2>
          <p>{topic.intro}</p>
        </section>

        <section className="topic-section">
          <h2>Choose a spotlight</h2>
          <div className="topic-subtopic-list">
            {topic.subtopics?.map((item) => (
              <Link key={item.slug} to={`/topic/${topic.slug}/${item.slug}`} className="topic-subtopic-card">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span className="link-pill">Explore →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="topic-section">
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
          <h2>Quick facts</h2>
          <ul className="topic-list">
            {topic.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </section>

        <section className="topic-section">
          <h2>How to observe or explore</h2>
          <ul className="topic-list">
            {topic.observingTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default TopicPage;
