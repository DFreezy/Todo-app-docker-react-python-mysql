import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function App() {
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState({ name: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function loadMessages() {
    try {
      setError('');
      const response = await fetch(`${API_URL}/messages`);
      if (!response.ok) throw new Error('Could not load messages');
      const data = await response.json();
      setMessages(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadMessages();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);

    try {
      setError('');
      const response = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error('Could not create message');

      setForm({ name: '', message: '' });
      await loadMessages();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function deleteMessage(id) {
    try {
      setError('');
      const response = await fetch(`${API_URL}/messages/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Could not delete message');
      await loadMessages();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">React + Python + MySQL + Docker</p>
        <h1>Fullstack Message Board</h1>
        <p>
          A clean starter website with a React frontend, FastAPI backend,
          MySQL database, and Docker Compose setup.
        </p>
      </section>

      <section className="card">
        <h2>Add a message</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />

          <textarea
            placeholder="Write your message"
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
            required
          />

          <button disabled={loading}>{loading ? 'Saving...' : 'Save Message'}</button>
        </form>
        {error && <p className="error">{error}</p>}
      </section>

      <section className="messages">
        <h2>Messages</h2>
        {messages.length === 0 ? (
          <p>No messages yet.</p>
        ) : (
          messages.map((item) => (
            <article className="message" key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.message}</p>
                <small>{new Date(item.created_at).toLocaleString()}</small>
              </div>
              <button className="delete" onClick={() => deleteMessage(item.id)}>
                Delete
              </button>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
