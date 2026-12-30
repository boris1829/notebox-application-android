import React from 'react';

const Settings = ({
    handleChooseFolder,
    handlePageChange
}) => {

    return (
        <div className="container py-4">

            {/* HEADER */}

            <div className="mb-4">

                <div className="d-flex align-items-center gap-3">

                    <div
                        className="rounded-4 d-flex align-items-center justify-content-center"
                        style={{
                            width: '55px',
                            height: '55px',
                            background: '#dbeafe',
                            color: '#2563eb'
                        }}
                    >
                        <i className="bi bi-gear-wide-connected fs-2"></i>
                    </div>

                    <div>
                        <small className="text-primary fw-bold">
                            PERSONALIZE
                        </small>

                        <h2 className="fw-bold text-body mb-0">
                            Settings
                        </h2>
                    </div>

                </div>

                <p className="text-secondary mt-3 mb-0">
                    Manage your NoteBox preferences.
                </p>

            </div>

            {/* APPEARANCE */}

            <h6 className="fw-bold text-secondary mb-3">
                GENERAL
            </h6>

            <button
                className="card border-0 shadow-sm rounded-4 mb-3 w-100 text-start"
                onClick={() => handlePageChange('appearance')}
            >

                <div className="card-body p-3">

                    <div className="d-flex align-items-center justify-content-between">

                        <div className="d-flex align-items-center gap-3">

                            <div
                                className="rounded-3 d-flex align-items-center justify-content-center"
                                style={{
                                    width: '48px',
                                    height: '48px',
                                    background: '#fce7f3',
                                    color: '#db2777'
                                }}
                            >
                                <i className="bi bi-palette-fill fs-4"></i>
                            </div>

                            <div>
                                <h6 className="fw-bold text-body mb-1">
                                    Appearance
                                </h6>

                                <small className="text-secondary">
                                    Customize text and font style
                                </small>
                            </div>

                        </div>

                        <i className="bi bi-chevron-right text-secondary"></i>

                    </div>

                </div>

            </button>

            {/* STORAGE */}

            <h6 className="fw-bold text-secondary mb-3 mt-4">
                STORAGE
            </h6>

            <div className="card border-0 shadow-sm rounded-4">

                <div className="card-body p-3">

                    <div className="d-flex align-items-center justify-content-between gap-2">

                        <div className="d-flex align-items-center gap-3">

                            <div
                                className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                style={{
                                    width: '48px',
                                    height: '48px',
                                    background: '#dcfce7',
                                    color: '#16a34a'
                                }}
                            >
                                <i className="bi bi-folder-fill fs-4"></i>
                            </div>

                            <div>
                                <h6 className="fw-bold text-body mb-1">
                                    Download Location
                                </h6>

                                <small className="text-secondary">
                                    Choose your TXT storage folder
                                </small>
                            </div>

                        </div>

                        <button
                            className="btn btn-success btn-sm rounded-pill px-3"
                            onClick={handleChooseFolder}
                        >
                            <i className="bi bi-folder-plus me-1"></i>
                            Choose
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Settings;