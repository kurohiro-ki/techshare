import { Button } from '../components/atoms/Button.jsx';

export function NotFound() {
  return (
    <section className="status-panel">
      <h1>ページが見つかりません。</h1>
      <Button to="/">記事一覧へ戻る</Button>
    </section>
  );
}
