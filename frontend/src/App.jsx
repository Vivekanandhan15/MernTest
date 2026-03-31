import React, { useEffect, useState } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import { fetchNotes, createNote } from './notesApi';
import BASE_URL from './config';

function App() {
  const [notes, setNotes] = useState([]);

  const getNotes = async () => {
    const data = await fetchNotes();
    setNotes(data);
  };

  useEffect(() => {
    const fetchNotes = async () => {
      const res = await fetch(`${BASE_URL}/notes`)
      const data = await res.json()
      setNotes(data)
    }
    fetchNotes()
  }, []);

  const addNote = async (title, content) => {
    await createNote(title, content);
    getNotes();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Notes App</h2>

      <NoteForm onAdd={addNote} />
      <hr />
      <NoteList notes={notes} />
    </div>
  );
}

export default App;