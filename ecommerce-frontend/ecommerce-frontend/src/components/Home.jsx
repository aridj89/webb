import React from 'react';
import './Home.css';

export default function Home() {
    return (
        <div className="home-container">
            <section className="hero-section">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1 className="hero-logo-large">Mession verse</h1>
                        <p className="mission-statement">
                            Innovating the future of design through elegant technology and sustainable craftsmanship.
                        </p>
                        <button className="explore-btn">Explore Collection</button>
                    </div>
                    <div className="hero-visual">
                        <img src="/logo02.png" alt="Futuristic Visual" className="hero-img-main" />
                    </div>
                </div>
            </section>

            <section className="features-grid">
                <div className="feature-card">
                    <h3>website development</h3>
                    <p>     </p>
                </div>
                <div className="feature-card">
                    <h3>media production</h3>
                    <p>    </p>
                </div>
                <div className="feature-card">
                    <h3>studio  </h3>
                    <p>    </p>
                </div>
            </section>
        </div>
    );
}
