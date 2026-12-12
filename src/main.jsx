import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { RequireLogin } from './components/templates/RequireLogin.jsx';
import { Layout } from './components/templates/Layout.jsx';
import { ArticleList } from './pages/ArticleList.jsx';
import { ArticleDetail } from './pages/ArticleDetail.jsx';
import { ArticleEditor } from './pages/ArticleEditor.jsx';
import { NotFound } from './pages/NotFound.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<ArticleList />} />
            <Route path="articles/:articleId" element={<ArticleDetail />} />
            <Route element={<RequireLogin />}>
              <Route path="create" element={<ArticleEditor />} />
              <Route path="edit/:articleId" element={<ArticleEditor />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
