import React, { useState } from 'react';
import './SignUp.css';
import api from '../services/api';

export default function SignUp({ setCurrentPage }) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNext = (e) => {
        e.preventDefault();
        setStep(2);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Prepare data for Django RegisterSerializer
            const payload = {
                username: formData.email, // Using email as username
                email: formData.email,
                first_name: formData.firstName,
                last_name: formData.lastName,
                phone_number: formData.phone,
                password: formData.password,
                password_confirm: formData.password // Confirm password matches for simplicity in this flow
            };

            await api.register(payload);
            alert('Registration successful! Welcome to your dashboard.');
            setCurrentPage('dashboard');
        } catch (error) {
            console.error('Registration error:', error);
            alert('Error: ' + error.message);
        }
    };

    return (
        <div className="signup-container">
            <div className="signup-frame">
                <div className="signup-header">
                    <h2 className="signup-title">{step === 1 ? 'Personal Details' : 'Account Security'}</h2>
                    <p className="signup-subtitle">Step {step} of 2</p>
                </div>

                <form className="signup-form" onSubmit={step === 1 ? handleNext : handleSubmit}>
                    {step === 1 ? (
                        <div className="form-step fade-in" key="step1">
                            <div className="input-group">
                                <label>First Name</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    placeholder="Enter your first name"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    required
                                    autoComplete="off"
                                />
                            </div>
                            <div className="input-group">
                                <label>Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    placeholder="Enter your last name"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    required
                                    autoComplete="off"
                                />
                            </div>
                            <div className="input-group">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="+1 (555) 000-0000"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    autoComplete="off"
                                />
                            </div>
                            <button type="submit" className="signup-next-btn">Next Step</button>
                        </div>
                    ) : (
                        <div className="form-step fade-in" key="step2">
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
                                    minLength="8"
                                    autoComplete="off"
                                />
                            </div>
                            <div className="signup-button-row">
                                <button type="button" onClick={() => setStep(1)} className="signup-back-btn">Back</button>
                                <button type="submit" className="signup-submit-btn">Create Account</button>
                            </div>
                        </div>
                    )}
                </form>

                <div className="signup-footer">
                    <p>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('signin'); }}>Sign In</a></p>
                    <button onClick={() => setCurrentPage('home')} className="back-home-btn">Back to Home</button>
                    <button onClick={() => setCurrentPage('home')} className="close-signup">✕</button>
                </div>
            </div>
        </div>
    );
}
