import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import NoteList from './NoteList';
import NoteEditor from './NoteEditor';

const Dashboard = () => {
  const { user, logout } = useAuth();
  
  const [notes, setNotes] = useState(() => {
    if (!user) return [];
    const savedNotes = localStorage.getItem(`notes_${user.username}`);
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [activeNote, setActiveNote] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`notes_${user.username}`, JSON.stringify(notes));
    }
  }, [notes, user]);

  const onAddNote = () => {
    const newNote = {
      id: Date.now(),
      title: '',
      content: '',
      lastModified: Date.now(),
    };
    setNotes([newNote, ...notes]);
    setActiveNote(newNote.id);
  };

  const onUpdateNote = (updatedNote) => {
    const updatedNotesArray = notes.map((note) => {
      if (note.id === activeNote) {
        return updatedNote;
      }
      return note;
    });

    setNotes(updatedNotesArray);
  };

  const onDeleteNote = (idToDelete) => {
    setNotes(notes.filter((note) => note.id !== idToDelete));
    if (activeNote === idToDelete) {
      setActiveNote(false);
    }
  };

  const getActiveNote = () => {
    return notes.find((note) => note.id === activeNote);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>TypeWriter</h1>
        <div className="user-controls">
          <span>Welcome, {user?.username}</span>
          <button onClick={logout} className="btn-secondary">Logout</button>
        </div>
      </header>
      <main className="dashboard-content">
        <NoteList 
          notes={notes} 
          activeNote={activeNote} 
          setActiveNote={setActiveNote} 
          onAddNote={onAddNote}
        />
        <NoteEditor 
          activeNote={getActiveNote()} 
          onUpdateNote={onUpdateNote} 
          onDeleteNote={onDeleteNote}
        />
      </main>
    </div>
  );
};

export default Dashboard;
