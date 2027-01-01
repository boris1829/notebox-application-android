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

    const formatDate = (date) => {
        if (!date) return '';

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) return '';

        const day = String(parsedDate.getDate()).padStart(2, '0');
        const month = String(parsedDate.getMonth() + 1).padStart(2, '0');
        const year = parsedDate.getFullYear();

        return `${day}/${month}/${year}`;
    };

    const handleBack = () => {
        handlePageChange('view');
    };

    const handleEditNote = () => {
        handleEdit(selectedNote);
        setSelectedNote(null);
    };

    const handleToggleFavorite = () => {
        handleTogglePin(selectedNote.id);

        setSelectedNote({
            ...selectedNote,
            pinned: !selectedNote.pinned
        });
    };

    const handleDeleteNote = () => {
        handleDelete(selectedNote.id);
        setSelectedNote(null);
        setPage('view');
        navigate('/view');
    };

    return (
        <div className="note-details-container">

            {/* TOP BAR */}

            <div className="note-details-topbar">

                <button
                    type="button"
                    className="page-back-button"
                    onClick={handleBack}
                    aria-label="Go Back"
                >
                    <i className="bi bi-arrow-left"></i>
                </button>

                <small className="note-details-date">
                    <i className="bi bi-calendar3"></i>
                    {formatDate(
                        selectedNote.updatedAt || selectedNote.createdAt
                    )}
                </small>

            </div>

            {/* NOTE TITLE */}

            <div className="note-details-heading">

                <h3 className="note-details-title">
                    {selectedNote.title}
                </h3>

                {selectedNote.pinned && (
                    <span className="note-favorite-badge">
                        <i className="bi bi-heart-fill"></i>
                        Favorite
                    </span>
                )}

            </div>

            {/* NOTE CONTENT */}

            <div className="note-details-content-card">

                <div className="note-details-content">
                    {selectedNote.content}
                </div>

            </div>

            {/* NOTE ACTIONS */}

            {!selectedNote.isExternal && (

                <div className="note-details-actions">

                    <button
                        type="button"
                        className="note-action-button edit-action"
                        onClick={handleEditNote}
                    >
                        <i className="bi bi-pencil-square"></i>
                        Edit
                    </button>

                    <button
                        type="button"
                        className={`note-action-button favorite-action ${selectedNote.pinned ? 'favorited' : ''}`}
                        onClick={handleToggleFavorite}
                    >
                        <i className={`bi ${selectedNote.pinned ? 'bi-heart-fill' : 'bi-heart'}`}></i>

                        {selectedNote.pinned
                            ? 'Remove Favorite'
                            : 'Favorite'}
                    </button>

                    <button
                        type="button"
                        className="note-action-button delete-action"
                        onClick={handleDeleteNote}
                    >
                        <i className="bi bi-trash3"></i>
                        Delete
                    </button>

                </div>

            )}

        </div>
    );
};

export default NoteDetails;