import React from 'react';
import NoteCard from '../NoteCard';
import SearchBar from '../SearchBar';

const Search = ({
    searchText,
    setSearchText,
    showPinnedOnly,
    setShowPinnedOnly,
    showUnPinned,
    setShowUnPinned,
    filteredNotes,
    handleViewDetails,
    handleEdit,
    handleDelete,
    handleTogglePin
}) => {

    return (
        <div className="container py-3">

            {/* SEARCH HEADER */}

            <div
                className="rounded-4 p-3 mb-3 shadow-sm"
                style={{
                    background: 'linear-gradient(135deg, #134e4a, #0d9488)',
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
                            FIND ANYTHING
                        </small>

                        <h4 className="fw-bold mt-1 mb-1">
                            Search Notes
                        </h4>

                        <small className="opacity-75">
                            Your ideas are just a search away.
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
                        <i className="bi bi-search fs-4"></i>
                    </div>

                </div>

            </div>


            {/* SEARCH BOX */}

            <div className="card border-0 shadow-sm rounded-3 mb-3">

                <div className="card-body p-2">

                    <label
                        className="form-label fw-semibold text-body mb-2"
                        style={{ fontSize: '13px' }}
                    >
                        Search your collection
                    </label>

                    <SearchBar
                        searchText={searchText}
                        setSearchText={setSearchText}
                        showPinnedOnly={showPinnedOnly}
                        setShowPinnedOnly={setShowPinnedOnly}
                        showUnPinned={showUnPinned}
                        setShowUnPinned={setShowUnPinned}
                    />

                </div>

            </div>


            {/* SEARCH RESULTS */}

            {searchText.trim() && filteredNotes.length > 0 && (

                <div className="d-flex justify-content-between align-items-center mb-2">

                    <h6 className="fw-bold text-body mb-0">
                        Search Results
                    </h6>

                    <span
                        className="badge rounded-pill bg-success px-2 py-1"
                        style={{ fontSize: '10px' }}
                    >
                        {filteredNotes.length} Found
                    </span>

                </div>

            )}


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
                            background: '#ccfbf1',
                            color: '#0f766e'
                        }}
                    >
                        <i className="bi bi-search fs-2"></i>
                    </div>

                    <h6 className="fw-bold text-body mb-1">
                        {searchText.trim()
                            ? 'No Notes Found'
                            : 'Search Your Notes'}
                    </h6>

                    <small className="text-secondary">
                        {searchText.trim()
                            ? 'Try another title or keyword.'
                            : 'Enter a title or keyword to find your notes.'}
                    </small>

                </div>

            )}

        </div>
    );
};

export default Search;