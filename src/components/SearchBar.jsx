const SearchBar = ({
    searchText,
    setSearchText,
    showPinnedOnly,
    setShowPinnedOnly,
    showUnPinned,
    setShowUnPinned
}) => {

    return (
        <div className="row g-2 mb-4">

            <div className="col">

                <div className="input-group">

                    <span className="input-group-text bg-body text-body">
                        <i className="bi bi-search"></i>
                    </span>

                    <input
                        type="text"
                        className="form-control bg-body text-body"
                        placeholder="Search notes..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />

                </div>

            </div>

            <div className="col-12 col-md-auto">

                <select
                    className="form-select form-control-sm bg-body text-body"
                    value={
                        showPinnedOnly ? 'pinned' : showUnPinned ? 'unpinned' : 'all'
                    }
                    onChange={(e) => {
                        setShowPinnedOnly(e.target.value === 'pinned');
                        setShowUnPinned(e.target.value === 'unpinned');
                    }}
                >
                    <option value="all">All Notes</option>
                    <option value="pinned">Pinned Notes</option>
                    <option value="unpinned">Unpinned Notes</option>
                </select>

            </div>

        </div>
    );
};

export default SearchBar;