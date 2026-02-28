import React, { useState, useEffect } from 'react';
import './AdminDashboard.css';
import api from '../services/api';

export default function AdminDashboard({ user, setUser, setCurrentPage }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [currentView, setCurrentView] = useState('none'); // Start with no view selected
    const [usersList, setUsersList] = useState([]);
    const [loadingUsers, setLoadingUsers] = useState(false);
    const [uploading, setUploading] = useState(false);

    const handleLogout = () => {
        api.logout();
        setCurrentPage('home');
    };

    const handleProfilePictureChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('profile_picture', file);

        setUploading(true);
        try {
            const updatedUser = await api.updateProfile(formData);
            setUser(updatedUser); // Update global user state
        } catch (error) {
            console.error('Error uploading profile picture:', error);
            alert('Failed to upload profile picture');
        } finally {
            setUploading(false);
        }
    };

    const fetchUsers = async () => {
        setLoadingUsers(true);
        try {
            const data = await api.getUsers();
            setUsersList(data);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoadingUsers(false);
        }
    };

    const handleToggleStaff = async (userId, username) => {
        if (!window.confirm(`Are you sure you want to toggle staff status for ${username}?`)) return;
        try {
            await api.toggleStaff(userId);
            fetchUsers(); // Refresh list
        } catch (error) {
            alert(error.message);
        }
    };

    const handleDeleteUser = async (userId, username) => {
        if (!window.confirm(`CRITICAL: Are you sure you want to PERMANENTLY DELETE user ${username}?`)) return;
        try {
            await api.deleteUser(userId);
            fetchUsers(); // Refresh list
        } catch (error) {
            alert(error.message);
        }
    };

    useEffect(() => {
        if (currentView === 'users') {
            fetchUsers();
        }
    }, [currentView]);

    const isPrincipalAdmin = user?.username === 'aridjbouzidi789';

    // Relaxed Access Guard: Allow ANY staff member
    useEffect(() => {
        if (user && !user.is_staff) {
            alert('Access Denied: You do not have Administrative privileges.');
            setCurrentPage('home');
        }
    }, [user, setCurrentPage]);

    if (!user || !user.is_staff) return null;

    // Helper for profile picture URL
    const getProfilePicUrl = (path) => {
        if (!path) return null;
        if (path.startsWith('http')) return path;
        return `http://127.0.0.1:8000${path}`;
    };

    return (
        <div className={`admin-container ${!isSidebarOpen ? 'sidebar-collapsed' : ''}`}>
            {/* Sidebar */}
            <aside className={`admin-sidebar ${!isSidebarOpen ? 'collapsed' : ''}`}>
                {isSidebarOpen && (
                    <div className="admin-sidebar-header fade-in">
                        <div className="admin-brand">
                            <img src="/logo.png" alt="Logo" className="admin-logo" />
                            <span>Admin Panel</span>
                        </div>
                        <button
                            className="sidebar-toggle-btn in-sidebar"
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            ✕
                        </button>
                    </div>
                )}
                <nav className="admin-nav">
                    <a
                        href="#"
                        className={`admin-nav-link ${currentView === 'none' ? 'active' : ''}`}
                        onClick={(e) => { e.preventDefault(); setCurrentView('none'); }}
                    >
                        👤 Profile
                    </a>
                    <a
                        href="#"
                        className={`admin-nav-link ${currentView === 'users' ? 'active' : ''}`}
                        onClick={(e) => { e.preventDefault(); setCurrentView('users'); }}
                    >
                        👥 Users
                    </a>
                    <a href="#" className="admin-nav-link">🗂 Portfolio</a>
                    <a href="#" className="admin-nav-link">📦 Services</a>
                    <a href="#" className="admin-nav-link">⚙️ Settings</a>
                </nav>

                <div className="admin-sidebar-footer">
                    <button className="admin-logout-btn" onClick={handleLogout}>
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="admin-main">
                {/* Top bar */}
                <div className="admin-topbar">
                    <div className="admin-topbar-left">
                        {!isSidebarOpen && (
                            <>
                                <div className="admin-brand-static fade-in">
                                    <img src="/logo.png" alt="Logo" className="admin-logo-small" />
                                    <span>Admin Panel</span>
                                </div>
                                <button
                                    className="sidebar-toggle-btn"
                                    onClick={() => setIsSidebarOpen(true)}
                                >
                                    ☰
                                </button>
                            </>
                        )}
                    </div>
                    <div className="admin-topbar-right">
                        <div className="admin-user-badge">
                            <div className="admin-avatar">
                                {user?.profile_picture ? (
                                    <img src={getProfilePicUrl(user.profile_picture)} alt="Profile" />
                                ) : (
                                    user?.username?.[0]?.toUpperCase() || 'A'
                                )}
                            </div>
                            <div>
                                <p className="admin-user-name">{user?.username}</p>
                                <p className="admin-user-role">
                                    {isPrincipalAdmin ? 'Principal Admin' : 'Staff Admin'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Conditional Rendering based on currentView */}
                {currentView === 'none' ? (
                    <div className="admin-section fade-in">
                        <div className="admin-profile-hero">
                            <div className="profile-hero-content">
                                <div className="profile-avatar-large editable" onClick={() => document.getElementById('profile-pic-input').click()}>
                                    {user?.profile_picture ? (
                                        <img src={getProfilePicUrl(user.profile_picture)} alt="Profile" />
                                    ) : (
                                        user?.username?.[0]?.toUpperCase()
                                    )}
                                    <div className="avatar-overlay">
                                        <span>{uploading ? '...' : '📷'}</span>
                                    </div>
                                    <input
                                        type="file"
                                        id="profile-pic-input"
                                        style={{ display: 'none' }}
                                        accept="image/*"
                                        onChange={handleProfilePictureChange}
                                        disabled={uploading}
                                    />
                                </div>
                                <h1>Welcome, {user?.username}</h1>
                                <p className="profile-status-badge">
                                    {isPrincipalAdmin ? 'Principal Admin' : 'Staff Admin'}
                                </p>
                            </div>
                        </div>

                        <div className="admin-section">
                            <h2 className="admin-section-title">Admin Information</h2>
                            <div className="admin-info-table">
                                <div className="admin-info-row">
                                    <span>Account Type</span><span>{isPrincipalAdmin ? 'Principal Admin' : 'Staff Admin'}</span>
                                </div>
                                <div className="admin-info-row">
                                    <span>Email Address</span><span>{user?.email}</span>
                                </div>
                                <div className="admin-info-row">
                                    <span>Account Status</span><span style={{ color: '#4ade80' }}>Verified Superuser</span>
                                </div>
                                <div className="admin-info-row">
                                    <span>Security Level</span>
                                    <span style={{ color: '#4ade80' }}>
                                        {isPrincipalAdmin ? 'Principal (Full Access)' : 'Staff (Limited Access)'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="admin-section fade-in">
                        <div className="admin-section-header">
                            <h2 className="admin-section-title">User Management</h2>
                            <button className="refresh-btn" onClick={fetchUsers} disabled={loadingUsers}>
                                {loadingUsers ? 'Refreshing...' : '🔄 Refresh'}
                            </button>
                        </div>
                        <div className="admin-table-container">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Username</th>
                                        <th>Email</th>
                                        <th>First Name</th>
                                        <th>Last Name</th>
                                        <th>Staff Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {usersList.length > 0 ? (
                                        usersList.map((u) => (
                                            <tr key={u.id}>
                                                <td>{u.id}</td>
                                                <td className="user-cell">
                                                    <span className="user-avatar-small">
                                                        {u.username[0].toUpperCase()}
                                                    </span>
                                                    {u.username}
                                                </td>
                                                <td>{u.email}</td>
                                                <td>{u.first_name || '-'}</td>
                                                <td>{u.last_name || '-'}</td>
                                                <td>
                                                    <span className={`status-pill ${u.is_staff ? 'staff' : 'customer'}`}>
                                                        {u.is_staff ? 'Staff' : 'Customer'}
                                                    </span>
                                                </td>
                                                <td>
                                                    {isPrincipalAdmin && u.username !== user?.username ? (
                                                        <>
                                                            <button
                                                                className="table-action-btn edit"
                                                                onClick={() => handleToggleStaff(u.id, u.username)}
                                                            >
                                                                {u.is_staff ? 'Demote' : 'Promote'}
                                                            </button>
                                                            <button
                                                                className="table-action-btn delete"
                                                                onClick={() => handleDeleteUser(u.id, u.username)}
                                                            >
                                                                Delete
                                                            </button>
                                                        </>
                                                    ) : u.username === user?.username ? (
                                                        <small style={{ opacity: 0.4 }}>Personal Account</small>
                                                    ) : (
                                                        <small style={{ opacity: 0.4 }}>No Actions</small>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" style={{ textAlign: 'center', padding: '3rem' }}>
                                                {loadingUsers ? 'Loading users...' : 'No users found.'}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
