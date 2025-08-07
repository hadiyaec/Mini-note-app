'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Note } from '../../types/note';

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    const storedNotes = localStorage.getItem('notes');
    if (storedNotes) {
      setNotes(JSON.parse(storedNotes));
    }
  }, []);

  const deleteNote = (id: number) => {
    const updatedNotes = notes.filter(note => note.id !== id);
    setNotes(updatedNotes);
    localStorage.setItem('notes', JSON.stringify(updatedNotes));
  };

  return (
    <main style={{ padding: 20 }}>
      <h1>🗒️ All Notes</h1>
      <Link href="/notes/add">➕ Add Note</Link>

      {notes.length === 0 ? (
        <p>No notes found.</p>
      ) : (
        <ul>
          {notes.map(note => (
            <li key={note.id} style={{ border: '1px solid #ccc', margin: 10, padding: 10 }}>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <button onClick={() => deleteNote(note.id)}>🗑 Delete</button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}