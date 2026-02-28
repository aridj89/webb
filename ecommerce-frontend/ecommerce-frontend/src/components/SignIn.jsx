import React, { useState } from 'react';
import './SignIn.css';
import api from '../services/api';

export default function SignIn({ setCurrentPage, setUser }) {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.login({
                username: formData.email,
                password: formData.password
            });

            // Fetch user info to determine role
            const me = await api.getMe();
            setUser(me);

            // Route based on role
            if (me.is_staff || me.is_superuser) {
                setCurrentPage('adminDashboard');
            } else {
                setCurrentPage('dashboard');
            }
        } catch (err) {
            console.error('Login error:', err);
            setError('Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signin-container">
            <div className="signin-frame">
                <div className="signin-header">
                    <h2 className="signin-title">Login</h2>
                    <p className="signin-subtitle">Enter your credentials</p>
                </div>

                <form className="signin-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Email or Username</label>
                        <input
                            type="text"
                            name="email"
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            autoComplete="off"
                        />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            autoComplete="off"
                        />
                    </div>

                    {error && <p style={{ color: '#ff4747', fontSize: '0.85rem', marginTop: '-0.5rem' }}>{error}</p>}

                    <button type="submit" className="signin-submit-btn" disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <div className="signin-footer">
                    <p>Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('signup'); }}>Sign Up</a></p>
                    <button onClick={() => setCurrentPage('home')} className="back-home-btn">Back to Home</button>
                    <button onClick={() => setCurrentPage('home')} className="close-signin">✕</button>
                </div>
            </div>
        </div>
    );
}
