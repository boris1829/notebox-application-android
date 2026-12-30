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
        <div className="container py-3">

            {/* PAGE HEADER */}

            <div className="mb-3">

                <div className="d-flex justify-content-between align-items-center mb-2">

                    <div>
                        <small
                            className="fw-bold"
                            style={{
                                color: '#6366f1',
                                fontSize: '10px',
                                letterSpacing: '1px'
                            }}
                        >
                            YOUR COLLECTION
                        </small>

                        <h4 className="fw-bold mb-0" style={{ color: '#1e293b' }}>
                            My Notes
                        </h4>

                        <small className="text-secondary">
                            All your thoughts in one place.
                        </small>
                    </div>

                    <div
                        className="rounded-3 d-flex align-items-center justify-content-center"
                        style={{
                            width: '40px',
                            height: '40px',
                            background: '#dbeafe',
                            color: '#2563eb'
                        }}
                    >
                        <i className="bi bi-journals fs-5"></i>
                    </div>

                </div>


                {/* FILTER TABS */}

                <div className="d-flex gap-2 p-1 rounded-3 bg-body-tertiary">

                    <button
                        className={`btn btn-sm flex-fill rounded-3 fw-semibold ${!showPinnedOnly && !showUnPinned
                            ? 'btn-primary shadow-sm'
                            : 'btn-transparent text-secondary'
                            }`}
                        onClick={() => {
                            setPage('view');
                            navigate('/view');
                            setShowPinnedOnly(false);
                            setShowUnPinned(false);
                        }}
                    >
                        All <span className="ms-1">{notes.length}</span>
                    </button>

                    <button
                        className={`btn btn-sm flex-fill rounded-3 fw-semibold ${showPinnedOnly
                            ? 'btn-warning shadow-sm text-dark'
                            : 'btn-transparent text-secondary'
                            }`}
                        onClick={() => {
                            setShowPinnedOnly(true);
                            setShowUnPinned(false);
                        }}
                    >
                        <i className="bi bi-pin-angle-fill me-1"></i>
                        {notes.filter(note => note.pinned).length}
                    </button>

                    <button
                        className={`btn btn-sm flex-fill rounded-3 fw-semibold ${showUnPinned
                            ? 'btn-secondary shadow-sm'
                            : 'btn-transparent text-secondary'
                            }`}
                        onClick={() => {
                            setShowPinnedOnly(false);
                            setShowUnPinned(true);
                        }}
                    >
                        <i className="bi bi-pin me-1"></i>
                        {notes.filter(note => !note.pinned).length}
                    </button>

                </div>

            </div>


            {/* SEARCH */}

            <div className="mb-3">
                <SearchBar
                    searchText={searchText}
                    setSearchText={setSearchText}
                    showPinnedOnly={showPinnedOnly}
                    setShowPinnedOnly={setShowPinnedOnly}
                    showUnPinned={showUnPinned}
                    setShowUnPinned={setShowUnPinned}
                />
            </div>


            {/* NOTES LIST */}

            {filteredNotes.length > 0 ? (

                <div className="row g-2">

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

                <div className="text-center py-4">

                    <div
                        className="rounded-circle mx-auto d-flex align-items-center justify-content-center mb-2"
                        style={{
                            width: '60px',
                            height: '60px',
                            background: '#e0e7ff',
                            color: '#4f46e5'
                        }}
                    >
                        <i className="bi bi-journal-x fs-2"></i>
                    </div>

                    <h6 className="fw-bold text-body mb-1">
                        No Notes Found
                    </h6>

                    <small className="text-secondary">
                        No matching notes available.
                    </small>

                </div>

            )}

        </div>
    );
};

export default ViewNotes;