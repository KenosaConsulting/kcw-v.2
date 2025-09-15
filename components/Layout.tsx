import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { MenuIcon, XIcon } from './icons';
import { Button } from './ui/Button';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollProgressIndicator, ScrollToTopButton, PageProgress } from './ui/ScrollIndicators';
import { 
    FloatingGeometry, 
    NeuralNetwork, 
    GradientMesh, 
    MouseTrail, 
    RippleEffect, 
    FloatingOrbs, 
    ParticleField 
} from './backgrounds';
import { BackgroundController } from './backgrounds/BackgroundController';
import { CosmicCursor } from './effects/CosmicCursor';

const ParticleNetwork: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles: Array<{
            x: number;
            y: number;
            vx: number;
            vy: number;
            radius: number;
        }> = [];

        const particleCount = 50;
        const connectionDistance = 150;

        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Update and draw particles
            particles.forEach((particle, i) => {
                particle.x += particle.vx;
                particle.y += particle.vy;

                // Bounce off walls
                if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

                // Draw particle
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(59, 130, 246, 0.5)';
                ctx.fill();

                // Draw connections
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[j].x - particle.x;
                    const dy = particles[j].y - particle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < connectionDistance) {
                        ctx.beginPath();
                        ctx.moveTo(particle.x, particle.y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(59, 130, 246, ${0.15 * (1 - distance / connectionDistance)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            });

            requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0"
            style={{ opacity: 0.3 }}
        />
    );
};

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 z-40 w-full glassmorphic-nav ${scrolled ? 'scrolled' : ''}`}>
            <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
                <Link to="/" className="flex items-center space-x-3 group">
                    {/* Cosmic logo with glow */}
                    <div className="relative">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-aurora-cyan relative z-10 group-hover:animate-stellar-pulse">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5z"/>
                        </svg>
                        <div className="absolute inset-0 blur-xl bg-aurora-cyan/30 group-hover:bg-aurora-cyan/50 transition-all"></div>
                    </div>
                    <span className="text-2xl font-bold cosmic-text tracking-wide">Kenosa</span>
                </Link>

                <nav className="hidden md:flex items-center space-x-8">
                    {NAV_LINKS.map(link => (
                        <NavLink
                            key={link.href}
                            to={link.href}
                            className={({ isActive }) =>
                                `stellar-link text-sm font-medium tracking-wide transition-all ${isActive ? 'text-aurora-cyan stellar-glow' : 'text-chrome-silver hover:text-chrome-white'}`
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="hidden md:block">
                    <Button asChild variant="aurora" glow>
                        <Link to="/contact">Contact Us</Link>
                    </Button>
                </div>

                <button
                    className="md:hidden text-chrome-white hover:text-aurora-cyan transition-colors"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                </button>
            </div>

            {isMenuOpen && (
                <div className="md:hidden animate-slide-in cosmic-glass-dark border-t border-stellar-blue/20">
                    <nav className="flex flex-col space-y-2 px-4 py-4">
                        {NAV_LINKS.map(link => (
                            <NavLink
                                key={link.href}
                                to={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className={({ isActive }) =>
                                    `block rounded-sharp px-4 py-3 text-base font-medium transition-all ${isActive ? 'bg-stellar-blue/20 text-aurora-cyan' : 'text-chrome-silver hover:bg-cosmic-medium/50 hover:text-chrome-white'}`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                         <Button asChild variant="cosmic" className="w-full mt-4" glow>
                            <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact Us</Link>
                        </Button>
                    </nav>
                </div>
            )}
        </header>
    );
};


const Footer: React.FC = () => {
    return (
        <footer className="border-t border-stellar-blue/10 bg-cosmic-void/80 backdrop-blur-lg relative">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aurora-cyan/50 to-transparent"></div>
            <div className="container mx-auto px-4 py-10 md:px-6">
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    <p className="text-sm text-chrome-silver tracking-wide">&copy; {new Date().getFullYear()} Kenosa Consulting. All rights reserved.</p>
                    <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
                        {NAV_LINKS.filter(l => ['/services', '/case-studies', '/contact'].includes(l.href)).map(link => (
                            <Link key={link.href} to={link.href} className="stellar-link text-sm tracking-wide">
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </footer>
    );
};


export const Layout: React.FC = () => {
    useScrollToTop();
    const location = useLocation();
    const [backgroundEffects, setBackgroundEffects] = useState(['gradient', 'orbs']);
    
    // Determine which effects to show based on current route
    const effectsConfig = useMemo(() => {
        const path = location.pathname;
        
        // Case study pages get minimal effects to preserve content
        if (path.includes('/case-studies')) {
            return {
                effects: ['gradient', 'particles'],
                intensity: 0.3,
                showController: false
            };
        }
        
        // Home page gets full effects
        if (path === '/') {
            return {
                effects: ['gradient', 'orbs', 'geometry', 'neural', 'particles'],
                intensity: 0.5,
                showController: true
            };
        }
        
        // Services page
        if (path === '/services') {
            return {
                effects: ['gradient', 'particles', 'mouse'],
                intensity: 0.4,
                showController: true
            };
        }
        
        // About page
        if (path === '/about') {
            return {
                effects: ['gradient', 'orbs', 'ripple', 'particles'],
                intensity: 0.4,
                showController: true
            };
        }
        
        // Analytics dashboard
        if (path === '/analytics') {
            return {
                effects: ['neural', 'particles'],
                intensity: 0.3,
                showController: true
            };
        }
        
        // Default for other pages
        return {
            effects: ['gradient', 'orbs', 'particles'],
            intensity: 0.4,
            showController: true
        };
    }, [location.pathname]);

    useEffect(() => {
        setBackgroundEffects(effectsConfig.effects);
    }, [effectsConfig.effects]);

    return (
        <div className="flex min-h-screen flex-col bg-cosmic-void text-chrome-white relative">
            {/* Cosmic cursor effect */}
            <CosmicCursor />
            
            {/* Layer background effects - z-index fixed to stay behind content */}
            <div className="fixed inset-0 pointer-events-none z-0" style={{ opacity: effectsConfig.intensity }}>
                {backgroundEffects.includes('gradient') && <GradientMesh />}
                {backgroundEffects.includes('orbs') && <FloatingOrbs />}
                {backgroundEffects.includes('geometry') && <FloatingGeometry />}
                {backgroundEffects.includes('neural') && <NeuralNetwork />}
                {backgroundEffects.includes('particles') && <ParticleField />}
            </div>
            
            {/* Interactive effects (with pointer events) */}
            {backgroundEffects.includes('ripple') && <RippleEffect />}
            {backgroundEffects.includes('mouse') && <MouseTrail />}
            
            {/* Original particle network (keeping for consistency) */}
            <ParticleNetwork />
            
            {/* UI Elements */}
            <ScrollProgressIndicator />
            <Header />
            
            <main className="flex-grow container mx-auto px-4 py-12 md:px-6 md:py-20 relative z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                        <Outlet />
                    </motion.div>
                </AnimatePresence>
            </main>
            
            <Footer />
            <ScrollToTopButton />
            <PageProgress />
            
            {/* Background effect controls */}
            {effectsConfig.showController && (
                <BackgroundController 
                    effects={backgroundEffects}
                    intensity={effectsConfig.intensity}
                >
                    {/* Controller UI is self-contained */}
                </BackgroundController>
            )}
        </div>
    );
};