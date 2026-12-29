import React from 'react';

const Header = ({
    notesCount,
    pinnedCount,
    page,
    setPage,
    editingNote,
    setEditingNote,
    selectedNote,
    setSelectedNote
}) => {

    const handleNavigation = (value) => {
        setSelectedNote(null);
        setEditingNote(null);
        setPage(value);
    };

    const menuItems = [
        { name: 'Home', icon: 'bi-house', value: 'home' },
        { name: 'Notes', icon: 'bi-journal-text', value: 'view' },
        { name: 'Create', icon: 'bi-plus-circle', value: 'create' },
        { name: 'Pinned', icon: 'bi-pin-angle', value: 'pinned' },
        { name: 'Search', icon: 'bi-search', value: 'search' }
    ];

    return (
        <>
            {/* TOP NAVBAR */}

            <nav className="navbar bg-body border-bottom shadow-sm sticky-top">
                <div className="container py-2">

                    <a
                        className="navbar-brand fw-bold mb-0"
                        style={{
                            color: 'var(--bs-primary)',
                            fontSize: '26px'
                        }}
                        href="#"
                        onClick={(e) => {
                            e.preventDefault();
                            handleNavigation('home');
                        }}
                    >
                        <i className="bi bi-journal-richtext me-2"></i>
                        NoteBox
                    </a>

                    {/* TOP RIGHT MENU */}

                    <div className="dropdown">

                        <button
                            className="btn bg-body text-body border-0"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-label="Menu"
                        >
                            <i className="bi bi-three-dots-vertical fs-4"></i>
                        </button>

                        <ul className="dropdown-menu dropdown-menu-end shadow">

                            <li>
                                <button
                                    className="dropdown-item"
                                    onClick={() => handleNavigation('home')}
                                >
                                    <i className="bi bi-house me-2"></i>
                                    Home
                                </button>
                            </li>

                            <li>
                                <button
                                    className="dropdown-item"
                                    onClick={() => handleNavigation('settings')}
                                >
                                    <i className="bi bi-gear me-2"></i>
                                    Settings
                                </button>
                            </li>

                            <li>
                                <button
                                    className="dropdown-item"
                                    onClick={() => handleNavigation('info')}
                                >
                                    <i className="bi bi-info-circle me-2"></i>
                                    About Info
                                </button>
                            </li>

                        </ul>
                    </div>

                </div>
            </nav>


            {/* BOTTOM ICON NAVIGATION */}

            <nav className="navbar bg-body border-top shadow-lg fixed-bottom">

                <div className="container">

                    <div className="d-flex justify-content-around align-items-center w-100 py-1">

                        {menuItems.map((item) => (

                            <button
                                key={item.value}
                                type="button"
                                title={item.name}
                                aria-label={item.name}
                                className={`btn border-0 d-flex align-items-center justify-content-center px-3 py-1 ${page === item.value ||
                                        (item.value === 'create' && page === 'edit')
                                        ? 'text-primary'
                                        : 'text-secondary'
                                    }`}
                                onClick={() => handleNavigation(item.value)}
                            >

                                <i className={`bi ${item.icon} fs-4`}></i>

                            </button>

                        ))}

                    </div>

                </div>

            </nav>

        </>
    );
};

export default Header;