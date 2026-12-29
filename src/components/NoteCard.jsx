import React from 'react';

const NoteCard = ({ note, onView, onEdit, onDelete, onTogglePin }) => {

    return (

        <div className="card shadow-sm border-light-subtle rounded-5 bg-dark bg-gradient h-100">

            <div className="card-body d-flex flex-column flex-sm-row 
             justify-content-between align-items-start align-items-sm-center gap-2">

                <h5
                    className="fw-bold mb-0 text-break flex-grow-1"
                    style={{
                        color:"goldenrod",
                    }}
                >
                    {note.title}
                </h5>

                <div className="d-flex gap-1 flex-shrink-0">

                    {/* View */}
                    <button className='btn btn-sm btn-success '
                    onClick={()=> onView(note)}
                    title='View Note'>
                        <i className='bi bi-arrow-right-square'></i>
                    </button>


                    {/* Edit */}

                    <button
                        className="btn btn-sm btn-primary"
                        onClick={() => onEdit(note)}
                        title="Edit Note"
                    >
                        <i className="bi bi-pencil"></i>
                    </button>

                    {/* Delete */}

                    <button
                        className="btn btn-sm btn-danger"
                        onClick={() => onDelete(note.id)}
                        title="Delete Note"
                    >
                        <i className="bi bi-trash"></i>
                    </button>


                    {/* Pin */}

                    <button
                        className={`btn btn-sm ${note.pinned ? 'btn-warning' : 'btn-outline-warning'}`}
                        onClick={() => onTogglePin(note.id)}
                        title={note.pinned ? 'Unpin Note' : 'Pin Note'}
                    >
                        <i className="bi bi-pin-angle-fill"></i>
                    </button>

                </div>



            </div>

        </div>

    );
}

export default NoteCard;