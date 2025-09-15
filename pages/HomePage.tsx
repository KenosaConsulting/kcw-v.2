import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { SERVICES } from '../constants';
import { TrustBadges } from '../components/TrustBadges';
import { ScrollDrivenDashboard } from '../components/experiences/ScrollDrivenDashboard';
import { Service3DShowcase } from '../components/showcase/Service3DShowcase';

const useIntersectionObserver = (options: IntersectionObserverInit) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            entry.target.classList.remove('opacity-0');
            observer.unobserve(entry.target);
          }
        });
      },
      options
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => observer.disconnect();
  }, [options]);
  return ref;
};

const AnimatedHeroText: React.FC = () => {
  const words = ["Clarity", "Intelligence", "Strategy", "Insight"];
  const [currentWord, setCurrentWord] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentWord((prev) => (prev + 1) % words.length);
        setIsAnimating(false);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <div className="relative h-20 flex items-center justify-center mb-2">
      <style jsx>{`
        @keyframes word-enter {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.9);
            filter: blur(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
        
        @keyframes word-exit {
          from {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
          to {
            opacity: 0;
            transform: translateY(-20px) scale(0.9);
            filter: blur(10px);
          }
        }
        
        .word-animate {
          animation: word-enter 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        
        .word-exit {
          animation: word-exit 0.4s ease-in-out;
        }
      `}</style>
      <span 
        className={`absolute text-5xl md:text-7xl font-bold tracking-stellar cosmic-text stellar-glow transition-all duration-800 ${
          isAnimating ? 'word-exit' : 'word-animate'
        }`}
      >
        {words[currentWord]}
      </span>
      <span className="text-5xl md:text-7xl font-bold text-transparent">
        {words[0]}
      </span>
    </div>
  );
};

const AnimatedKPICard: React.FC<{
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: number;
}> = ({ value, prefix = '', suffix = '', label, decimals = 0 }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            
            const duration = 2000;
            const steps = 60;
            const increment = value / steps;
            let currentStep = 0;
            
            const timer = setInterval(() => {
              currentStep++;
              if (currentStep === steps) {
                setCount(value);
                clearInterval(timer);
              } else {
                setCount(currentStep * increment);
              }
            }, duration / steps);
            
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className="cosmic-glass p-8 rounded-medium text-center transform transition-all duration-500 hover:scale-105 hover:shadow-glow-md group">
      <div className="text-4xl md:text-5xl font-bold cosmic-text mb-3 group-hover:stellar-glow transition-all">
        {prefix}{count.toFixed(decimals)}{suffix}
      </div>
      <div className="text-sm text-chrome-silver uppercase tracking-stellar">
        {label}
      </div>
    </div>
  );
};

const ServiceCard: React.FC<{service: typeof SERVICES[0]}> = ({ service }) => {
    const ref = useIntersectionObserver({ threshold: 0.1 });
    return (
        <div ref={ref} className="opacity-0 group">
            <Card className="h-full cosmic-card hover:shadow-aurora transition-all duration-500">
                <CardHeader>
                    <div className="mx-auto bg-gradient-to-br from-stellar-blue/20 to-nebula-violet/20 backdrop-blur-sm rounded-medium p-4 w-fit mb-4 group-hover:scale-110 group-hover:shadow-glow-sm transition-all duration-300 border border-stellar-blue/20">
                        <service.icon className="h-8 w-8 text-aurora-cyan"/>
                    </div>
                    <CardTitle className="text-center">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-chrome-silver/90 leading-relaxed text-center">{service.description}</p>
                </CardContent>
            </Card>
        </div>
    );
};

const HomePage: React.FC = () => {
  const heroRef = useIntersectionObserver({ threshold: 0.1 });
  const ctaRef = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div className="space-y-galactic">
      {/* Hero Section with Cosmic Enhancement */}
      <section ref={heroRef} className="text-center pt-20 pb-24 opacity-0 relative">
        <AnimatedHeroText />
        <h2 className="text-4xl md:text-6xl font-bold tracking-stellar mb-8 text-chrome-white">
          in Complexity
        </h2>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-chrome-silver/90 mb-12 leading-relaxed tracking-wide">
          Kenosa delivers strategic intelligence to help you navigate uncertainty and seize opportunity. We turn data into decisive action.
        </p>
        <div className="flex justify-center gap-6">
          <Button asChild size="lg" variant="cosmic" glow className="group">
            <Link to="/services">
              <span className="relative z-10">Explore Our Services</span>
            </Link>
          </Button>
          <Button asChild variant="aurora" size="lg" className="group">
            <Link to="/contact">
              <span className="relative z-10">Request a Consultation</span>
            </Link>
          </Button>
        </div>
        
        {/* Constellation connector lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="constellation-line w-64 top-20 left-10 rotate-12"></div>
          <div className="constellation-line w-48 bottom-20 right-20 -rotate-45"></div>
        </div>
      </section>

      {/* Trust Badges Section with Cosmic Glass */}
      <section className="cosmic-glass rounded-medium p-8 backdrop-blur-xl">
        <TrustBadges />
      </section>

      {/* Enhanced Data Dashboard Section */}
      <section className="py-16 relative">
        <div className="absolute inset-0 aurora-gradient opacity-30 pointer-events-none"></div>
        <ScrollDrivenDashboard />
      </section>

      {/* Interactive 3D Services Showcase */}
      <section className="relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 cosmic-text stellar-glow">
            Our Services
          </h2>
          <p className="text-chrome-silver/90 max-w-2xl mx-auto">
            Navigate the cosmos of business intelligence with our specialized services
          </p>
        </div>
        <Service3DShowcase />
      </section>

      {/* CTA Section with Cosmic Enhancement */}
      <section ref={ctaRef} className="cosmic-glass-dark rounded-medium p-16 text-center opacity-0 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-nebula-violet/10 via-transparent to-transparent animate-nebula-swirl pointer-events-none"></div>
        <h2 className="text-3xl md:text-4xl font-bold mb-6 cosmic-text relative z-10">
          Ready to Unlock Your Potential?
        </h2>
        <p className="text-chrome-silver/90 mb-10 max-w-xl mx-auto relative z-10">
          Let's discuss how our intelligence solutions can drive your business forward.
        </p>
        <Button asChild size="lg" variant="cosmic" glow className="relative z-10">
          <Link to="/contact">Get in Touch</Link>
        </Button>
      </section>
    </div>
  );
};

export default HomePage;