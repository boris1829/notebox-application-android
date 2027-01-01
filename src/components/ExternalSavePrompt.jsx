import React from 'react';

const ExternalSavePrompt = ({ onYes, onNo }) => {

    return (
        <div className="external-save-overlay">

            <div className="external-save-modal">

                <div className="external-save-icon">
                    <i className="bi bi-file-earmark-text"></i>
                </div>

                <h5 className="external-save-title">
                    Save External Note?
                </h5>

                <p className="external-save-description">
                    Do you want to save this TXT file to your NoteBox folder?
                </p>

                <div className="external-save-actions">

                    <button
                        type="button"
                        className="external-save-no"
                        onClick={onNo}
                    >
                        No
                    </button>

                    <button
                        type="button"
                        className="external-save-yes"
                        onClick={onYes}
                    >
                        <i className="bi bi-check2"></i>
                        Yes, Save
                    </button>

                </div>

            </div>

        </div>
    );
};

export default ExternalSavePrompt;