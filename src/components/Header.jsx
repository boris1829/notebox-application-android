import React from 'react';

const Header = ({
    page,
    setPage,
    setEditingNote,
    setSelectedNote,
    setShowSidebar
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
        { name: 'Favorites', icon: 'bi-heart-fill', value: 'pinned' },
        { name: 'Search', icon: 'bi-search', value: 'search' }
    ];

    return (
        <>
            {/* TOP HEADER */}

            <nav className="notebox-header">

                <div className="header-inner">

                    <button
                        type="button"
                        className="menu-toggle"
                        onClick={() => setShowSidebar(true)}
                        aria-label="Open Sidebar"
                        title="Open Sidebar"
                    >
                        <i className="bi bi-list"></i>
                    </button>

                    <button
                        type="button"
                        className="header-logo"
                        onClick={() => handleNavigation('home')}
                        aria-label="NoteBox Home"
                        title="NoteBox Home"
                    >
                        <span className="logo-icon">
                            <i className="bi bi-journal-richtext"></i>
                        </span>

                        <span className="logo-text">NoteBox</span>
                    </button>

                </div>

            </nav>

            {/* BOTTOM NAVIGATION */}

            <nav
                className="bottom-navigation"
                aria-label="Main Navigation"
            >

                <div className="bottom-navigation-inner">

                    {menuItems.map((item) => {

                        const isActive =
                            page === item.value ||
                            (item.value === 'create' && page === 'edit');

                        return (
                            <button
                                key={item.value}
                                type="button"
                                className={`bottom-nav-item ${isActive ? 'active' : ''}`}
                                data-label={item.name}
                                title={item.name}
                                aria-label={item.name}
                                aria-current={isActive ? 'page' : undefined}
                                onClick={() => handleNavigation(item.value)}
                            >
                                <i className={`bi ${item.icon}`}></i>
                            </button>
                        );
                    })}

                </div>

            </nav>
        </>
    );
};

export default Header;