import React, { useMemo, useState } from 'react';

const Home = ({
    notes,
    handlePageChange,
    handleViewDetails,
    handleEdit,
    handleDelete,
    handleTogglePin
}) => {

    const [sortBy, setSortBy] = useState('newest');
    const [openMenu, setOpenMenu] = useState(null);

    const formatDate = (date) => {
        if (!date) return '';

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) return '';

        const day = String(parsedDate.getDate()).padStart(2, '0');
        const month = String(parsedDate.getMonth() + 1).padStart(2, '0');
        const year = parsedDate.getFullYear();

        return `${day}/${month}/${year}`;
    };

    const sortedNotes = useMemo(() => {
        const sorted = [...notes];

        return sorted.sort((a, b) => {
            if (sortBy === 'oldest') {
                return new Date(a.createdAt) - new Date(b.createdAt);
            }

            if (sortBy === 'az') {
                return a.title.localeCompare(b.title);
            }

            if (sortBy === 'za') {
                return b.title.localeCompare(a.title);
            }

            return new Date(b.updatedAt || b.createdAt) -
                new Date(a.updatedAt || a.createdAt);
        });
    }, [notes, sortBy]);

    const handleMenuAction = (action, note) => {
        setOpenMenu(null);

        if (action === 'favorite') {
            handleTogglePin(note.id);
        }

        if (action === 'edit') {
            handleEdit(note);
        }

        if (action === 'delete') {
            handleDelete(note.id);
        }
    };

    return (
        <div className="home-container">

            <div className="home-toolbar">

                <h5 className="home-title">
                    All Notes
                    <span className="notes-count">{notes.length}</span>
                </h5>

                <select
                    className="notes-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="az">A to Z</option>
                    <option value="za">Z to A</option>
                </select>

            </div>

            {sortedNotes.length > 0 ? (

                <div className="notes-grid">

                    {sortedNotes.map((note) => (

                        <div className="notes-grid-item" key={note.id}>

                            <div
                                className="note-card home-note-card"
                                onClick={() => handleViewDetails(note)}
                            >

                                <div className="note-card-body">

                                    {/* HEADER */}

                                    <div className="note-card-top">

                                        <div className="note-card-heading">

                                            <div className="note-file-icon">
                                                <i className="bi bi-file-earmark-text"></i>
                                            </div>

                                            <h6 className="note-card-title">
                                                {note.title}
                                            </h6>

                                        </div>

                                        {/* THREE DOTS MENU */}

                                        <div
                                            className="note-menu-wrapper"
                                            onClick={(e) => e.stopPropagation()}
                                        >

                                            <button
                                                type="button"
                                                className="note-menu-button"
                                                onClick={() =>
                                                    setOpenMenu(
                                                        openMenu === note.id
                                                            ? null
                                                            : note.id
                                                    )
                                                }
                                                aria-label="Note options"
                                                aria-expanded={openMenu === note.id}
                                            >
                                                <i className="bi bi-three-dots-vertical"></i>
                                            </button>

                                            {openMenu === note.id && (

                                                <div className="note-dropdown">

                                                    <button
                                                        type="button"
                                                        title={note.pinned ? 'Remove Favorite' : 'Add to Favorites'}
                                                        onClick={() => handleMenuAction('favorite', note)}
                                                    >
                                                        <i className={`bi ${note.pinned ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        title="Edit"
                                                        onClick={() => handleMenuAction('edit', note)}
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="delete-option"
                                                        title="Delete"
                                                        onClick={() => handleMenuAction('delete', note)}
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>

                                                </div>

                                            )}

                                        </div>

                                    </div>

                                    {/* CONTENT */}

                                    <p className="note-card-content">
                                        {note.content}
                                    </p>

                                    {/* DATE */}

                                    <div className="note-card-bottom">

                                        <small className="note-card-time">

                                            <i className="bi bi-calendar3"></i>

                                            {formatDate(
                                                note.updatedAt || note.createdAt
                                            )}

                                        </small>

                                        <i className="bi bi-arrow-up-right note-card-arrow"></i>

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            ) : (

                <div className="home-empty-state">

                    <i className="bi bi-journal-plus empty-icon"></i>

                    <h5>No Notes Yet!</h5>

                    <p>Start capturing your thoughts and ideas.</p>

                    <button
                        type="button"
                        className="empty-create-button"
                        onClick={() => handlePageChange('create')}
                    >
                        <i className="bi bi-plus-lg"></i>
                        Create Your First Note
                    </button>

                </div>

            )}

        </div>
    );
};

export default Home;