import { useEffect, useState } from 'react';
import { articlesApi } from '../api.js';

const initialState = { status: 'loading', data: null, error: null };

export function useArticles(articleId) {
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState({ articleId, revision, ...initialState });

  useEffect(() => {
    const controller = new AbortController();
    const pending = articleId === undefined
      ? articlesApi.list(controller.signal)
      : articlesApi.get(articleId, controller.signal);

    pending.then((data) => {
      if (!controller.signal.aborted) {
        setResult({ articleId, revision, status: 'ready', data, error: null });
      }
    }).catch((error) => {
      if (!controller.signal.aborted) {
        setResult({ articleId, revision, status: 'error', data: null, error });
      }
    });

    return () => controller.abort();
  }, [articleId, revision]);

  const current = result.articleId === articleId && result.revision === revision
    ? result
    : initialState;
  return { ...current, retry: () => setRevision((value) => value + 1) };
}
