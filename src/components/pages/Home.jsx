import React from 'react';

const Home = ({ handlePageChange }) => {

    return (
        <div className="container py-3">

            {/* WELCOME SECTION */}

            <div
                className="rounded-4 p-3 mb-3 shadow-sm"
                style={{
                    background: 'linear-gradient(135deg, #312e81, #6366f1)',
                    color: '#ffffff'
                }}
            >

                <div className="d-flex justify-content-between align-items-center">

                    <div>

                        <span
                            className="badge rounded-pill mb-2 px-2 py-1"
                            style={{
                                background: 'rgba(255,255,255,0.18)',
                                color: '#ffffff',
                                fontSize: '10px'
                            }}
                        >
                            WELCOME BACK
                        </span>

                        <h4 className="fw-bold mb-1 text-white">
                            Your thoughts,
                            <br />
                            your space.
                        </h4>

                        <p className="mb-2 text-white opacity-75" style={{ fontSize: '12px' }}>
                            Keep your ideas safe and organized.
                        </p>

                        <button
                            className="btn btn-light btn-sm text-primary fw-bold rounded-pill px-3"
                            onClick={() => handlePageChange('create')}
                        >
                            <i className="bi bi-plus-lg me-1"></i>
                            Create Note
                        </button>

                    </div>

                    <div
                        className="d-none d-sm-flex align-items-center justify-content-center rounded-circle"
                        style={{
                            width: '75px',
                            height: '75px',
                            background: 'rgba(255,255,255,0.15)'
                        }}
                    >
                        <i
                            className="bi bi-journal-richtext"
                            style={{ fontSize: '42px' }}
                        ></i>
                    </div>

                </div>

            </div>


            {/* QUICK ACTIONS HEADING */}

            <div className="d-flex align-items-center gap-2 mb-2">

                <i
                    className="bi bi-lightning-charge-fill"
                    style={{ color: '#6366f1', fontSize: '17px' }}
                ></i>

                <h6 className="fw-bold mb-0" style={{ color: '#1e293b' }}>
                    Quick Actions
                </h6>

            </div>


            {/* QUICK ACTIONS */}

            <div className="row">

                {/* MY NOTES */}

                <div className="col-6">

                    <button
                        className="card border-0 shadow-sm rounded-3 w-100 text-start p-2"
                        style={{
                            background: '#ffffff',
                            minHeight: '85px'
                        }}
                        onClick={() => handlePageChange('view')}
                    >

                        <div
                            className="rounded-2 d-flex align-items-center justify-content-center mb-2"
                            style={{
                                width: '30px',
                                height: '30px',
                                background: '#dbeafe',
                                color: '#2563eb'
                            }}
                        >
                            <i className="bi bi-journal-text"></i>
                        </div>

                        <h6
                            className="fw-semibold mb-0"
                            style={{ fontSize: '13px', color: '#1e293b' }}
                        >
                            My Notes
                        </h6>

                        <small className="text-secondary" style={{ fontSize: '10px' }}>
                            View all notes
                        </small>

                    </button>

                </div>


                {/* PINNED NOTES */}

                <div className="col-6">

                    <button
                        className="card border-0 shadow-sm rounded-3 w-100 text-start p-2"
                        style={{
                            background: '#ffffff',
                            minHeight: '85px'
                        }}
                        onClick={() => handlePageChange('pinned')}
                    >

                        <div
                            className="rounded-2 d-flex align-items-center justify-content-center mb-2"
                            style={{
                                width: '30px',
                                height: '30px',
                                background: '#fef3c7',
                                color: '#d97706'
                            }}
                        >
                            <i className="bi bi-pin-angle-fill"></i>
                        </div>

                        <h6
                            className="fw-semibold mb-0"
                            style={{ fontSize: '13px', color: '#1e293b' }}
                        >
                            Pinned Notes
                        </h6>

                        <small className="text-secondary" style={{ fontSize: '10px' }}>
                            Important notes
                        </small>

                    </button>

                </div>

            </div>

        </div>
    );
};

export default Home;