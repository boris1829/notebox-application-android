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

    const pinnedCount = notes.filter(note => note.pinned).length;
    const unPinnedCount = notes.length - pinnedCount;

    const handleBack = () => {
        setPage('home');
        navigate('/home');
    };

    const handleFilter = (filter) => {

        if (filter === 'all') {
            setPage('view');
            navigate('/view');
            setShowPinnedOnly(false);
            setShowUnPinned(false);
        }

        if (filter === 'pinned') {
            setShowPinnedOnly(true);
            setShowUnPinned(false);
        }

        if (filter === 'unpinned') {
            setShowPinnedOnly(false);
            setShowUnPinned(true);
        }
    };

    const activeFilter = showPinnedOnly
        ? 'pinned'
        : showUnPinned
            ? 'unpinned'
            : 'all';

    return (
        <div className="view-notes-container">

            <div className="view-notes-header">

                <div className="view-header-left">

                    <button
                        type="button"
                        className="page-back-button"
                        onClick={handleBack}
                        aria-label="Go Back"
                    >
                        <i className="bi bi-arrow-left"></i>
                    </button>

                    <div>
                        <h4 className="view-notes-title">Notes</h4>

                        <small className="view-notes-subtitle">
                            {notes.length} {notes.length === 1 ? 'note' : 'notes'} in total
                        </small>
                    </div>

                </div>

                <div className="view-notes-icon">
                    <i className="bi bi-journal-text"></i>
                </div>

            </div>

            <div className="view-notes-search">

                <SearchBar
                    searchText={searchText}
                    setSearchText={setSearchText}
                    showPinnedOnly={showPinnedOnly}
                    setShowPinnedOnly={setShowPinnedOnly}
                    showUnPinned={showUnPinned}
                    setShowUnPinned={setShowUnPinned}
                />

            </div>

            {/* FILTER TABS */}

            <div className="notes-filter-tabs">

                <button
                    type="button"
                    className={`notes-filter-button ${activeFilter === 'all' ? 'active' : ''}`}
                    onClick={() => handleFilter('all')}
                >
                    <span>All</span>
                    {' '}
                    <span className="filter-count">{notes.length}</span>
                </button>

                <button
                    type="button"
                    className={`notes-filter-button ${activeFilter === 'pinned' ? 'active' : ''}`}
                    onClick={() => handleFilter('pinned')}
                >
                    <i className="bi bi-heart-fill"></i>
                    {" "}
                    <span>Favorites</span>
                    {" "}
                    <span className="filter-count">{pinnedCount}</span>
                </button>

                <button
                    type="button"
                    className={`notes-filter-button ${activeFilter === 'unpinned' ? 'active' : ''}`}
                    onClick={() => handleFilter('unpinned')}
                >
                    <i className="bi bi-journal"></i>
                    {" "}
                    <span>Others</span>
                    {" "}
                    <span className="filter-count">{unPinnedCount}</span>
                </button>

            </div>

            {filteredNotes.length > 0 && (

                <div className="notes-result-info">

                    <small>
                        {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'} found
                    </small>

                    {searchText && (
                        <button
                            type="button"
                            onClick={() => setSearchText('')}
                        >
                            Clear Search
                        </button>
                    )}

                </div>

            )}

            {filteredNotes.length > 0 ? (

                <div className="view-notes-grid">

                    {filteredNotes.map(note => (

                        <div
                            className="view-notes-grid-item"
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

                <div className="view-notes-empty">

                    <div className="view-empty-icon">
                        <i className="bi bi-journal-x"></i>
                    </div>

                    <h6>
                        {searchText
                            ? 'No Matching Notes'
                            : activeFilter === 'pinned'
                                ? 'No Favorite Notes'
                                : activeFilter === 'unpinned'
                                    ? 'No Other Notes'
                                    : 'No Notes Yet'}
                    </h6>

                    <p>
                        {searchText
                            ? 'Try searching with a different keyword.'
                            : 'Your notes will appear here.'}
                    </p>

                </div>

            )}

        </div>
    );
};

export default ViewNotes;