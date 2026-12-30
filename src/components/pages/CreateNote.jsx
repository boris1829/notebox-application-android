import React from 'react';
import NoteForm from '../NoteForm';

const CreateNote = ({
    editingNote,
    handleSave,
    setEditingNote,
    setPage
}) => {

    return (
        <div className="container py-2">

            {/* COMPACT HEADER */}

            <div className="d-flex align-items-center gap-2 mb-2">

                <div
                    className="d-flex align-items-center justify-content-center rounded-3"
                    style={{
                        width: '36px',
                        height: '36px',
                        background: '#ede9fe',
                        color: '#6366f1'
                    }}
                >
                    <i className={`bi ${editingNote ? 'bi-pencil-square' : 'bi-journal-plus'}`}></i>
                </div>

                <div>
                    <h5 className="fw-bold mb-0" style={{ color: '#1e293b' }}>
                        {editingNote ? 'Edit Note' : 'Create Note'}
                    </h5>

                    <small className="text-secondary">
                        {editingNote
                            ? 'Update your thoughts'
                            : 'Save your thoughts and ideas'}
                    </small>
                </div>

            </div>


            {/* NOTE FORM */}

            <div
                className="bg-white rounded-3 shadow-sm p-2"
            >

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