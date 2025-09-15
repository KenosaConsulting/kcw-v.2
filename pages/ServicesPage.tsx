import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { SERVICES } from '../constants';
import { ArrowRightIcon } from '../components/icons';
import { ServiceComparisonMatrix } from '../components/ServiceComparisonMatrix';

const useStaggerReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const children = entry.target.children;
            Array.from(children).forEach((child, index) => {
              setTimeout(() => {
                child.classList.add('animate-fade-in-up');
                child.classList.remove('opacity-0');
              }, index * 100); // Stagger by 100ms
            });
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
  }, []);
  
  return ref;
};

const ServicesPage: React.FC = () => {
  const servicesGridRef = useStaggerReveal();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Animate header on mount
    if (headerRef.current) {
      headerRef.current.classList.add('animate-fade-in-up');
    }
  }, []);

  return (
    <div className="space-y-stellar">
      <style jsx>{`
        .service-card-hover {
          transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        
        .service-card-hover:hover {
          transform: translateZ(0) scale(1.02) translateY(-4px);
        }
        
        @keyframes cosmic-float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg);
            filter: brightness(1);
          }
          50% { 
            transform: translateY(-10px) rotate(2deg);
            filter: brightness(1.2);
          }
        }
        
        .float-on-hover:hover .icon-container {
          animation: cosmic-float 3s ease-in-out infinite;
        }
        
        .constellation-grid {
          position: relative;
        }
        
        .constellation-grid::before {
          content: '';
          position: absolute;
          inset: -50px;
          background-image: radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                            radial-gradient(circle at 80% 80%, rgba(147, 51, 234, 0.1) 0%, transparent 50%);
          pointer-events: none;
          z-index: -1;
        }
      `}</style>
      
      <section ref={headerRef} className="text-center opacity-0 relative">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 cosmic-text stellar-glow tracking-stellar">
          Our Services
        </h1>
        <p className="text-lg text-chrome-silver max-w-3xl mx-auto leading-relaxed">
          We provide a suite of strategic intelligence services to help you make informed decisions, mitigate risk, and achieve sustainable growth.
        </p>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-32 h-32 bg-stellar-blue/10 rounded-full blur-3xl animate-cosmic-drift"></div>
          <div className="absolute bottom-0 right-1/3 w-48 h-48 bg-nebula-violet/10 rounded-full blur-3xl animate-nebula-swirl"></div>
        </div>
      </section>

      <section className="constellation-grid">
        <div ref={servicesGridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((service) => (
            <div key={service.id} className="opacity-0 service-card-hover">
              <Link to={`/services/${service.id}`} className="group block h-full float-on-hover">
                <Card className="h-full cosmic-card hover:shadow-aurora transition-all duration-500 relative overflow-hidden">
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-radial from-stellar-blue/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                  
                  <CardHeader className="relative z-10">
                    <div className="icon-container mx-auto bg-gradient-to-br from-stellar-blue/10 to-nebula-violet/10 backdrop-blur-sm rounded-medium p-5 w-fit mb-6 group-hover:shadow-glow-md transition-all duration-500 border border-stellar-blue/10 group-hover:border-aurora-cyan/30">
                      <service.icon className="h-10 w-10 text-aurora-cyan transition-all group-hover:scale-110 group-hover:text-stellar-light"/>
                    </div>
                    <CardTitle className="text-center text-xl group-hover:cosmic-text transition-all duration-300">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <p className="text-chrome-silver/80 mb-6 text-center leading-relaxed">{service.description}</p>
                    <div className="flex items-center justify-center text-aurora-cyan text-sm font-medium tracking-wide opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <span className="stellar-link">Learn More</span>
                      <ArrowRightIcon className="ml-2 h-4 w-4 transition-transform duration-500 group-hover:translate-x-3"/>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          ))}
        </div>
        
        {/* Constellation connectors between cards */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10" style={{ zIndex: 0 }}>
          <defs>
            <linearGradient id="service-connector" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="rgb(59, 130, 246)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
      </section>

      <section className="cosmic-glass rounded-medium p-12 backdrop-blur-xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center cosmic-text tracking-stellar">
          Feature Comparison
        </h2>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-radial from-stellar-blue/5 to-transparent pointer-events-none"></div>
          <ServiceComparisonMatrix />
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;