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

            {/* HEADER */}

            <div
                className="rounded-4 p-3 mb-3 shadow-sm"
                style={{
                    background: 'linear-gradient(135deg, #78350f, #d97706)',
                    color: '#fff'
                }}
            >

                <div className="d-flex justify-content-between align-items-center">

                    <div>

                        <small
                            className="fw-bold"
                            style={{
                                fontSize: '10px',
                                letterSpacing: '1px',
                                opacity: 0.8
                            }}
                        >
                            YOUR FAVORITES
                        </small>

                        <h4 className="fw-bold mt-1 mb-1">
                            Pinned Notes
                        </h4>

                        <small className="opacity-75">
                            Keep important notes close.
                        </small>

                    </div>

                    <div
                        className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                        style={{
                            width: '45px',
                            height: '45px',
                            background: 'rgba(255,255,255,0.2)'
                        }}
                    >
                        <i className="bi bi-pin-angle-fill fs-4"></i>
                    </div>

                </div>

                <div className="mt-2">

                    <span
                        className="badge rounded-pill bg-white text-dark px-2 py-1"
                        style={{ fontSize: '11px' }}
                    >
                        <i className="bi bi-bookmark-fill me-1"></i>
                        {pinnedNotes.length} Pinned Notes
                    </span>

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


            {/* NOTES */}

            {filteredPinnedNotes.length > 0 ? (

                <>

                    <div className="d-flex align-items-center gap-2 mb-2">

                        <i
                            className="bi bi-bookmark-star-fill"
                            style={{ color: '#d97706' }}
                        ></i>

                        <h6 className="fw-bold text-body mb-0">
                            Your Important Notes
                        </h6>

                    </div>

                    <div className="row g-2">

                        {filteredPinnedNotes.map(note => (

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

                </>

            ) : (

                <div className="text-center py-4">

                    <div
                        className="rounded-circle mx-auto d-flex align-items-center justify-content-center mb-2"
                        style={{
                            width: '60px',
                            height: '60px',
                            background: '#fef3c7',
                            color: '#d97706'
                        }}
                    >
                        <i className="bi bi-pin-angle fs-2"></i>
                    </div>

                    <h6 className="fw-bold text-body mb-1">
                        No Pinned Notes
                    </h6>

                    <small className="text-secondary">
                        Pin your important notes to find them here.
                    </small>

                </div>

            )}

        </div>
    );
};

export default PinnedNotes;