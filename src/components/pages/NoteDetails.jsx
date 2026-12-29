import React from 'react';

const NoteDetails = ({
    selectedNote,
    setSelectedNote,
    handleEdit,
    handleDelete,
    handleTogglePin,
    navigate,
    setPage
}) => {

    return (
        <div className="card border-0 mb-0 mt-0 bg-transparent">

            <div className="card-body px-2 px-md-4">
                <h1 className="fw-bold text-body mb-3">
                    {selectedNote.title}
                </h1>

                <p className="note-content fs-5 p-3 rounded-3 bg-body text-body">
                    {selectedNote.content}
                </p>

                <div className="mt-1 d-flex gap-2 flex-wrap">

                    <button
                        className="btn btn-primary"
                        onClick={() => {
                            handleEdit(selectedNote);
                            setSelectedNote(null);
                        }}
                    >
                        <i className="bi bi-pencil me-2"></i>
                        Edit
                    </button>

                    <button
                        className="btn btn-danger"
                        onClick={() => {
                            handleDelete(selectedNote.id);
                            setSelectedNote(null);
                            setPage('view');
                            navigate('/view');
                        }}
                    >
                        <i className="bi bi-trash me-2"></i>
                        Delete
                    </button>

                    <button
                        className={`btn btn-sm ${selectedNote.pinned ? 'btn-warning' : 'btn-outline-warning'}`}
                        onClick={() => {
                            handleTogglePin(selectedNote.id);
                            setSelectedNote({
                                ...selectedNote,
                                pinned: !selectedNote.pinned
                            });
                        }}
                    >
                        <i className="bi bi-pin-angle-fill me-2"></i>
                        {selectedNote.pinned ? 'Unpin' : 'Pin'}
                    </button>

                </div>

            </div>

            <div className="mt-0">
                <button
                    className="btn btn-secondary mt-4 d-flex"
                    onClick={() => {
                        setSelectedNote(null);
                        navigate('/view');
                        setPage('view');
                    }}
                >
                    <i className="bi bi-arrow-left me-2"></i>
                    Back to Notes
                </button>
            </div>

        </div>
    );
};

export default NoteDetails;