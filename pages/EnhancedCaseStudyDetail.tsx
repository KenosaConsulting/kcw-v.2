import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { CASE_STUDIES } from '../data/caseStudiesData';
import { DETAILED_CASE_STUDIES } from '../data/detailedCaseStudies';
import { ArrowLeftIcon, CheckCircleIcon, ClockIcon, CodeIcon } from '../components/icons';
import { CinematicCaseStudy } from '../components/casestudy/CinematicCaseStudy';

const EnhancedCaseStudyDetail: React.FC = () => {
  const { caseStudyId } = useParams<{ caseStudyId: string }>();
  
  // Check if we have a detailed version, otherwise fall back to basic
  const detailedStudy = DETAILED_CASE_STUDIES[caseStudyId || ''];
  const basicStudy = CASE_STUDIES.find(cs => cs.id === caseStudyId);
  const caseStudy = detailedStudy || basicStudy;

  if (!caseStudy) {
    return <Navigate to="/case-studies" replace />;
  }

  const isDetailed = !!detailedStudy;

  // Transform data for cinematic view if detailed
  if (isDetailed && detailedStudy) {
    const cinematicData = {
      id: caseStudyId || '',
      title: detailedStudy.title,
      tagline: detailedStudy.client,
      client: detailedStudy.client,
      industry: detailedStudy.category,
      duration: detailedStudy.timeline?.duration || 'N/A',
      challenge: detailedStudy.challenge,
      solution: detailedStudy.solution,
      results: detailedStudy.results.join(' '),
      sections: [
        {
          title: 'The Challenge',
          content: detailedStudy.challenge,
          metrics: detailedStudy.performanceMetrics?.[0]?.metrics.map(m => ({
            label: m.label,
            value: parseInt(m.value.replace(/[^0-9]/g, '')) || 0,
            suffix: m.value.includes('%') ? '%' : undefined
          }))
        },
        {
          title: 'Our Solution',
          content: detailedStudy.solution,
          highlights: detailedStudy.features?.map(f => f.title)
        },
        {
          title: 'Implementation',
          content: detailedStudy.timeline?.breakdown?.map(p => p.phase).join(', ') || 'Strategic implementation phases',
          metrics: detailedStudy.businessImpact?.strategic.map(m => ({
            label: m.label,
            value: parseInt(m.value.replace(/[^0-9]/g, '')) || 0,
            suffix: m.value.includes('%') ? '%' : undefined
          }))
        },
        {
          title: 'Results & Impact',
          content: detailedStudy.results.join(' '),
          highlights: detailedStudy.businessImpact?.immediate
        }
      ],
      testimonial: detailedStudy.testimonial ? {
        quote: detailedStudy.testimonial,
        author: 'Client Stakeholder',
        role: detailedStudy.client
      } : undefined
    };

    return <CinematicCaseStudy caseStudy={cinematicData} />;
  }

  // Original layout for basic case studies
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Back Button */}
      <Button asChild variant="ghost" size="sm">
        <Link to="/case-studies">
          <ArrowLeftIcon className="mr-2 h-4 w-4" />
          Back to Case Studies
        </Link>
      </Button>

      {/* Hero Section */}
      <div className="space-y-6">
        <div className="space-y-4">
          <span className="inline-block px-3 py-1 bg-accent-blue text-white text-sm font-medium rounded-full">
            {caseStudy.category}
          </span>
          <h1 className="text-5xl font-bold">{caseStudy.title}</h1>
          <p className="text-xl text-muted-foreground">{caseStudy.client}</p>
        </div>

        {/* Hero Image */}
        <div className="aspect-video relative overflow-hidden rounded-lg">
          <img 
            src={caseStudy.imageUrl} 
            alt={caseStudy.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {caseStudy.tags.map((tag, index) => (
            <span 
              key={index}
              className="px-3 py-1 bg-navy-light text-sm rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Timeline Section (if detailed) */}
      {isDetailed && detailedStudy.timeline && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center mb-4">
              <ClockIcon className="h-6 w-6 text-accent-blue mr-2" />
              <h2 className="text-2xl font-bold">Implementation Timeline: {detailedStudy.timeline.duration}</h2>
            </div>
            {detailedStudy.timeline.breakdown && (
              <div className="space-y-6 mt-6">
                {detailedStudy.timeline.breakdown.map((phase, index) => (
                  <div key={index} className="border-l-2 border-accent-blue pl-4">
                    <h3 className="font-semibold text-lg mb-2">{phase.phase}</h3>
                    <ul className="space-y-1">
                      {phase.activities.map((activity, idx) => (
                        <li key={idx} className="text-muted-foreground">• {activity}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Challenge Section */}
        <Card>
          <CardContent className="pt-6">
            <h2 className="text-2xl font-bold mb-4 text-accent-blue">The Challenge</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {caseStudy.challenge}
            </p>
          </CardContent>
        </Card>

        {/* Solution Section */}
        <Card>
          <CardContent className="pt-6">
            <h2 className="text-2xl font-bold mb-4 text-accent-blue">Our Solution</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {caseStudy.solution}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Technical Stack (if detailed) */}
      {isDetailed && detailedStudy.technicalStack && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center mb-6">
              <CodeIcon className="h-6 w-6 text-accent-blue mr-2" />
              <h2 className="text-2xl font-bold">Technical Architecture</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {detailedStudy.technicalStack.frontend && (
                <div>
                  <h3 className="font-semibold text-lg mb-3">Frontend Stack</h3>
                  <ul className="space-y-2">
                    {detailedStudy.technicalStack.frontend.map((tech, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-accent-blue mr-2">▸</span>
                        <span className="text-muted-foreground">{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {detailedStudy.technicalStack.backend && (
                <div>
                  <h3 className="font-semibold text-lg mb-3">Backend Stack</h3>
                  <ul className="space-y-2">
                    {detailedStudy.technicalStack.backend.map((tech, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-accent-blue mr-2">▸</span>
                        <span className="text-muted-foreground">{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {detailedStudy.technicalStack.keyDecisions && (
              <div className="mt-6 pt-6 border-t border-navy-light">
                <h3 className="font-semibold text-lg mb-3">Key Architectural Decisions</h3>
                <ul className="space-y-2">
                  {detailedStudy.technicalStack.keyDecisions.map((decision, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Features Grid (if detailed) */}
      {isDetailed && detailedStudy.features && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Key Features Delivered</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {detailedStudy.features.map((feature, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground mb-4">{feature.description}</p>
                  {feature.metrics && (
                    <ul className="space-y-1">
                      {feature.metrics.map((metric, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground">
                          • {metric}
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Performance Metrics (if detailed) */}
      {isDetailed && detailedStudy.performanceMetrics && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Performance Metrics</h2>
          <div className="grid lg:grid-cols-3 gap-6">
            {detailedStudy.performanceMetrics.map((category, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-4">{category.category}</h3>
                  <div className="space-y-3">
                    {category.metrics.map((metric, idx) => (
                      <div key={idx}>
                        <p className="text-sm text-muted-foreground">{metric.label}</p>
                        <p className="font-semibold text-accent-blue">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Results Section */}
      <Card>
        <CardContent className="pt-6">
          <h2 className="text-2xl font-bold mb-6 text-accent-blue">The Results</h2>
          <div className="space-y-3">
            {caseStudy.results.map((result, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                <p className="text-lg text-muted-foreground">{result}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Business Impact (if detailed) */}
      {isDetailed && detailedStudy.businessImpact && (
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-xl font-bold mb-4">Immediate Results</h3>
              <ul className="space-y-2">
                {detailedStudy.businessImpact.immediate.map((impact, index) => (
                  <li key={index} className="text-muted-foreground">✓ {impact}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-xl font-bold mb-4">Strategic Value</h3>
              <div className="space-y-3">
                {detailedStudy.businessImpact.strategic.map((metric, index) => (
                  <div key={index}>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                    <p className="font-semibold text-accent-blue text-lg">{metric.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Testimonial (if detailed) */}
      {isDetailed && detailedStudy.testimonial && (
        <Card className="bg-gradient-to-r from-navy-primary to-navy-light">
          <CardContent className="pt-8 pb-8">
            <blockquote className="text-center">
              <p className="text-xl italic mb-4">"{detailedStudy.testimonial}"</p>
              <cite className="text-muted-foreground">— Client Stakeholder</cite>
            </blockquote>
          </CardContent>
        </Card>
      )}

      {/* CTA Section */}
      <div className="mt-12 p-8 bg-gradient-to-r from-navy-primary to-navy-light rounded-lg text-center space-y-4">
        <h3 className="text-2xl font-bold">Ready to Achieve Similar Results?</h3>
        <p className="text-muted-foreground">
          Let's discuss how we can help transform your business with rapid, sophisticated solutions.
        </p>
        <Button asChild size="lg">
          <Link to="/contact">Start Your 72-Hour Sprint</Link>
        </Button>
      </div>
    </div>
  );
};

export default EnhancedCaseStudyDetail;
