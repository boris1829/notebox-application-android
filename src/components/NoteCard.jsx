import React from 'react';

const NoteCard = ({ note, onView, onTogglePin }) => {

    const noteDate = note.updatedAt || note.createdAt;

    const formatDate = (date) => {
        if (!date) return '';

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) return '';

        const day = String(parsedDate.getDate()).padStart(2, '0');
        const month = String(parsedDate.getMonth() + 1).padStart(2, '0');
        const year = parsedDate.getFullYear();

        return `${day}/${month}/${year}`;
    };

    const handleCardKeyDown = (e) => {

        if (e.target !== e.currentTarget) return;

        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onView(note);
        }
    };

    return (
        <div
            className="note-card"
            onClick={() => onView(note)}
            role="button"
            tabIndex={0}
            onKeyDown={handleCardKeyDown}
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

                    {/* FAVORITE */}

                    <button
                        type="button"
                        className={`note-favorite-button ${note.pinned ? 'favorited' : ''}`}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onTogglePin(note.id);
                        }}
                        title={note.pinned ? 'Remove Favorite' : 'Add Favorite'}
                        aria-label={note.pinned ? 'Remove Favorite' : 'Add Favorite'}
                    >
                        <i className={`bi ${note.pinned ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                    </button>

                </div>

                {/* CONTENT */}

                <p className="note-card-content">
                    {note.content}
                </p>

                {/* DATE */}

                <div className="note-card-bottom">

                    <small className="note-card-time">
                        <i className="bi bi-calendar3"></i>
                        {formatDate(noteDate)}
                    </small>

                    <i className="bi bi-arrow-up-right note-card-arrow"></i>

                </div>

            </div>

        </div>
    );
};

export default NoteCard;