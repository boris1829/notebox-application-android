import React from 'react';

const NoteCard = ({ note, onView, onTogglePin }) => {

    return (
        <div
            className="card border-0 shadow-sm rounded-3 h-100"
            style={{
                background: '#ffffff'
            }}
        >

            <div className="card-body p-2">

                <div className="d-flex justify-content-between align-items-center gap-2">

                    <div className="d-flex align-items-center gap-2 flex-grow-1 min-width-0">

                        <div
                            className="rounded-2 d-flex align-items-center justify-content-center flex-shrink-0"
                            style={{
                                width: '32px',
                                height: '32px',
                                background: '#ede9fe',
                                color: '#7c3aed'
                            }}
                        >
                            <i className="bi bi-file-earmark-text"></i>
                        </div>

                        <h6
                            className="fw-semibold mb-0 text-break"
                            style={{
                                fontSize: '13px',
                                color: '#1e293b'
                            }}
                        >
                            {note.title}
                        </h6>

                    </div>

                    <button
                        type="button"
                        className={`btn btn-sm border-0 p-1 ${
                            note.pinned ? 'text-warning' : 'text-secondary'
                        }`}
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

                <button
                    className="btn btn-sm btn-light text-primary w-100 rounded-2 fw-semibold mt-2"
                    style={{ fontSize: '11px', padding: '5px' }}
                    onClick={() => onView(note)}
                >
                    Open Note
                    <i className="bi bi-arrow-up-right ms-1"></i>
                </button>

            </div>

        </div>
    );
};

export default NoteCard;