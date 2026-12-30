import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const NoteForm = ({ editingNote, onSave, onCancel }) => {

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    } else {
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
    <div className="container py-2">

      <form onSubmit={handleSubmit}>

        <div className="card border-0 shadow-sm rounded-3 mb-2">

          <div className="card-body p-2">

            {/* TITLE */}

            <label className="form-label fw-semibold mb-1" style={{ fontSize: '13px', color:'#dd36f3' }}>
              Note Title
            </label>

            <input
              type="text"
              className="form-control form-control-sm bg-body-tertiary text-body border-0 rounded-3"
              placeholder="Give your note a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <hr className="my-2 opacity-25" />

            {/* CONTENT */}

            <label className="form-label fw-semibold mb-1" style={{ fontSize: '13px', color:'#fd38a5' }}>
              Your Content
            </label>

            <textarea
              className="form-control form-control-sm bg-body-tertiary text-body border-0 rounded-3"
              style={{
                minHeight: '150px',
                resize: 'vertical',
                lineHeight: '1.5',
                fontSize: '14px'
              }}
              placeholder="Start writing your thoughts here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

          </div>

        </div>


        {/* BUTTONS */}

        <div className="d-flex gap-2">

          <button
            type="submit"
            className="btn btn-primary btn-sm rounded-3 px-3 fw-semibold"
          >
            <i className={`bi ${editingNote ? 'bi-check2-circle' : 'bi-plus-circle'} me-1`}></i>

            {editingNote ? 'Update Note' : 'Save Note'}
          </button>

          {editingNote && (

            <button
              type="button"
              className="btn btn-outline-secondary btn-sm rounded-3 px-3"
              onClick={onCancel}
            >
              Cancel
            </button>

          )}

        </div>

      </form>

    </div>
  );
};

export default NoteForm;