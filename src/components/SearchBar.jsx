import React from 'react';

const SearchBar = ({
    searchText,
    setSearchText,
    showPinnedOnly,
    setShowPinnedOnly,
    showUnPinned,
    setShowUnPinned
}) => {

    const handleFilterChange = (e) => {
        setShowPinnedOnly(e.target.value === 'pinned');
        setShowUnPinned(e.target.value === 'unpinned');
    };

    return (
        <div className="search-bar">

            <div className="search-input-wrapper">

                <i className="bi bi-search search-input-icon"></i>

                <input
                    type="text"
                    className="search-input"
                    placeholder="Search notes..."
                    aria-label="Search notes"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />

                {searchText && (
                    <button
                        type="button"
                        className="search-clear-button"
                        onClick={() => setSearchText('')}
                        aria-label="Clear search"
                    >
                        <i className="bi bi-x-lg"></i>
                    </button>
                )}

            </div>

            <div className="search-filter-wrapper">

                <i className="bi bi-funnel search-filter-icon"></i>

                <select
                    className="search-filter-select"
                    aria-label="Filter notes"
                    value={
                        showPinnedOnly
                            ? 'pinned'
                            : showUnPinned
                                ? 'unpinned'
                                : 'all'
                    }
                    onChange={handleFilterChange}
                >
                    <option value="all">All</option>
                    <option value="pinned">Favorites</option>
                    <option value="unpinned">Others</option>
                </select>

                <i className="bi bi-chevron-down search-filter-arrow"></i>

            </div>

        </div>
    );
};

export default SearchBar;