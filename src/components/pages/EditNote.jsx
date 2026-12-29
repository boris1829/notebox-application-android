import React from 'react';
import NoteForm from '../NoteForm';

const EditNote = ({
    editingNote,
    handleSave,
    setEditingNote,
    setPage
}) => {

    return (
        <div className="container home-container">

            <div className="home-heading d-flex justify-content-between align-items-center">

                <div>
                    <p className="tagline">UPDATE YOUR NOTES</p>

                    <h1 className="text-body">
                        Refine your <span>thoughts.</span>
                    </h1>

                    <p className="subtitle text-body-secondary">
                        Make changes to your note and keep your ideas up to date.
                    </p>
                </div>

                <div className="home-icon">
                    <i className="bi bi-pencil-square"></i>
                </div>

            </div>

            <div className="create-note-card bg-body text-body">

                <div className="d-flex align-items-center mb-3">

                    <div className="pen-icon">
                        <i className="bi bi-pencil"></i>
                    </div>

                    <div className="ms-3">
                        <h5 className="mb-0">Edit Your Note</h5>

                        <small className="text-body-secondary fw-bold">
                            What would you like to update?
                        </small>
                    </div>

                </div>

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
    );
};

export default EditNote;