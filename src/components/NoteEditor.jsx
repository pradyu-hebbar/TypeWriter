const NoteEditor = ({ activeNote, onUpdateNote, onDeleteNote }) => {
  if (!activeNote)
    return <div className="no-active-note">Select a note or create a new one</div>;

  const onEditField = (key, value) => {
    onUpdateNote({
      ...activeNote,
      [key]: value,
      lastModified: Date.now(),
    });
  };

  return (
    <div className="note-editor">
      <div className="note-editor-header">
        <input
          type="text"
          id="note-title"
          value={activeNote.title}
          onChange={(e) => onEditField('title', e.target.value)}
          placeholder="Untitled Note"
          autoFocus
        />
        <button
          className="btn-delete"
          onClick={() => onDeleteNote(activeNote.id)}
        >
          Delete
        </button>
      </div>
      <div className="note-editor-body">
        <textarea
          id="note-content"
          value={activeNote.content}
          onChange={(e) => onEditField('content', e.target.value)}
          placeholder="Start writing..."
        />
      </div>
    </div>
  );
};

export default NoteEditor;
