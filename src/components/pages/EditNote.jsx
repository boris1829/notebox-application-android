import React from 'react';
import NoteForm from '../NoteForm';

const EditNote = ({
    editingNote,
    handleSave,
    setEditingNote,
    setPage
}) => {

    return (
        <div className="container py-2">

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
                    <i className="bi bi-pencil-square"></i>
                </div>

                <div>
                    <h5 className="fw-bold mb-0" style={{ color: '#1e293b' }}>
                        Edit Note
                    </h5>

                    <small className="text-secondary">
                        Update your thoughts
                    </small>
                </div>

            </div>

            <div className="bg-white rounded-3 shadow-sm p-2">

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