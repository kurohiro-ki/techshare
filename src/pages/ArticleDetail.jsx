import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { articlesApi } from '../api.js';
import { Button } from '../components/atoms/Button.jsx';
import { ArticleMeta } from '../components/molecules/ArticleMeta.jsx';
import { MarkdownBody } from '../components/molecules/MarkdownBody.jsx';
import { RequestStatus } from '../components/molecules/RequestStatus.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useArticles } from '../hooks/useArticles.js';

export function ArticleDetail() {
  const { articleId } = useParams();
  const result = useArticles(articleId);

  return (
    <div className="reader">
      <Link className="back-link" to="/">← 記事一覧</Link>
      {result.status === 'ready'
        ? <ArticleContent key={articleId} article={result.data} />
        : <RequestStatus {...result} />}
    </div>
  );
}

function ArticleContent({ article }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const canModify = user?.name === article.author;

  async function deleteArticle() {
    if (!window.confirm('この記事を削除しますか？')) return;

    setDeleting(true);
    setError('');
    try {
      await articlesApi.remove(article.id);
      navigate('/', { replace: true });
    } catch {
      setError('記事を削除できませんでした。もう一度お試しください。');
      setDeleting(false);
    }
  }

  return (
    <article className="reader-panel">
      <header className="reader-header">
        <h1>{article.title}</h1>
        <div className="reader-meta">
          <ArticleMeta author={article.author} createdAt={article.createdAt} />
          {canModify && (
            <div className="article-actions">
              {!deleting &&
                <Button to={`/edit/${article.id}`} variant="secondary">編集</Button>}
              <Button variant="danger" disabled={deleting} onClick={deleteArticle}>
                {deleting ? '削除中…' : '削除'}
              </Button>
            </div>
          )}
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
      </header>
      <MarkdownBody content={article.content} />
    </article>
  );
}
