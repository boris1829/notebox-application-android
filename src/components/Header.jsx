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
        { name: 'Home', icon: 'bi-house-door-fill', value: 'home' },
        { name: 'Notes', icon: 'bi-journal-bookmark-fill', value: 'view' },
        { name: 'Create', icon: 'bi-plus-lg', value: 'create' },
        { name: 'Pinned', icon: 'bi-pin-angle-fill', value: 'pinned' },
        { name: 'Search', icon: 'bi-search', value: 'search' }
    ];

    return (
        <>
            {/* TOP NAVBAR */}

            <nav
                className="navbar sticky-top border-0"
                style={{
                    background: 'rgba(255, 255, 255, 0.78)',
                    backdropFilter: 'blur(18px)',
                    WebkitBackdropFilter: 'blur(18px)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.7)',
                    boxShadow: '0 4px 20px rgba(30, 41, 59, 0.06)',
                    zIndex: 1020
                }}
            >
                <div className="container py-2">

                    {/* LOGO AND APP NAME */}

                    <button
                        className="btn border-0 p-0 d-flex align-items-center"
                        onClick={() => handleNavigation('home')}
                    >
                        <div
                            className="d-flex align-items-center justify-content-center rounded-3 me-2"
                            style={{
                                width: '44px',
                                height: '44px',
                                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                                color: '#fff',
                                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.25)'
                            }}
                        >
                            <i className="bi bi-journal-richtext fs-4"></i>
                        </div>

                        <div className="text-start">
                            <div
                                className="fw-bold"
                                style={{
                                    fontSize: '23px',
                                    letterSpacing: '1px',
                                    lineHeight: '25px',
                                    color: '#1e293b'
                                }}
                            >
                                NOTEBOX
                            </div>

                            <small style={{ color: '#64748b', fontSize: '11px' }}>
                                Your personal notes
                            </small>
                        </div>
                    </button>

                    {/* TOP RIGHT MENU */}

                    <div className="dropdown">

                        <button
                            className="btn border-0 rounded-circle d-flex align-items-center justify-content-center"
                            style={{
                                width: '42px',
                                height: '42px',
                                background: 'rgba(99, 102, 241, 0.09)',
                                color: '#6366f1'
                            }}
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-label="Menu"
                        >
                            <i className="bi bi-grid-fill fs-5"></i>
                        </button>

                        <ul
                            className="dropdown-menu dropdown-menu-end shadow border-0 rounded-4 mt-2 p-2"
                            style={{
                                background: 'rgba(255, 255, 255, 0.96)',
                                backdropFilter: 'blur(15px)',
                                minWidth: '180px'
                            }}
                        >

                            <li>
                                <button
                                    className="dropdown-item rounded-3 py-2"
                                    onClick={() => handleNavigation('home')}
                                >
                                    <i className="bi bi-house-door me-2 text-primary"></i>
                                    Home
                                </button>
                            </li>

                            <li>
                                <button
                                    className="dropdown-item rounded-3 py-2"
                                    onClick={() => handleNavigation('settings')}
                                >
                                    <i className="bi bi-gear me-2 text-primary"></i>
                                    Settings
                                </button>
                            </li>

                            <li>
                                <button
                                    className="dropdown-item rounded-3 py-2"
                                    onClick={() => handleNavigation('info')}
                                >
                                    <i className="bi bi-info-circle me-2 text-primary"></i>
                                    About Info
                                </button>
                            </li>

                        </ul>
                    </div>

                </div>
            </nav>


            {/* BOTTOM NAVIGATION */}

            <nav
                className="fixed-bottom border-0"
                style={{
                    background: 'rgba(255, 255, 255, 0.75)',
                    backdropFilter: 'blur(18px)',
                    WebkitBackdropFilter: 'blur(18px)',
                    borderTop: '1px solid rgba(255, 255, 255, 0.6)',
                    boxShadow: '0 -5px 25px rgba(30, 41, 59, 0.08)',
                    zIndex: 1030
                }}
            >
                <div className="container">

                    <div className="d-flex justify-content-around align-items-center w-100 py-2">

                        {menuItems.map((item) => {

                            const isActive =
                                page === item.value ||
                                (item.value === 'create' && page === 'edit');

                            return (
                                <button
                                    key={item.value}
                                    type="button"
                                    title={item.name}
                                    aria-label={item.name}
                                    className={`btn border-0 d-flex align-items-center justify-content-center rounded-4 ${isActive
                                        ? 'bg-primary text-white'
                                        : 'bg-transparent text-secondary'
                                        }`}
                                    style={{
                                        width: '48px',
                                        height: '44px',
                                        transition: 'all 0.25s ease',
                                        boxShadow: isActive
                                            ? '0 4px 12px rgba(99, 102, 241, 0.3)'
                                            : 'none'
                                    }}
                                    onClick={() => handleNavigation(item.value)}
                                >
                                    <i className={`bi ${item.icon} fs-5`}></i>
                                </button>
                            );
                        })}

                    </div>

                </div>
            </nav>

        </>
    );
};

export default Header;