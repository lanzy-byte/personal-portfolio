import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import App from './App';
import ProjectPage from './pages/ProjectPage';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<main className="site-shell grid min-h-screen place-content-center gap-4 p-6 text-center text-white"><h1 className="text-5xl font-bold">404</h1><p className="text-slate-300">That page could not be found.</p><Link className="btn-primary justify-self-center" to="/">Back to home</Link></main>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
