import React, { useState } from 'react';

export default function Register({ onRegister }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:4000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });
      const data = await res.json();
      if (res.ok) {
        onRegister(data.token);
        alert('Registration successful!');
      } else {
        alert(data.message || 'Registration failed');
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to server');
    }
    setLoading(false);
  };

  return (
    <div className="card p-4" style={{ maxWidth: 420 }}>
      <h3>Register</h3>
      <input className="form-control mb-2" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input className="form-control mb-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input className="form-control mb-2" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="btn btn-orange" onClick={submit} disabled={loading}>
        {loading ? 'Registering...' : 'Register'}
      </button>
    </div>
  );
}
