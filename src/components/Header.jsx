import React from 'react';

const Header = ({
    notesCount,
    pinnedCount,
    page,
    setPage,
    editingNote,
    setEditingNote,
    selectedNote,
    setSelectedNote
}) => {

    return (
        <>
            <nav className="navbar bg-transparent border-bottom border-secondary-subtle">
                <div className="container py-2">

                    <div className="d-flex flex-column flex-sm-row 
                    justify-content-between align-items-center w-100 gap-3">

                        <a
                            className="navbar-brand fw-bold mb-0"
                            style={{
                                color: 'darkmagenta',
                                fontSize: "28px"
                            }}
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                setSelectedNote(null);
                                setEditingNote(null);
                                setPage('create');
                            }}
                        >
                            <i className="bi bi-journal-richtext me-2"></i>
                            Note - Box
                        </a>

                        <div className="d-flex gap-2 flex-wrap justify-content-center">

                            <button
                                className={`fw-bold btn btn-sm ${page === 'view'
                                    ? 'btn-primary'
                                    : 'btn-outline-primary'}`}
                                onClick={() => setPage('view')}
                            >
                                <i className="bi bi-journal-text me-1"></i>
                                Notes: {notesCount}
                            </button>

                            <button
                                className={`fw-bold btn btn-sm ${page === 'pinned'
                                    ? 'btn-warning'
                                    : 'btn-outline-warning'}`}
                                onClick={() => setPage('pinned')}
                            >
                                <i className="bi bi-pin-angle-fill me-1"></i>
                                Pinned: {pinnedCount}
                            </button>

                        </div>

                    </div>

                </div>
            </nav>

            <div className="bg-transparent border-bottom border-secondary-subtle">
                <div className="container py-2">

                    <div className="d-flex justify-content-center 
                    flex-wrap gap-2">

                        <button
                            className={`fw-bold btn ${page === 'create' && !editingNote
                                ? 'btn-primary'
                                : 'btn-outline-secondary'}`}
                            onClick={() => {
                                setEditingNote(null);
                                setPage('create');
                            }}
                        >
                            <i className="bi bi-journal-plus me-2"></i>
                            Create Notes
                        </button>

                        {editingNote && page === 'create' && (
                            <button
                                className="fw-bold btn btn-primary"
                                onClick={() => setPage('create')}
                            >
                                <i className="bi bi-pencil-square me-2"></i>
                                Edit Notes
                            </button>
                        )}

                        <button
                            className={`fw-bold btn ${page === 'view' && !selectedNote
                                ? 'btn-primary'
                                : 'btn-outline-secondary'}`}
                            onClick={() => {
                                setSelectedNote(null);
                                setPage('view');
                            }}
                        >
                            <i className="bi bi-journal-text me-2"></i>
                            View Notes
                        </button>

                        {page === 'pinned' && (
                            <button
                                className="fw-bold btn btn-warning"
                                onClick={() => {
                                    setSelectedNote(null);
                                    setPage('pinned');
                                }}
                            >
                                Pinned Notes
                            </button>
                        )}

                    </div>

                </div>
            </div>
        </>
    );
};

export default Header;