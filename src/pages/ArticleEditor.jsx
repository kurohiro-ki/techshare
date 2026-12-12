import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { articlesApi } from '../api.js';
import { Button } from '../components/atoms/Button.jsx';
import { MarkdownBody } from '../components/molecules/MarkdownBody.jsx';
import { RequestStatus } from '../components/molecules/RequestStatus.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useArticles } from '../hooks/useArticles.js';

export function ArticleEditor() {
  const { articleId } = useParams();
  return articleId ? <EditArticle key={articleId} articleId={articleId} /> : <EditorForm />;
}

function EditArticle({ articleId }) {
  const { user } = useAuth();
  const result = useArticles(articleId);
  const article = result.data;

  if (result.status !== 'ready') return <RequestStatus {...result} />;
  if (user.name !== article.author) {
    return <Navigate to={`/articles/${article.id}`} replace />;
  }

  return <EditorForm article={article} />;
}

const japanDate = new Intl.DateTimeFormat('ja-JP', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function EditorForm({ article }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState(article?.title ?? '');
  const [content, setContent] = useState(article?.content ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function submitArticle(event) {
    event.preventDefault();
    if (saving) return;

    const fields = { title: title.trim(), content };
    if (!fields.title || !fields.content.trim()) {
      setError('タイトルと本文を入力してください。');
      return;
    }

    setSaving(true);
    setError('');
    try {
      if (article) {
        await articlesApi.update(article.id, fields);
      } else {
        await articlesApi.create({
          ...fields,
          author: user.name,
          createdAt: japanDate.format(new Date()).replaceAll('/', '-'),
        });
      }
      navigate('/', { replace: true });
    } catch {
      setError('記事を保存できませんでした。入力内容を残したまま再試行できます。');
      setSaving(false);
    }
  }

  return (
    <>
      <Link className="back-link" to={article ? `/articles/${article.id}` : '/'}>
        {article ? '← 記事の詳細' : '← 記事一覧'}
      </Link>
      <form className="editor" onSubmit={submitArticle}>
        <header className="editor-heading">
          <h1>{article ? '記事の編集' : '新規記事作成'}</h1>
          <Button type="submit" disabled={saving}>
            {saving ? '保存中…' : article ? '更新する' : '投稿する'}
          </Button>
        </header>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="title-field">
          <label htmlFor="title">記事のタイトル</label>
          <input
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="例：Reactで検索画面を作る"
            required
          />
        </div>
        <div className="editor-grid">
          <section className="editor-pane">
            <label className="pane-heading" htmlFor="content">本文（Markdown）</label>
            <textarea
              id="content"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder={'## 見出し\n\n- リスト'}
              required
            />
          </section>
          <section className="preview-pane" aria-labelledby="preview-heading">
            <h2 className="pane-heading" id="preview-heading">プレビュー</h2>
            <div className="preview-body">
              {content.trim()
                ? <MarkdownBody content={content} />
                : <p className="preview-placeholder">本文を入力すると、ここに表示されます。</p>}
            </div>
          </section>
        </div>
      </form>
    </>
  );
}
