import React from 'react';

const AppInfo = ({ updateInfo }) => {
    return (
        <div className="container py-4">

            <div className="text-center mb-4">
                <i className="bi bi-journal-richtext display-3 text-primary"></i>
                <h2 className="fw-bold mt-2 text-body">NoteBox</h2>
                <p className="text-body-secondary mb-1">Version 1.2</p>
            </div>

            <div className="mb-4">
                <h6 className="fw-bold text-body mb-3">
                    <i className="bi bi-code-slash me-2 text-primary"></i>
                    Technologies Used
                </h6>

                <div className="d-flex flex-wrap gap-2">
                    <span className="badge bg-primary p-2">React.js</span>
                    <span className="badge bg-secondary p-2">JavaScript</span>
                    <span className="badge bg-success p-2">Bootstrap</span>
                    <span className="badge bg-dark p-2">Capacitor</span>
                    <span className="badge bg-info p-2">Local Storage</span>
                </div>
            </div>

            <hr />

            <div className="mb-3">
                <h6 className="fw-bold text-body mb-2">
                    <i className="bi bi-arrow-repeat me-2 text-primary"></i>
                    Update Status
                </h6>

                {updateInfo.status === 'checking' &&
                    <span>Checking for updates...</span>}

                {updateInfo.status === 'available' &&
                    <span>Update Available — Version {updateInfo.version}</span>}

                {updateInfo.status === 'uptodate' &&
                    <span>Your app is up to date.</span>}

                {updateInfo.status === 'error' &&
                    <span>Unable to check for updates.</span>}

                <button
                    className="btn btn-outline-primary btn-sm d-block mt-3"
                    onClick={() => window.noteboxCheckUpdate?.()}
                >
                    <i className="bi bi-arrow-clockwise me-2"></i>
                    Check for Updates
                </button>
            </div>

        </div>
    );
};

export default AppInfo;