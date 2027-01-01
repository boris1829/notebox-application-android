import React from 'react';

const Settings = ({
    handleChooseFolder,
    handlePageChange,
    selectedFolder
}) => {

    const handleBack = () => {
        handlePageChange('home');
    };

    return (

        <div className="settings-container">

            <div className="settings-header">

                <div className="settings-header-left">

                    <button
                        type="button"
                        className="page-back-button"
                        onClick={handleBack}
                        aria-label="Go Back"
                    >
                        <i className="bi bi-arrow-left"></i>
                    </button>

                    <div>
                        <h4 className="settings-title">Settings</h4>

                        <small className="settings-subtitle">
                            Manage your preferences
                        </small>
                    </div>

                </div>

                <div className="settings-header-icon">
                    <i className="bi bi-gear-fill"></i>
                </div>

            </div>


            {/* GENERAL */}

            <div className="settings-section">

                <small className="settings-section-title">
                    GENERAL
                </small>

                <button
                    type="button"
                    className="settings-option-card"
                    onClick={() => handlePageChange('appearance')}
                >

                    <div className="settings-option-icon appearance-icon">
                        <i className="bi bi-palette-fill"></i>
                    </div>

                    <div className="settings-option-content">

                        <h6>Appearance</h6>

                        <small>
                            Customize text and font style
                        </small>

                    </div>

                    <i className="bi bi-chevron-right settings-chevron"></i>

                </button>

            </div>


            {/* STORAGE */}

            <div className="settings-section">

                <small className="settings-section-title">
                    STORAGE
                </small>

                <div className="settings-option-card storage-card">

                    <div className="settings-option-icon storage-icon">

                        <i className="bi bi-folder-fill"></i>

                    </div>

                    <div className="settings-option-content">

                        <h6>Download Location</h6>

                        <small className="selected-folder-path">

                            <i className="bi bi-folder2-open"></i>

                            {selectedFolder || 'No folder selected'}

                        </small>

                    </div>

                    <button
                        type="button"
                        className="settings-choose-button"
                        onClick={handleChooseFolder}
                    >

                        <i className="bi bi-folder-plus"></i>

                        Choose

                    </button>

                </div>

            </div>

        </div>

    );
};

export default Settings;