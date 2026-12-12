export function ArticleMeta({ author, createdAt }) {
  return (
    <div className="article-meta">
      <span className="author-mark" aria-hidden="true">{author.charAt(0).toUpperCase()}</span>
      <span>{author}</span>
      <span className="meta-divider" aria-hidden="true" />
      <span className="date">作成日 <time dateTime={createdAt}>{createdAt}</time></span>
    </div>
  );
}
