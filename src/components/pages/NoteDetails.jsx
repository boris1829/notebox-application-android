import React from 'react';

const NoteDetails = ({
    selectedNote,
    setSelectedNote,
    handleEdit,
    handleDelete,
    handleTogglePin,
    navigate,
    setPage,
    handlePageChange
}) => {

    return (
        <div className="container py-3">

            {/* NOTE HEADER */}

            <div className="mb-3">

                <div className="d-flex align-items-center gap-2 mb-2">

                    <i className="bi bi-journal-text text-primary"></i>

                    <small className="text-primary fw-bold">
                        NOTE DETAILS
                    </small>

                    {selectedNote.pinned && (
                        <span className="badge bg-warning-subtle text-warning-emphasis ms-auto">
                            <i className="bi bi-pin-angle-fill me-1"></i>
                            Pinned
                        </span>
                    )}

                </div>

                <h4 className="fw-bold text-body mb-0">
                    {selectedNote.title}
                </h4>

            </div>


            {/* NOTE CONTENT */}

            <div className="card border-0 shadow-sm rounded-3 mb-3">

                <div className="card-body p-3">

                    <div className="d-flex align-items-center gap-2 mb-2 text-secondary">

                        <i className="bi bi-file-text"></i>

                        <small className="fw-semibold">
                            CONTENT
                        </small>

                    </div>

                    <div
                        className="note-content text-body"
                        style={{
                            whiteSpace: 'pre-wrap',
                            overflowWrap: 'anywhere',
                            lineHeight: '1.6',
                            minHeight: '100px',
                            fontSize: '15px'
                        }}
                    >
                        {selectedNote.content}
                    </div>

                </div>

            </div>


            {/* ACTION BUTTONS */}

            {!selectedNote?.isExternal && (

                <div className="mb-3">

                    <small className="fw-bold text-secondary d-block mb-2">
                        NOTE ACTIONS
                    </small>

                    <div className="d-flex gap-2 flex-wrap">

                        <button
                            className="btn btn-primary btn-sm rounded-pill px-3"
                            onClick={() => {
                                handleEdit(selectedNote);
                                setSelectedNote(null);
                            }}
                        >
                            <i className="bi bi-pencil me-1"></i>
                            Edit
                        </button>

                        <button
                            className="btn btn-outline-danger btn-sm rounded-pill px-3"
                            onClick={() => {
                                handleDelete(selectedNote.id);
                                setSelectedNote(null);
                                setPage('view');
                                navigate('/view');
                            }}
                        >
                            <i className="bi bi-trash me-1"></i>
                            Delete
                        </button>

                        <button
                            className={`btn btn-sm rounded-pill px-3 ${selectedNote.pinned
                                    ? 'btn-warning'
                                    : 'btn-outline-warning'
                                }`}
                            onClick={() => {
                                handleTogglePin(selectedNote.id);
                                setSelectedNote({
                                    ...selectedNote,
                                    pinned: !selectedNote.pinned
                                });
                            }}
                        >
                            <i className="bi bi-pin-angle-fill me-1"></i>
                            {selectedNote.pinned ? 'Unpin' : 'Pin'}
                        </button>

                    </div>

                </div>

            )}


            {/* BACK BUTTON */}

            <button
                className="btn btn-light btn-sm border rounded-pill px-3 mt-1"
                onClick={() => handlePageChange('view')}
            >
                <i className="bi bi-arrow-left me-1"></i>
                Back to Notes
            </button>

        </div>
    );
};

export default NoteDetails;