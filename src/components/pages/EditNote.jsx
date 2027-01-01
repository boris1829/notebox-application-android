import React from 'react';
import NoteForm from '../NoteForm';

const EditNote = ({
    editingNote,
    handleSave,
    setEditingNote,
    setPage
}) => {

    const handleBack = () => {
        setEditingNote(null);
        setPage('view');
    };

    return (
        <div className="edit-note-container">

            {/* HEADER */}

            <div className="edit-note-header">

                <button
                    type="button"
                    className="page-back-button"
                    onClick={handleBack}
                    aria-label="Go Back"
                >
                    <i className="bi bi-arrow-left"></i>
                </button>

                <div className="edit-note-icon">
                    <i className="bi bi-pencil-square"></i>
                </div>

                <div className="edit-note-heading">

                    <h5>Edit Note</h5>

                    <small>
                        Update your note
                    </small>

                </div>

            </div>

            {/* NOTE FORM */}

            <div className="edit-note-card">

                <div className="edit-note-card-body">

                    <NoteForm
                        editingNote={editingNote}
                        onSave={handleSave}
                        onCancel={handleBack}
                    />

                </div>

            </div>

        </div>
    );
};

export default EditNote;