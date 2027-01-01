import React from 'react';
import NoteForm from '../NoteForm';

const CreateNote = ({
    editingNote,
    handleSave,
    setEditingNote,
    setPage
}) => {

    const handleBack = () => {
        if (editingNote) {
            setEditingNote(null);
            setPage('view');
        } else {
            setPage('home');
        }
    };

    return (
        <div className="create-note-container">

            {/* EDITOR HEADER */}

            <div className="create-note-header">

                <div className="create-header-left">

                    <button
                        type="button"
                        className="page-back-button"
                        onClick={handleBack}
                        aria-label="Go Back"
                    >
                        <i className="bi bi-arrow-left"></i>
                    </button>

                    <div className="create-note-icon">
                        <i className={`bi ${editingNote
                                ? 'bi-pencil-square'
                                : 'bi-journal-plus'
                            }`}></i>
                    </div>

                    <div className="create-note-heading">

                        <h5>
                            {editingNote ? 'Edit Note' : 'New Note'}
                        </h5>

                        <small>
                            {editingNote
                                ? 'Make changes to your note'
                                : 'Write down your thoughts'}
                        </small>

                    </div>

                </div>

                <span className="create-editor-badge">
                    <i className="bi bi-pencil"></i>
                    Editor
                </span>

            </div>

            {/* NOTE EDITOR */}

            <div className="create-note-card">

                <div className="create-note-card-body">

                    <NoteForm
                        editingNote={editingNote}
                        onSave={handleSave}
                        onCancel={() => {
                            setEditingNote(null);
                            setPage('view');
                        }}
                    />

                </div>

            </div>

        </div>
    );
};

export default CreateNote;