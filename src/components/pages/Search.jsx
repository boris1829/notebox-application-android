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
    handleTogglePin,
    setPage
}) => {

    const handleBack = () => {
        setPage('home');
    };

    return (
        <div className="search-page-container">

            {/* HEADER */}

            <div className="search-page-header">

                <div className="search-header-left">

                    <button
                        type="button"
                        className="page-back-button"
                        onClick={handleBack}
                        aria-label="Go Back"
                    >
                        <i className="bi bi-arrow-left"></i>
                    </button>

                    <div>
                        <h4 className="search-page-title">
                            Search
                        </h4>

                        <small className="search-page-subtitle">
                            Find your notes easily
                        </small>
                    </div>

                </div>

                <div className="search-page-icon">
                    <i className="bi bi-search"></i>
                </div>

            </div>

            {/* SEARCH BAR */}

            <div className="search-bar-container">

                <SearchBar
                    searchText={searchText}
                    setSearchText={setSearchText}
                    showPinnedOnly={showPinnedOnly}
                    setShowPinnedOnly={setShowPinnedOnly}
                    showUnPinned={showUnPinned}
                    setShowUnPinned={setShowUnPinned}
                />

            </div>

            {/* SEARCH RESULTS */}

            {searchText.trim() && filteredNotes.length > 0 && (

                <div className="search-results-header">

                    <small>Search Results</small>

                    <span className="search-results-count">
                        {filteredNotes.length} {filteredNotes.length === 1 ? 'Note' : 'Notes'} Found
                    </span>

                </div>

            )}

            {/* NOTES LIST */}

            {filteredNotes.length > 0 ? (

                <div className="search-notes-grid">

                    {filteredNotes.map(note => (

                        <div
                            className="search-notes-grid-item"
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

                /* EMPTY STATE */

                <div className="search-empty-state">

                    <div className="search-empty-icon">
                        <i className="bi bi-search"></i>
                    </div>

                    <h6>
                        {searchText.trim()
                            ? 'No Notes Found'
                            : 'Search Your Notes'}
                    </h6>

                    <p>
                        {searchText.trim()
                            ? 'Try another title or keyword.'
                            : 'Enter a title or keyword to find your notes.'}
                    </p>

                </div>

            )}

        </div>
    );
};

export default Search;