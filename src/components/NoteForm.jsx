import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const NoteForm = ({ editingNote, onSave, onCancel }) => {

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [focusedField, setFocusedField] = useState('');

  useEffect(() => {

    if (editingNote) {
      setTitle(editingNote.title || '');
      setContent(editingNote.content || '');
    } else {
      setTitle('');
      setContent('');
    }

    setFocusedField('');

  }, [editingNote]);

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!title.trim() && !content.trim()) {
      toast.warning('Please Enter Both Title and Content');
      return;
    }

    if (!title.trim()) {
      toast.warning('Please Enter Note Title!');
      return;
    }

    if (!content.trim()) {
      toast.warning('Please Enter Note Contents!');
      return;
    }

    onSave({
      title: title.trim(),
      content: content.trim()
    });

    setTitle('');
    setContent('');
    setFocusedField('');

  };

  return (

    <form className="note-form" onSubmit={handleSubmit}>

      {/* TITLE */}

      <div
        className={`note-form-group ${focusedField === 'title' || title ? 'is-active' : ''
          }`}
      >

        <label
          htmlFor="note-title"
          className="note-form-label"
        >
          Note Title
        </label>

        <input
          id="note-title"
          type="text"
          className="note-title-input"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setFocusedField('title')}
          onBlur={() => setFocusedField('')}
        />

      </div>


      {/* CONTENT */}

      <div
        className={`note-form-group ${focusedField === 'content' || content ? 'is-active' : ''
          }`}
      >

        <label
          htmlFor="note-content"
          className="note-form-label"
        >
          Your Content
        </label>

        <textarea
          id="note-content"
          className="note-content-input"
          placeholder="Your Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onFocus={() => setFocusedField('content')}
          onBlur={() => setFocusedField('')}
        />

      </div>


      {/* BUTTONS */}

      <div className="note-form-actions">

        <button
          type="submit"
          className="note-save-button"
        >

          <i
            className={`bi ${editingNote
              ? 'bi-check2-circle'
              : 'bi-plus-circle'
              }`}
          ></i>

          {editingNote ? 'Update Note' : 'Save Note'}

        </button>

        {editingNote && (

          <button
            type="button"
            className="note-cancel-button"
            onClick={onCancel}
          >
            Cancel
          </button>

        )}

      </div>

    </form>

  );

};

export default NoteForm;