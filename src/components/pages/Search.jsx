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
        <div className="container py-4">

            <h2 className="fw-bold mb-2 text-body">
                Search Notes
            </h2>

            <p className="text-body-secondary">
                Find your saved notes quickly.
            </p>

            <SearchBar
                searchText={searchText}
                setSearchText={setSearchText}
                showPinnedOnly={showPinnedOnly}
                setShowPinnedOnly={setShowPinnedOnly}
                showUnPinned={showUnPinned}
                setShowUnPinned={setShowUnPinned}
            />

            {filteredNotes.length > 0 ? (

                <div className="row g-3 mt-2">

                    {filteredNotes.map(note => (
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

                <div className="text-center bg-body-tertiary text-body p-5 rounded-4 mt-3">

                    <i className="bi bi-search display-4 text-secondary"></i>

                    <h5 className="fw-bold mt-3">
                        No Notes Found
                    </h5>

                    <p className="text-body-secondary">
                        Try searching with another title.
                    </p>

                </div>

            )}

        </div>
    );
};

export default Search;