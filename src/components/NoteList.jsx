const NoteList = ({ notes, activeNote, setActiveNote, onAddNote }) => {
  return (
    <div className="note-list">
      <div className="note-list-header">
        <h2>Notes</h2>
        <button onClick={onAddNote} className="btn-add" aria-label="Add Note">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>
      <div className="note-list-items">
        {notes.length === 0 ? (
          <p className="no-notes">No notes yet.</p>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className={`note-item ${activeNote === note.id ? 'active' : ''}`}
              onClick={() => setActiveNote(note.id)}
            >
              <div className="note-item-title">
                {note.title || 'Untitled Note'}
              </div>
              <div className="note-item-preview">
                {note.content && note.content.substr(0, 50) + '...'}
              </div>
              <div className="note-item-date">
                {new Date(note.lastModified).toLocaleDateString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NoteList;
