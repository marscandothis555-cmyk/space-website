import { Link } from 'react-router-dom';

function SubtopicCard({ topicSlug, item }) {
  return (
    <Link to={`/topic/${topicSlug}/${item.slug}`} className="topic-subtopic-card">
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <span className="link-pill">Explore →</span>
    </Link>
  );
}

export default SubtopicCard;
