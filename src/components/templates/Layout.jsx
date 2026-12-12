import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Button } from '../atoms/Button.jsx';
import { useAuth } from '../../contexts/AuthContext.jsx';

export function Layout() {
  const { user, login, logout } = useAuth();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">本文へ移動</a>
      <header className="site-header">
        <div className="frame header-inner">
          <Link className="brand" to="/">
            <span className="brand-mark" aria-hidden="true">{'</>'}</span>
            <span>TechShare</span>
          </Link>
          <nav className="account-nav" aria-label="アカウント">
            {user ? (
              <>
                <span className="greeting">ようこそ、{user.name}さん</span>
                <Button to="/create"><span aria-hidden="true">＋</span> 記事を書く</Button>
                <Button onClick={logout} variant="quiet">ログアウト</Button>
              </>
            ) : <Button onClick={login} variant="secondary">ログイン</Button>}
          </nav>
        </div>
      </header>
      <main className="frame main" id="main" tabIndex={-1}><Outlet /></main>
    </>
  );
}
