import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnimations } from '../hooks/useAnimations';
import { useScrollAnimations } from '../hooks/useScrollAnimations';
import { GlassCard, AnimatedButton, FloatingPanel, ProgressBar } from '../components/ui/GlassComponents';
import { LoadingAnimation } from '../components/animations/LottiePlayer';
import { MetricChart } from '../components/charts/MetricChart';
import { FadeIn, SlideIn, ScaleIn } from '../components/animations/FramerAnimations';
import { InteractiveTeamGrid } from '../components/team/InteractiveTeamGrid';

const AboutPage: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const { fadeInUp, parallaxScroll } = useAnimations();
  const scrollAnimations = useScrollAnimations();

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Example data for charts
  const consultingMetrics = {
    labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
    datasets: [{
      label: 'Federal Contracts Secured (in millions)',
      data: [2.5, 4.8, 7.2, 12.5, 18.3, 24.7],
      borderColor: 'rgba(59, 130, 246, 1)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      fill: true,
    }]
  };

  const serviceDistribution = {
    labels: ['Federal Contracting', 'Digital Strategy', 'IT Solutions', 'Business Development'],
    datasets: [{
      label: 'Service Areas',
      data: [35, 25, 25, 15],
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(34, 197, 94, 0.8)',
        'rgba(249, 115, 22, 0.8)',
        'rgba(168, 85, 247, 0.8)',
      ],
    }]
  };

  const slides = [
    {
      title: "Philosophy",
      content: "At Kenosa Consulting, we believe in the power of strategic thinking combined with tactical excellence. Our approach transforms government contracting from a complex maze into a clear path to success.",
      icon: "💡"
    },
    {
      title: "Approach",
      content: "We leverage data-driven insights and deep federal expertise to help businesses navigate the complexities of government contracting, ensuring sustainable growth and competitive advantage.",
      icon: "📊"
    },
    {
      title: "Leadership",
      content: "Led by Nathan Weinstein, our team brings over a decade of experience in federal contracting, business development, and digital transformation to every client engagement.",
      icon: "🎯"
    },
    {
      title: "Results",
      content: "Our track record speaks for itself - over $24M in federal contracts secured, 150+ successful proposals, and a 87% win rate for our clients.",
      icon: "🚀"
    }
  ];

  const skills = [
    { name: "Federal Contracting", level: 95 },
    { name: "Digital Strategy", level: 88 },
    { name: "Business Development", level: 92 },
    { name: "IT Solutions", level: 85 },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-black flex items-center justify-center">
        <LoadingAnimation size={150} />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-black">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Background Image with Parallax */}
      <motion.div 
        className="fixed inset-0 z-0"
        style={{ y: parallaxScroll }}
      >
        <img
          src="/IMG_9329.JPG"
          alt="Nathan Weinstein presenting"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        {/* Hero Section */}
        <FadeIn delay={0.2}>
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: "spring" }}
          >
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-4">
              About Kenosa
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">
              Transforming Federal Contracting Through Innovation
            </p>
          </motion.div>
        </FadeIn>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Left Column - Interactive Slides */}
          <SlideIn direction="left" delay={0.4}>
            <GlassCard className="p-8 h-[500px] flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1"
                >
                  <div className="text-5xl mb-4">{slides[activeSlide].icon}</div>
                  <h3 className="text-3xl font-bold text-white mb-4">
                    {slides[activeSlide].title}
                  </h3>
                  <p className="text-lg text-white/80 leading-relaxed">
                    {slides[activeSlide].content}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Slide Navigation */}
              <div className="flex gap-2 mt-8 justify-center">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === activeSlide 
                        ? 'bg-blue-500 w-8' 
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </GlassCard>
          </SlideIn>

          {/* Right Column - Metrics */}
          <SlideIn direction="right" delay={0.6}>
            <GlassCard className="p-8 h-[500px]">
              <h3 className="text-2xl font-bold text-white mb-6">Contract Performance</h3>
              <MetricChart
                type="line"
                data={consultingMetrics}
                className="h-[400px]"
                options={{
                  plugins: {
                    title: {
                      display: false,
                    },
                    legend: {
                      display: true,
                      position: 'bottom',
                    },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: {
                        callback: function(value: any) {
                          return '$' + value + 'M';
                        }
                      }
                    }
                  }
                }}
              />
            </GlassCard>
          </SlideIn>
        </div>

        {/* Skills Section */}
        <ScaleIn delay={0.8}>
          <GlassCard className="p-8 mb-16">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">Core Competencies</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                  >
                    <ProgressBar
                      progress={skill.level}
                      label={skill.name}
                      color={['blue', 'green', 'purple', 'yellow'][index] as any}
                      animated
                    />
                  </motion.div>
                ))}
              </div>
              <div>
                <MetricChart
                  type="doughnut"
                  data={serviceDistribution}
                  className="h-[300px]"
                  options={{
                    plugins: {
                      legend: {
                        position: 'right',
                      },
                    },
                  }}
                />
              </div>
            </div>
          </GlassCard>
        </ScaleIn>

        {/* Team Section */}
        <div className="mb-16">
          <InteractiveTeamGrid />
        </div>

        {/* CTA Section */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <GlassCard className="p-12 max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your Federal Contracting?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Let's discuss how Kenosa Consulting can help you achieve your government contracting goals.
            </p>
            <div className="flex gap-4 justify-center">
              <AnimatedButton 
                variant="primary" 
                size="lg"
                onClick={() => window.location.href = '/contact'}
              >
                Schedule Consultation
              </AnimatedButton>
              <AnimatedButton 
                variant="glass" 
                size="lg"
                onClick={() => window.location.href = '/services'}
              >
                Explore Services
              </AnimatedButton>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;