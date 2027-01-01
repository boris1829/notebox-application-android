import React from 'react';

const Sidebar = ({
    page,
    setPage,
    notesCount,
    showSidebar,
    setShowSidebar
}) => {

    const menuItems = [
        { name: 'Home', icon: 'bi-house-door-fill', value: 'home' },
        { name: 'Notes', icon: 'bi-journal-text', value: 'view', count: notesCount },
        { name: 'Search', icon: 'bi-search', value: 'search' },
        { name: 'Settings', icon: 'bi-gear-fill', value: 'settings' },
        { name: 'About', icon: 'bi-info-circle-fill', value: 'info' }
    ];

    const handleNavigation = (value) => {
        setPage(value);
        setShowSidebar(false);
    };

    return (
        <>
            {/* SIDEBAR OVERLAY */}

            <div
                className={`sidebar-overlay ${showSidebar ? 'show' : ''}`}
                onClick={() => setShowSidebar(false)}
                aria-hidden="true"
            />

            {/* SIDEBAR */}

            <aside
                className={`app-sidebar ${showSidebar ? 'open' : ''}`}
                aria-label="Main Sidebar"
            >

                {/* SIDEBAR HEADER */}

                <div className="sidebar-header">

                    <div className="sidebar-brand">

                        <div className="sidebar-logo">
                            <i className="bi bi-journal-richtext"></i>
                        </div>

                        <h6>NoteBox</h6>

                    </div>

                    <button
                        type="button"
                        className="sidebar-close"
                        onClick={() => setShowSidebar(false)}
                        aria-label="Close Sidebar"
                    >
                        <i className="bi bi-x-lg"></i>
                    </button>

                </div>

                <div className="sidebar-divider"></div>

                <small className="sidebar-menu-title">
                    MENU
                </small>

                {/* MENU ITEMS */}

                <nav className="sidebar-menu" aria-label="Main Navigation">

                    {menuItems.map(item => {

                        const active = page === item.value;

                        return (
                            <button
                                key={item.value}
                                type="button"
                                onClick={() => handleNavigation(item.value)}
                                className={`sidebar-menu-item ${active ? 'active' : ''}`}
                                aria-current={active ? 'page' : undefined}
                            >

                                <span className="sidebar-menu-content">

                                    <i className={`bi ${item.icon}`}></i>

                                    <span>{item.name}</span>

                                </span>

                                {item.count !== undefined && (
                                    <span className="sidebar-count">
                                        {item.count}
                                    </span>
                                )}

                            </button>
                        );
                    })}

                </nav>

                {/* CREATE BUTTON */}

                <div className="sidebar-footer">

                    <button
                        type="button"
                        onClick={() => handleNavigation('create')}
                        className="sidebar-create-button"
                    >
                        <i className="bi bi-plus-lg"></i>
                        <span>Create New</span>
                    </button>

                </div>

            </aside>
        </>
    );
};

export default Sidebar;