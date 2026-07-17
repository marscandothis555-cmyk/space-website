import { Link } from 'react-router-dom';

function TopicCard({ topic }) {
  return (
    <Link to={`/topic/${topic.slug}`} className="info-card topic-link-card">
      <h3>{topic.title}</h3>
      <p>{topic.content}</p>
      <span className="link-pill">Read more →</span>
    </Link>
  );
}

export default TopicCard;
