import React, { useEffect, useState } from 'react';

export default function PostView({ postId, token, onBack, user }) {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');

  // Fetch post and comments
  useEffect(() => {
    if (!postId) return;

    // Fetch post
    fetch(`http://localhost:4000/api/posts/${postId}`)
      .then(r => r.json())
      .then(setPost)
      .catch(console.error);

    // Fetch comments
    fetch(`http://localhost:4000/api/comments/post/${postId}`)
      .then(r => r.json())
      .then(setComments)
      .catch(console.error);
  }, [postId]);

  // Add new comment
  const addComment = async () => {
    if (!token) return alert('Please login to comment');
    if (!commentText.trim()) return;

    const res = await fetch('http://localhost:4000/api/comments', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json', 
        'Authorization': 'Bearer ' + token 
      },
      body: JSON.stringify({ content: commentText, postId })
    });

    if (res.ok) {
      setCommentText('');
      const updated = await fetch(`http://localhost:4000/api/comments/post/${postId}`);
      setComments(await updated.json());
    } else {
      const j = await res.json();
      alert(j.message || 'Failed to add comment');
    }
  };

  // Delete comment
  const deleteComment = async (commentId) => {
    if (!token) return alert('Not authorized');
    const res = await fetch(`http://localhost:4000/api/comments/${commentId}`, {
      method: 'DELETE',
      headers: { Authorization: 'Bearer ' + token }
    });

    if (res.ok) {
      setComments(comments.filter(c => c._id !== commentId));
    } else {
      const j = await res.json();
      alert(j.message || 'Failed to delete comment');
    }
  };

  if (!post) return <div>Loading...</div>;

  return (
    <div>
      <button className="btn btn-sm btn-outline-secondary mb-3" onClick={onBack}>← Back</button>

      <div className="card mb-4">
        <div className="card-body">
          <h2 className="post-title">{post.title}</h2>
          <p className="post-meta">
            By {post.author?.username} • {new Date(post.createdAt).toLocaleString()}
          </p>
          <div className="mt-3" style={{ whiteSpace: 'pre-wrap' }}>{post.content}</div>
        </div>
      </div>

      <div className="mt-4">
        <h5>Comments</h5>
        {comments.map(c => (
          <div key={c._id} className="border rounded p-2 mb-2 d-flex justify-content-between align-items-start">
            <div>
              <strong>{c.author?.username}</strong> • <small className="text-muted">{new Date(c.createdAt).toLocaleString()}</small>
              <div>{c.content}</div>
            </div>
            {(user && (c.author?._id === user.id || user.isAdmin)) && (
              <button className="btn btn-sm btn-danger ms-2" onClick={() => deleteComment(c._id)}>Delete</button>
            )}
          </div>
        ))}

        {token && (
          <div className="mt-3">
            <textarea
              className="form-control mb-2"
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              rows={3}
              placeholder="Write a comment..."
            />
            <button className="btn btn-orange" onClick={addComment}>Add Comment</button>
          </div>
        )}
      </div>
    </div>
  );
}
