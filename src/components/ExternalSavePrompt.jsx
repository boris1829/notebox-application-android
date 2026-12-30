import React from 'react';

const ExternalSavePrompt = ({ onYes, onNo }) => {

    return (
        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
            style={{
                backgroundColor: 'rgba(0,0,0,0.6)',
                zIndex: 9999
            }}
        >
            <div className="card shadow p-4 mx-3" style={{ maxWidth: '350px' }}>

                <h5 className="mb-3">Save External Note?</h5>

                <p className="text-muted">
                    Do you want to save this TXT file to your NoteBox folder?
                </p>

                <div className="d-flex justify-content-end gap-2">

                    <button
                        className="btn btn-outline-secondary"
                        onClick={onNo}
                    >
                        No
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={onYes}
                    >
                        Yes
                    </button>

                </div>

            </div>
        </div>
    );
};

export default ExternalSavePrompt;