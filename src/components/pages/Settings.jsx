import React from 'react';

const Settings = ({
    theme,
    setTheme,
    handleChooseFolder,
    handlePageChange
}) => {

    return (
        <div className="container py-4">

            <h2 className="fw-bold text-body mb-4">
                Settings
            </h2>

            {/* Theme */}
            <div className="d-flex align-items-center justify-content-between py-3 border-bottom">

                <div className="d-flex align-items-center">
                    <i className="bi bi-moon-stars fs-4 text-primary me-3"></i>
                    <h5 className="fw-bold text-body mb-0">Theme</h5>
                </div>

                <div className="form-check form-switch">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        checked={theme === 'dark'}
                        onChange={(e) =>
                            setTheme(e.target.checked ? 'dark' : 'light')
                        }
                    />
                </div>

            </div>

            {/* Appearance */}
            <button
                className="btn bg-body text-body border-0 w-100 d-flex align-items-center justify-content-between py-3 border-bottom rounded-0"
                onClick={() => handlePageChange('appearance')}
            >
                <span className="d-flex align-items-center">
                    <i className="bi bi-palette fs-4 text-primary me-3"></i>
                    <span className="fw-bold">Appearance</span>
                </span>

                <i className="bi bi-chevron-right"></i>
            </button>

            {/* Download Location */}
            <div className="d-flex align-items-center justify-content-between py-3 border-bottom">

                <div className="d-flex align-items-center">
                    <i className="bi bi-folder2-open fs-4 text-primary me-3"></i>
                    <h5 className="fw-bold text-body mb-0">
                        Download Location
                    </h5>
                </div>

                <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={handleChooseFolder}
                >
                    <i className="bi bi-folder-plus me-1"></i>
                    Choose
                </button>

            </div>

        </div>
    );
};

export default Settings;