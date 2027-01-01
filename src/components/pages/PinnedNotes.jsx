import React from 'react';
import NoteCard from '../NoteCard';

const PinnedNotes = ({
    notes,
    setPage,
    handleViewDetails,
    handleEdit,
    handleDelete,
    handleTogglePin
}) => {

    const pinnedNotes = notes.filter(note => note.pinned);

    const handleBack = () => {
        setPage('home');
    };

    return (
        <div className="pinned-notes-container">

            {/* HEADER */}

            <div className="pinned-notes-header">

                <div className="pinned-header-left">

                    <button
                        type="button"
                        className="page-back-button"
                        onClick={handleBack}
                        aria-label="Go Back"
                    >
                        <i className="bi bi-arrow-left"></i>
                    </button>

                    <div className="pinned-heading-content">
                        <h4 className="pinned-notes-title">
                            Favorites
                        </h4>

                        <small className="pinned-notes-subtitle">
                            {pinnedNotes.length} favorite notes
                        </small>
                    </div>

                </div>

                <div className="pinned-notes-icon">
                    <i className="bi bi-heart-fill"></i>
                </div>

            </div>

            {/* FAVORITE NOTES */}

            {pinnedNotes.length > 0 ? (

                <div className="pinned-notes-grid">

                    {pinnedNotes.map(note => (

                        <div
                            className="pinned-notes-grid-item"
                            key={note.id}
                        >

                            <NoteCard
                                note={note}
                                onView={() => handleViewDetails(note)}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                onTogglePin={handleTogglePin}
                            />

                        </div>

                    ))}

                </div>

            ) : (

                <div className="pinned-empty-state">

                    <div className="pinned-empty-icon">
                        <i className="bi bi-heart"></i>
                    </div>

                    <h6>No Favorite Notes Yet</h6>

                    <p>
                        Add notes to your favorites to find them here.
                    </p>

                </div>

            )}

        </div>
    );
};

export default PinnedNotes;