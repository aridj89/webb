import React, { useState, useEffect, useRef } from 'react';
import './backround.css';

function Starfield() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let animationId;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        // Regular stars
        const stars = Array.from({ length: 200 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.4 + 0.2,
            speed: Math.random() * 0.003 + 0.001,
            twinkleOffset: Math.random() * Math.PI * 2,
            driftX: (Math.random() - 0.5) * 0.08,
            driftY: (Math.random() - 0.5) * 0.08,
        }));

        // Shooting stars
        const shootingStars = [];
        const createShootingStar = () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height * 0.5,
            len: Math.random() * 120 + 60,
            speed: Math.random() * 10 + 8,
            alpha: 1,
            angle: Math.PI / 5,
            active: true,
        });

        let t = 0;
        let shootingTimer = 0;

        // Nebula blobs
        const nebulas = Array.from({ length: 3 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 200 + 150,
            hue: 0, // 0 for gray when saturation is 0
            phase: Math.random() * Math.PI * 2,
        }));

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            t += 0.012;
            shootingTimer++;

            // Draw nebulas (soft glowing blobs)
            nebulas.forEach((n) => {
                const pulse = 0.85 + 0.15 * Math.sin(t * 0.4 + n.phase);
                const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * pulse);
                grad.addColorStop(0, `hsla(${n.hue}, 0%, 50%, 0.07)`); // 0% saturation for gray
                grad.addColorStop(0.5, `hsla(${n.hue}, 0%, 40%, 0.04)`);
                grad.addColorStop(1, `hsla(${n.hue}, 0%, 30%, 0)`);
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
                ctx.fillStyle = grad;
                ctx.fill();
            });

            // Draw twinkling + drifting stars
            stars.forEach((s) => {
                s.x += s.driftX;
                s.y += s.driftY;

                // Wrap around edges
                if (s.x < 0) s.x = canvas.width;
                if (s.x > canvas.width) s.x = 0;
                if (s.y < 0) s.y = canvas.height;
                if (s.y > canvas.height) s.y = 0;

                const alpha = 0.25 + 0.75 * Math.abs(Math.sin(t * s.speed * 60 + s.twinkleOffset));

                // Glow for bigger stars
                if (s.r > 1) {
                    const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
                    glow.addColorStop(0, `rgba(200,200,200,${alpha * 0.4})`); // Gray glow
                    glow.addColorStop(1, "rgba(0,0,0,0)");
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
                    ctx.fillStyle = glow;
                    ctx.fill();
                }

                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${alpha})`;
                ctx.fill();
            });

            // Spawn shooting star randomly
            if (shootingTimer > 90 && Math.random() < 0.03) {
                shootingStars.push(createShootingStar());
                shootingTimer = 0;
            }

            // Draw & update shooting stars
            for (let i = shootingStars.length - 1; i >= 0; i--) {
                const ss = shootingStars[i];
                ss.x += Math.cos(ss.angle) * ss.speed;
                ss.y += Math.sin(ss.angle) * ss.speed;
                ss.alpha -= 0.018;

                if (ss.alpha <= 0) {
                    shootingStars.splice(i, 1);
                    continue;
                }

                const tailX = ss.x - Math.cos(ss.angle) * ss.len;
                const tailY = ss.y - Math.sin(ss.angle) * ss.len;

                const grad = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
                grad.addColorStop(0, `rgba(255,255,255,0)`);
                grad.addColorStop(0.7, `rgba(200,200,200,${ss.alpha * 0.5})`); // Gray tail
                grad.addColorStop(1, `rgba(255,255,255,${ss.alpha})`);

                ctx.beginPath();
                ctx.moveTo(tailX, tailY);
                ctx.lineTo(ss.x, ss.y);
                ctx.strokeStyle = grad;
                ctx.lineWidth = 1.5;
                ctx.stroke();

                // Tip glow
                ctx.beginPath();
                ctx.arc(ss.x, ss.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${ss.alpha})`;
                ctx.fill();
            }

            animationId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 0,
                pointerEvents: "none",
            }}
        />
    );
}

// Animated floating orbs
function Orbs() {
    return (
        <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
            <style>{`
        @keyframes floatOrb1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(40px, -60px) scale(1.1); }
          66% { transform: translate(-30px, 30px) scale(0.95); }
        }
        @keyframes floatOrb2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          40% { transform: translate(-50px, 40px) scale(1.08); }
          70% { transform: translate(30px, -30px) scale(0.92); }
        }
        @keyframes floatOrb3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, 50px) scale(1.05); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>

            {/* Center gray glow */}
            <div style={{
                position: "absolute",
                top: "35%", left: "50%",
                transform: "translate(-50%, -50%)",
                width: 700, height: 500,
                background: "radial-gradient(ellipse, rgba(150,150,150,0.15) 0%, transparent 70%)",
                animation: "floatOrb1 12s ease-in-out infinite, pulseGlow 6s ease-in-out infinite",
            }} />

            {/* Left gray orb */}
            <div style={{
                position: "absolute",
                top: "20%", left: "5%",
                width: 350, height: 350,
                background: "radial-gradient(ellipse, rgba(120,120,120,0.1) 0%, transparent 70%)",
                animation: "floatOrb2 15s ease-in-out infinite",
            }} />

            {/* Right gray orb */}
            <div style={{
                position: "absolute",
                top: "55%", right: "5%",
                width: 300, height: 300,
                background: "radial-gradient(ellipse, rgba(100,100,100,0.08) 0%, transparent 70%)",
                animation: "floatOrb3 18s ease-in-out infinite",
            }} />

            {/* Bottom gray glow */}
            <div style={{
                position: "absolute",
                bottom: "-100px", left: "30%",
                width: 500, height: 300,
                background: "radial-gradient(ellipse, rgba(80,80,80,0.08) 0%, transparent 70%)",
                animation: "floatOrb2 20s ease-in-out infinite reverse",
            }} />
        </div>
    );
}

export default function Background({ children }) {
    return (
        <div className="custom-background theme-dark">
            <Starfield />
            <Orbs />

            {/* This div ensures the children appear on top of the background animations */}
            <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
                {children}
            </div>
        </div>
    );
}
