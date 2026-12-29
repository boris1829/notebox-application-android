
const Header = ({ notesCount, pinnedCount, page, setPage,
    editingNote, setEditingNote, selectedNote, setSelectedNote }) => {

    return (
        <>
            <nav className="navbar bg-transparent border-bottom border-secondary-subtle">
                <div className="container py-2">

                    <a className="navbar-brand fw-bold"
                        style={{
                             color: 'darkmagenta',
                             fontSize:"30px" 

                            }} 
                        href="#"
                        onClick={() => {
                            setSelectedNote(null);
                            setEditingNote(null);
                        }}>
                        <i className="bi bi-journal-richtext me-2"></i>
                        Note - Box
                    </a>


                    {/* Top Right Count Buttons */}

                    <div className="d-flex gap-2">
                        <button
                            className={`fw-bold btn ${page === 'view' ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => setPage('view')}
                        >
                            <i className="bi bi-journal-text me-1"></i>
                            Notes: {notesCount}
                        </button>

                        <button
                            className={`fw-bold btn ${page === 'pinned' ? 'btn-warning' : 'btn-outline-warning'}`}
                            onClick={() => setPage('pinned')}
                        >
                            <i className="bi bi-pin-angle-fill me-1"></i>
                            Pinned: {pinnedCount}
                        </button>

                    </div>

                </div>
            </nav>

            <div className="bg-transparent">
                <div className="container py-2 d-flex justify-content-center">

                    <button
                        className={`fw-bold btn 
                            ${`btn ${page === 'create' && !editingNote
                                ? 'btn-primary'
                                : 'btn-outline-secondary'}`}  mx-2`}
                        onClick={() => {
                            setEditingNote(null);
                            setPage('create');
                        }}
                    >
                        <i className="bi bi-journal-text me-2"></i>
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
                        className={`fw-bold btn 
                            ${page === 'view' && !selectedNote
                                ? 'btn-primary'
                                : 'btn-outline-secondary'}  mx-2`}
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
                            className="fw-bold btn btn-primary"
                            onClick={() => {
                                setSelectedNote(null);
                                setPage('pinned');
                            }}
                        >
                            Pinned Notes
                        </button>
                    )

                    }


                </div>
            </div>
        </>
    );
}

export default Header;