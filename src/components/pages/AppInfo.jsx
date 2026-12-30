import React, { useEffect, useState } from 'react';
import { App } from '@capacitor/app';

const AppInfo = ({ updateInfo }) => {

    const [appVersion, setAppVersion] = useState('');

    useEffect(() => {
        const getAppVersion = async () => {
            try {
                const info = await App.getInfo();
                setAppVersion(info.version);
            } catch (error) {
                console.error('Unable to get app version:', error);
                setAppVersion('Unknown');
            }
        };

        getAppVersion();
    }, []);

    const getUpdateStatus = () => {
        switch (updateInfo.status) {
            case 'checking':
                return {
                    text: 'Checking for updates...',
                    icon: 'bi-arrow-repeat',
                    color: 'text-primary'
                };

            case 'available':
                return {
                    text: `Update Available - Version ${updateInfo.version}`,
                    icon: 'bi-cloud-download',
                    color: 'text-success'
                };

            case 'uptodate':
                return {
                    text: 'Your app is up to date.',
                    icon: 'bi-check-circle-fill',
                    color: 'text-success'
                };

            case 'error':
                return {
                    text: 'Unable to check for updates.',
                    icon: 'bi-exclamation-circle',
                    color: 'text-danger'
                };

            default:
                return {
                    text: 'Check for latest updates.',
                    icon: 'bi-info-circle',
                    color: 'text-secondary'
                };
        }
    };

    const status = getUpdateStatus();

    return (
        <div className="container py-4">

            {/* APP HEADER */}

            <div className="text-center mb-5">

                <div
                    className="rounded-4 d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                        width: '85px',
                        height: '85px',
                        background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                        color: 'white'
                    }}
                >
                    <i className="bi bi-journal-richtext display-5"></i>
                </div>

                <h2 className="fw-bold text-body mb-1">
                    NOTEBOX
                </h2>

                <p className="text-secondary mb-1">
                    Your Personal Notes App
                </p>

                <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2">
                    Version {appVersion || 'Loading...'}
                </span>

            </div>

            {/* TECHNOLOGIES */}

            <div className="mb-4">

                <h6 className="fw-bold text-body mb-3">
                    <i className="bi bi-code-slash text-primary me-2"></i>
                    Technologies Used
                </h6>

                <div className="d-flex flex-column gap-3">

                    <div className="d-flex align-items-center gap-3">
                        <i className="bi bi-filetype-js fs-5 text-warning"></i>
                        <span className="text-body">React.js</span>
                    </div>

                    <div className="d-flex align-items-center gap-3">
                        <i className="bi bi-braces fs-5 text-warning"></i>
                        <span className="text-body">JavaScript</span>
                    </div>

                    <div className="d-flex align-items-center gap-3">
                        <i className="bi bi-bootstrap fs-5 text-primary"></i>
                        <span className="text-body">Bootstrap</span>
                    </div>

                    <div className="d-flex align-items-center gap-3">
                        <i className="bi bi-phone fs-5 text-success"></i>
                        <span className="text-body">Capacitor</span>
                    </div>

                    <div className="d-flex align-items-center gap-3">
                        <i className="bi bi-database fs-5 text-info"></i>
                        <span className="text-body">Local Storage</span>
                    </div>

                </div>

            </div>

            <hr className="my-4" />

            {/* UPDATE STATUS */}

            <div>

                <h6 className="fw-bold text-body mb-3">
                    <i className="bi bi-arrow-repeat text-primary me-2"></i>
                    Update Status
                </h6>

                <div className={`d-flex align-items-center gap-2 ${status.color}`}>
                    <i className={`bi ${status.icon}`}></i>
                    <span>{status.text}</span>
                </div>

                <button
                    className="btn btn-outline-primary btn-sm rounded-pill mt-3 px-3"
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