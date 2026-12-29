import React from 'react';
import NoteForm from '../NoteForm';

const CreateNote = ({
    editingNote,
    handleSave,
    setEditingNote,
    setPage
}) => {

    return (
        <div className="container home-container">

            <div className="home-heading d-flex justify-content-between align-items-center">

                <div>
                    {editingNote ? (
                        <>
                            <p className="tagline">UPDATE YOUR NOTES</p>

                            <h1 className="text-body">
                                Refine your <span>thoughts.</span>
                            </h1>

                            <p className="subtitle text-body-secondary">
                                Make changes to your note and keep your ideas up to date.
                            </p>
                        </>
                    ) : (
                        <>
                            <p className="tagline">YOUR PERSONAL SPACE</p>

                            <h1 className="text-body">
                                Capture your <span>thoughts.</span>
                            </h1>

                            <p className="subtitle text-body-secondary">
                                A calm place for ideas, reminders and everything in between.
                            </p>
                        </>
                    )}
                </div>

                <div className="home-icon">
                    <i className={`bi ${editingNote ? 'bi-pencil-square' : 'bi-journal-text'}`}></i>
                </div>

            </div>

            {/* Create Note Card */}

            <div className="create-note-card bg-body text-body">

                <div className="d-flex align-items-center mb-3">

                    <div className="pen-icon">
                        <i className="bi bi-pencil"></i>
                    </div>

                    <div className="ms-3">
                        <h5 className="mb-0">
                            {editingNote ? 'Edit Your Note' : 'Create a New Note'}
                        </h5>

                        <small className="text-body-secondary fw-bold">
                            What would you like to remember?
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

export default CreateNote;