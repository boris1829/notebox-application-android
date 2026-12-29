import React from 'react';
import NoteCard from '../NoteCard';
import SearchBar from '../SearchBar';

const ViewNotes = ({
    setPage,
    notes,
    showPinnedOnly,
    setShowPinnedOnly,
    showUnPinned,
    setShowUnPinned,
    searchText,
    setSearchText,
    filteredNotes,
    navigate,
    handleEdit,
    handleDelete,
    handleTogglePin,
    handleViewDetails
}) => {

    return (
        <>
            <div className="pt-3 mb-1">

                <div className="d-flex align-items-center gap-2 flex-wrap mb-4">

                    <button
                        className={`btn rounded-pill px-4 py-2 fw-semibold ${!showPinnedOnly && !showUnPinned
                                ? 'btn-primary shadow-sm'
                                : 'btn-outline-primary'
                            }`}
                        onClick={() => {
                            setPage('view');
                            navigate('/view');
                            setShowPinnedOnly(false);
                            setShowUnPinned(false);
                        }}
                    >
                        <i className="bi bi-journal-text me-2"></i>
                        All ({notes.length})
                    </button>

                    <button
                        className={`btn rounded-pill px-4 py-2 fw-semibold ${showPinnedOnly
                                ? 'btn-warning shadow-sm text-dark'
                                : 'btn-outline-warning'
                            }`}
                        onClick={() => {
                            setShowPinnedOnly(true);
                            setShowUnPinned(false);
                        }}
                    >
                        <i className="bi bi-pin-angle-fill me-2"></i>
                        Pinned ({notes.filter(note => note.pinned).length})
                    </button>

                    <button
                        className={`btn rounded-pill px-4 py-2 fw-semibold ${showUnPinned
                                ? 'btn-secondary shadow-sm'
                                : 'btn-outline-secondary'
                            }`}
                        onClick={() => {
                            setShowPinnedOnly(false);
                            setShowUnPinned(true);
                        }}
                    >
                        <i className="bi bi-pin me-2"></i>
                        Unpinned ({notes.filter(note => !note.pinned).length})
                    </button>

                </div>

                <h1 className="fw-bold text-body">
                    Your Notes
                </h1>

            </div>

            <SearchBar
                searchText={searchText}
                setSearchText={setSearchText}
                showPinnedOnly={showPinnedOnly}
                setShowPinnedOnly={setShowPinnedOnly}
                showUnPinned={showUnPinned}
                setShowUnPinned={setShowUnPinned}
            />

            {filteredNotes.length > 0 ? (

                <div className="row g-3">

                    {filteredNotes.map(note => (

                        <div
                            className="col-12 col-md-6 col-lg-4"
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

                <div className="text-center bg-body-tertiary text-body p-5 rounded shadow-sm">

                    <i className="bi bi-journal-x display-4 text-purple"></i>

                    <h5 className="mt-3 fw-bold">
                        No Notes Found
                    </h5>

                    <p className="text-body-secondary">
                        No matching notes available.
                    </p>

                </div>

            )}

        </>
    );
};

export default ViewNotes;