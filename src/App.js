import React, { useState } from 'react';
import Posts from './components/Posts';
import PostView from './components/PostView';
import Login from './components/Login';
import Register from './components/Register';
import Admin from './components/Admin';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [view, setView] = useState('list');
  const [selectedPost, setSelectedPost] = useState(null);

  const onLogin = (token) => {
    localStorage.setItem('token', token);
    setToken(token);
    setView('list');
  };

  const onLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setView('list');
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg" style={{ background: '#fff', borderBottom: '1px solid #e9e9e9' }}>
        <div className="container">
          <a className="navbar-brand" href="#" onClick={e => { e.preventDefault(); setView('list'); }}>Blog Application</a>
          <div>
            <button className="btn btn-outline-secondary me-2" onClick={() => setView('list')}>Posts</button>
            <button className="btn btn-outline-secondary me-2" onClick={() => setView('register')}>Register</button>
            <button className="btn btn-outline-secondary me-2" onClick={() => setView('login')}>Login</button>
            <button className="btn btn-orange me-2" onClick={() => setView('admin')}>Admin</button>
            {token && <button className="btn btn-sm btn-outline-danger" onClick={onLogout}>Logout</button>}
          </div>
        </div>
      </nav>

      <main className="container mt-4">
        {view === 'list' && <Posts onOpen={(p) => { setSelectedPost(p); setView('post'); }} token={token} />}
        {view === 'post' && <PostView postId={selectedPost} token={token} onBack={() => setView('list')} />}
        {view === 'login' && <Login onLogin={onLogin} />}
        {view === 'register' && <Register onRegister={(token) => onLogin(token)} />}
        {view === 'admin' && <Admin token={token} />}
      </main>

      <footer className="site-footer">
        <div className="container py-4">
          <small>© {new Date().getFullYear()} BLOG APPLICATION BUILDING</small>
        </div>
      </footer>
    </div>
  );
}
