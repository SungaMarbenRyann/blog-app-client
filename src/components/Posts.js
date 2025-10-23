import React, { useEffect, useState } from 'react';

export default function Posts({ onOpen, token }) {
  const [posts, setPosts] = useState([]);

  const fetchPosts = () => {
    fetch('http://localhost:4000/api/posts')
      .then(r => r.json())
      .then(setPosts)
      .catch(console.error);
  };

  useEffect(fetchPosts, []);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>All Posts</h2>
        <CreatePost token={token} onCreate={fetchPosts} />
      </div>

      <div className="row">
        {posts.map(p => (
          <div key={p._id} className="col-md-6 mb-3">
            <div className="card card-accent">
              <div className="card-body">
                <h5 className="post-title">{p.title}</h5>
                <p className="post-meta">By: {p.author?.username || 'Unknown'} — {new Date(p.createdAt).toLocaleDateString()}</p>
                <p className="text-truncate" style={{ maxHeight: '3.6em' }}>{p.content}</p>
                <button className="btn btn-sm btn-orange" onClick={() => onOpen(p._id)}>Read more</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CreatePost({ token, onCreate }) {
  const [show, setShow] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const submit = async () => {
    if (!token) return alert('Login required to create posts');

    const res = await fetch('http://localhost:4000/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ title, content })
    });

    if (res.ok) {
      setShow(false);
      setTitle('');
      setContent('');
      onCreate();
    } else {
      const j = await res.json();
      alert(j.message || 'Error');
    }
  };

  if (!show) return <button className="btn btn-outline-secondary" onClick={() => setShow(true)}>New Post</button>;

  return (
    <div className="card p-3">
      <input className="form-control mb-2" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea className="form-control mb-2" rows={3} placeholder="Content" value={content} onChange={e => setContent(e.target.value)}></textarea>
      <div>
        <button className="btn btn-orange me-2" onClick={submit}>Create</button>
        <button className="btn btn-sm btn-outline-secondary" onClick={() => setShow(false)}>Cancel</button>
      </div>
    </div>
  );
}
