import React, { useEffect, useState } from 'react';
import { App } from '@capacitor/app';

const AppInfo = ({ updateInfo }) => {

    const [appVersion, setAppVersion] = useState('');
    const [selectedTechnology, setSelectedTechnology] = useState(null);

    const technologies = [
        {
            name: 'React.js',
            icon: 'bi-filetype-js',
            className: 'tech-js',
            description: 'React.js is used to build the NoteBox user interface using reusable components. It helps manage pages, notes, and interactive features.'
        },
        {
            name: 'JavaScript',
            icon: 'bi-braces',
            className: 'tech-js',
            description: 'JavaScript handles the application logic, user interactions, note creation, editing, deletion, searching, and sorting.'
        },
        {
            name: 'Custom CSS',
            icon: 'bi-filetype-css',
            className: 'tech-css',
            description: 'Custom CSS is used to design the NoteBox interface, including colors, layouts, responsive screens, animations, and mobile styling.'
        },
        {
            name: 'Capacitor',
            icon: 'bi-phone',
            className: 'tech-mobile',
            description: 'Capacitor connects the React application with Android native features, such as folder access, file handling, and app information.'
        },
        {
            name: 'Local Storage',
            icon: 'bi-database',
            className: 'tech-storage',
            description: 'Local Storage saves notes and selected folder information on the device so that the data remains available after restarting the app.'
        }
    ];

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
                    color: 'checking'
                };

            case 'available':
                return {
                    text: `Update Available - Version ${updateInfo.version}`,
                    icon: 'bi-cloud-download',
                    color: 'success'
                };

            case 'uptodate':
                return {
                    text: 'Your app is up to date.',
                    icon: 'bi-check-circle-fill',
                    color: 'success'
                };

            case 'error':
                return {
                    text: 'Unable to check for updates.',
                    icon: 'bi-exclamation-circle',
                    color: 'error'
                };

            default:
                return {
                    text: 'Check for latest updates.',
                    icon: 'bi-info-circle',
                    color: 'muted'
                };
        }
    };

    const status = getUpdateStatus();

    const handleTechnologyClick = (technology) => {
        setSelectedTechnology(
            selectedTechnology?.name === technology.name
                ? null
                : technology
        );
    };

    return (
        <div className="app-info-container">

            {/* APP INFORMATION */}

            <div className="app-info-header">

                <button
                    type="button"
                    className="page-back-button"
                    onClick={() => window.history.back()}
                    aria-label="Go Back"
                >
                    <i className="bi bi-arrow-left"></i>
                </button>

                <div className="app-info-logo">
                    <i className="bi bi-journal-richtext"></i>
                </div>

                <div className="app-info-heading">

                    <h4>NoteBox</h4>

                    <p>Your Personal Notes App</p>

                    <span className="app-version-badge">
                        Version {appVersion || 'Loading...'}
                    </span>

                </div>

            </div>

            {/* TECHNOLOGIES */}

            <div className="app-info-card">

                <h6 className="app-info-card-title">
                    <i className="bi bi-code-slash"></i>
                    Technologies Used
                </h6>

                <div className="technology-grid">

                    {technologies.map((technology) => (

                        <button
                            type="button"
                            key={technology.name}
                            className={`technology-item ${selectedTechnology?.name === technology.name
                                    ? 'selected'
                                    : ''
                                }`}
                            onClick={() => handleTechnologyClick(technology)}
                            aria-expanded={
                                selectedTechnology?.name === technology.name
                            }
                        >
                            <i className={`bi ${technology.icon} ${technology.className}`}></i>

                            <span>{technology.name}</span>

                            <i className="bi bi-info-circle technology-info-icon"></i>

                        </button>

                    ))}

                </div>

                {/* TECHNOLOGY DESCRIPTION */}

                {selectedTechnology && (

                    <div className="technology-description">

                        <h6>
                            <i className={`bi ${selectedTechnology.icon} ${selectedTechnology.className}`}></i>
                            {selectedTechnology.name}
                        </h6>

                        <p>{selectedTechnology.description}</p>

                    </div>

                )}

            </div>

            {/* UPDATE STATUS */}

            <div className="app-info-card">

                <h6 className="app-info-card-title">
                    <i className="bi bi-arrow-repeat"></i>
                    Update Status
                </h6>

                <div className={`update-status ${status.color}`}>

                    <i className={`bi ${status.icon}`}></i>

                    <span>{status.text}</span>

                </div>

                <button
                    type="button"
                    className="update-check-button"
                    onClick={() => window.noteboxCheckUpdate?.()}
                >
                    <i className="bi bi-arrow-clockwise"></i>
                    Check for Updates
                </button>

            </div>

        </div>
    );
};

export default AppInfo;