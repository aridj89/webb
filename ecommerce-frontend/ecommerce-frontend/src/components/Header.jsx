import React from 'react';
import './Header.css';

export default function Header({ setCurrentPage, currentPage, user, onLogout }) {
    const isAutoHidePage = currentPage === 'adminDashboard';
    const isLoggedIn = currentPage === 'dashboard' || currentPage === 'adminDashboard';

    const headerContent = (
        <header className={`liquid-header ${isAutoHidePage ? 'auto-hide' : ''}`}>
            <div className="header-logo-left">
                <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}>
                    <img src="/logo.png" alt="Logo" className="logo-img" />
                </a>
            </div>

            <nav className="header-nav-center">
                {isLoggedIn ? (
                    <>
                        <a
                            href="#"
                            className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
                            onClick={(e) => { e.preventDefault(); setCurrentPage(user?.is_staff ? 'adminDashboard' : 'dashboard'); }}
                        >
                            {user?.is_staff ? 'Admin Panel' : 'Dashboard'}
                        </a>
                        <a href="#" className="nav-link">Services</a>
                        <a href="#" className="nav-link">Portfolio</a>
                    </>
                ) : (
                    <>
                        <a
                            href="#"
                            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                            onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}
                        >
                            Home
                        </a>
                        <a
                            href="#"
                            className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
                            onClick={(e) => { e.preventDefault(); setCurrentPage('about'); }}
                        >
                            About
                        </a>
                        <a href="#contact" className="nav-link">Contact</a>
                        <a href="#location" className="nav-link">Location</a>
                    </>
                )}
            </nav>

            <div className="header-actions-right">
                {isLoggedIn ? (
                    <a
                        href="#"
                        className="nav-link auth-link logout-btn"
                        onClick={(e) => { e.preventDefault(); onLogout ? onLogout() : setCurrentPage('home'); }}
                    >
                        Sign Out
                    </a>
                ) : (
                    <>
                        <a
                            href="#"
                            className="nav-link auth-link"
                            onClick={(e) => { e.preventDefault(); setCurrentPage('signin'); }}
                        >
                            Sign In
                        </a>
                        <a
                            href="#"
                            className="nav-link auth-link signup-btn"
                            onClick={(e) => { e.preventDefault(); setCurrentPage('signup'); }}
                        >
                            Sign Up
                        </a>
                    </>
                )}
            </div>
        </header>
    );

    return isAutoHidePage ? (
        <div className="header-trigger-zone admin-trigger-zone">
            {headerContent}
        </div>
    ) : headerContent;
}
