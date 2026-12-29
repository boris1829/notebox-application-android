import React from 'react';

const NoteCard = ({ note, onView, onTogglePin }) => {

    return (
        <div className="card shadow-sm border rounded-4 bg-body text-body h-100">

            <div className="card-body d-flex justify-content-between align-items-center gap-2">

                <h5 className="fw-bold mb-0 text-break flex-grow-1 text-primary">
                    {note.title}
                </h5>

                <div className="d-flex gap-2 flex-shrink-0">

                    {/* View */}
                    <button
                        className="btn btn-sm btn-success"
                        onClick={() => onView(note)}
                        title="View Note"
                    >
                        <i className="bi bi-arrow-right-square"></i>
                    </button>

                    {/* Pin */}
                    <button
                        type="button"
                        className={`btn btn-sm ${note.pinned ? 'btn-warning' : 'btn-outline-warning'}`}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onTogglePin(note.id);
                        }}
                        title={note.pinned ? 'Unpin Note' : 'Pin Note'}
                    >
                        <i className="bi bi-pin-angle-fill"></i>
                    </button>

                </div>

            </div>

        </div>
    );
};

export default NoteCard;