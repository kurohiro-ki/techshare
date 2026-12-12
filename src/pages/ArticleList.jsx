import { useState } from 'react';
import { ArticleCard } from '../components/organisms/ArticleCard.jsx';
import { RequestStatus } from '../components/molecules/RequestStatus.jsx';
import { useArticles } from '../hooks/useArticles.js';
import { useSearch } from '../hooks/useSearch.js';

const emptyArticles = [];

export function ArticleList() {
  const [query, setQuery] = useState('');
  const result = useArticles();
  const matches = useSearch(result.data ?? emptyArticles, query);

  return (
    <section aria-labelledby="articles-heading">
      <header className="page-intro">
        <h1 id="articles-heading">記事一覧</h1>
        <p>技術の学びや、つまずきを解決した手順を共有する場所。</p>
      </header>
      <div className="search-row">
        <div className="search-field">
          <span className="search-icon" aria-hidden="true" />
          <label htmlFor="article-search" className="sr-only">記事を検索</label>
          <input
            id="article-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="タイトル・本文から検索"
          />
        </div>
        {result.status === 'ready' &&
          <span className="result-count" role="status">{matches.length} 件</span>}
      </div>
      {result.status !== 'ready' ? <RequestStatus {...result} /> : matches.length ? (
        <ul className="article-grid">
          {matches.map((article) => <ArticleCard key={article.id} article={article} />)}
        </ul>
      ) : <p className="status-panel">記事が見つかりません。</p>}
    </section>
  );
}
