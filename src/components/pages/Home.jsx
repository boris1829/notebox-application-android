import React from 'react';

const Home = ({ handlePageChange }) => {

    return (
        <div className="container py-4">

            <div className="p-4 p-md-5 rounded-4 bg-body-tertiary text-body mb-4">

                <p className="text-primary fw-bold mb-2">
                    WELCOME TO NOTEBOX
                </p>

                <h1 className="fw-bold text-body">
                    Your thoughts, <span className="text-primary">your space.</span>
                </h1>

                <p className="text-body-secondary">
                    Capture your ideas, save important information
                    and keep everything organized.
                </p>

                <button
                    className="btn btn-primary btn-lg mt-2"
                    onClick={() => handlePageChange('create')}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Create New Note
                </button>

            </div>

        </div>
    );
};

export default Home;