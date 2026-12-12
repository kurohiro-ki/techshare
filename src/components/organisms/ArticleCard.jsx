import { Link } from 'react-router-dom';
import { ArticleMeta } from '../molecules/ArticleMeta.jsx';

export function ArticleCard({ article }) {
  const excerpt = article.content
    .split(/\r?\n/)
    .find((line) => line.trim() && !/^\s*(#{1,6}\s|\x60{3}|~{3})/.test(line))
    ?.replace(/^\s*[-*>]\s+/, '')
    .replaceAll('\x60', '');

  return (
    <li className="article-card">
      <Link to={`/articles/${article.id}`} className="card-link">
        <h2>{article.title}</h2>
        <span className="card-arrow" aria-hidden="true">↗</span>
      </Link>
      <ArticleMeta author={article.author} createdAt={article.createdAt} />
      {excerpt && <p className="excerpt">{excerpt}</p>}
    </li>
  );
}
