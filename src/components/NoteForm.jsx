import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const NoteForm = ({ editingNote, onSave, onCancel }) => {

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {

    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    }
    else {
      setTitle('');
      setContent('');
    }

  }, [editingNote]);

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!title.trim()) {
      toast.warning("Please Enter Note Title!");
      return;
    }

    if (!content.trim()) {
      toast.warning("Please Enter Note Contents!");
      return;
    }

    onSave({
      title: title.trim(),
      content: content.trim()
    });

    setTitle('');
    setContent('');
  };

  return (

    <form onSubmit={handleSubmit}>

      <input
        type="text"
        className="form-control note-title-input mb-2 bg-body text-body"
        placeholder="Give your note a title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="form-control note-content-input mb-2 bg-body text-body"
        placeholder="Start writing here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="5"
      />

      <button type="submit" className="btn btn-primary px-4">
        <i
          className={`bi ${editingNote ? 'bi-pencil-square' : 'bi-plus-lg me-2'}`}>
        </i>{" "}
        {editingNote ? 'Update Note' : 'Save Note'}
      </button>

      {editingNote && (

        <button
          type="button"
          className="btn btn-secondary ms-2"
          onClick={onCancel}
        >
          Cancel
        </button>

      )}

    </form>
  );
};

export default NoteForm;