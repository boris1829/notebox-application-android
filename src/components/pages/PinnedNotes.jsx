import React from 'react';
import NoteCard from '../NoteCard';
import SearchBar from '../SearchBar';

const PinnedNotes = ({
    notes,
    searchText,
    setSearchText,
    showPinnedOnly,
    setShowPinnedOnly,
    showUnPinned,
    setShowUnPinned,
    handleViewDetails,
    handleEdit,
    handleDelete,
    handleTogglePin
}) => {

    const pinnedNotes = notes.filter(note => note.pinned);

    const filteredPinnedNotes = pinnedNotes.filter(note =>
        note.title.toLowerCase().includes(searchText.toLowerCase()) ||
        note.content.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <div className="container py-3">

            <h2 className="fw-bold text-warning mb-3">
                Pinned Notes
                <span className="badge bg-warning text-dark ms-2">
                    {pinnedNotes.length}
                </span>
            </h2>

            <SearchBar
                searchText={searchText}
                setSearchText={setSearchText}
                showPinnedOnly={showPinnedOnly}
                setShowPinnedOnly={setShowPinnedOnly}
                showUnPinned={showUnPinned}
                setShowUnPinned={setShowUnPinned}
            />

            {filteredPinnedNotes.length > 0 ? (

                <div className="row g-3">

                    {filteredPinnedNotes.map(note => (

                        <div className="col-12 col-md-6 col-lg-4" key={note.id}>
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
                    <i className="bi bi-pin-angle display-4 text-warning"></i>
                    <h5 className="mt-3 fw-bold">No Pinned Notes</h5>
                    <p className="text-body-secondary">
                        You haven't pinned any notes yet.
                    </p>
                </div>

            )}

        </div>
    );
};

export default PinnedNotes;