import React from 'react';
import './Dashboard.css';

const services = [
    {
        title: "Web Development",
        description: "Creation of professional, responsive, and innovative websites tailored to your needs.",
        icon: "🌐"
    },
    {
        title: "Digital Media",
        description: "Creative content production, video editing, and social media management.",
        icon: "🎬"
    },
    {
        title: "Branding & Identity",
        description: "Crafting unique brand stories and visual identities that resonate with your audience.",
        icon: "🎨"
    },
    {
        title: "Consulting",
        description: "Strategic advice to grow your digital presence and optimize your workflows.",
        icon: "💡"
    }
];

export default function Dashboard() {
    return (
        <div className="dashboard-container">
            <div className="dashboard-frame fade-in">
                <div className="dashboard-header">
                    <h1 className="dashboard-title">Our Solutions</h1>
                    <p className="dashboard-subtitle">Premium Digital Services for Your Business</p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-item">
                            <span className="service-icon">{service.icon}</span>
                            <div className="service-info">
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="dashboard-footer">
                    <button className="cta-btn">Start a Project</button>
                    <button className="cta-secondary">View Portfolio</button>
                </div>
            </div>
        </div>
    );
}
