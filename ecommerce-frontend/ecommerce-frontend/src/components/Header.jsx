import React from 'react';
import './Header.css';

export default function Header({ setCurrentPage, currentPage }) {
    return (
        <header className="liquid-header">
            <div className="header-logo-left">
                <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}>
                    <img src="/logo.png" alt="Logo" className="logo-img" />
                </a>
            </div>

            <nav className="header-nav-center">
                {currentPage === 'dashboard' ? (
                    <>
                        <a
                            href="#"
                            className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
                            onClick={(e) => { e.preventDefault(); setCurrentPage('dashboard'); }}
                        >
                            Services
                        </a>
                        <a href="#" className="nav-link">Websites</a>
                        <a href="#" className="nav-link">Media</a>
                        <a href="#" className="nav-link">Contact</a>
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
                {currentPage === 'dashboard' ? (
                    <a
                        href="#"
                        className="nav-link auth-link logout-btn"
                        onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}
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
}
