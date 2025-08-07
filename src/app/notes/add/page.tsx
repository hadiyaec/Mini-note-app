'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Note } from '../../../types/note';

export default function AddNotePage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newNote: Note = {
      id: Date.now(),
      title,
      content,
    };

    const existingNotes = localStorage.getItem('notes');
    const notes: Note[] = existingNotes ? JSON.parse(existingNotes) : [];
    notes.push(newNote);
    localStorage.setItem('notes', JSON.stringify(notes));

    router.push('/notes');
  };

  return (
    <main style={{ padding: 20 }}>
      <h1>➕ Add a New Note</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label><br />
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label>Content:</label><br />
          <textarea
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
        <button type="submit">💾 Save</button>
      </form>
    </main>
  );
}
