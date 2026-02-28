import React, { useState } from 'react';
import './SignIn.css';
import api from '../services/api';

export default function SignIn({ setCurrentPage }) {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.login({
                username: formData.email, // Django login expects 'username' (which we set to email)
                password: formData.password
            });
            alert('Login successful!');
            setCurrentPage('dashboard');
        } catch (error) {
            console.error('Login error:', error);
            alert('Error: ' + error.message);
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
                        <label>Email Address</label>
                        <input
                            type="email"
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
                    <button type="submit" className="signin-submit-btn">Connection</button>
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
