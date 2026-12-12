import { Link } from 'react-router-dom';
import { Button } from '../atoms/Button.jsx';

export function RequestStatus({ status, error, retry }) {
  if (status === 'loading') {
    return <p className="status-panel" role="status">記事を読み込んでいます…</p>;
  }

  if (error?.status === 404) {
    return (
      <div className="status-panel">
        <p>この記事は見つかりませんでした。</p>
        <Link to="/">記事一覧へ戻る</Link>
      </div>
    );
  }

  return (
    <div className="status-panel">
      <p role="alert">記事を取得できませんでした。少し待ってから再試行してください。</p>
      <Button onClick={retry} variant="secondary">再試行</Button>
    </div>
  );
}
