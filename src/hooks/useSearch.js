import { useMemo } from 'react';

export function useSearch(articles, query) {
  return useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return articles;

    return articles.filter(({ title, content }) =>
      title.toLowerCase().includes(term) || content.toLowerCase().includes(term),
    );
  }, [articles, query]);
}
