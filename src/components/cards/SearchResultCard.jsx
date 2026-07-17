import { Link } from 'react-router-dom';

function highlightMatch(text, query) {
  if (!query) return text;
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const index = lowerText.indexOf(lowerQuery);
  if (index < 0) return text;

  const before = text.slice(0, index);
  const match = text.slice(index, index + query.length);
  const after = text.slice(index + query.length);

  return (
    <>
      {before}
      <mark>{match}</mark>
      {after}
    </>
  );
}

function SearchResultCard({ result, query, highlighted }) {
  return (
    <Link
      to={`/topic/${result.topicSlug}/${result.itemSlug}`}
      className={`info-card search-result-card ${highlighted ? 'highlighted' : ''}`}
    >
      <p className="result-kicker">{result.topicTitle}</p>
      <h4>{highlightMatch(result.title, query)}</h4>
      <p>{highlightMatch(result.summary, query)}</p>
      <span className="link-pill">Open subtopic →</span>
    </Link>
  );
}

export default SearchResultCard;
