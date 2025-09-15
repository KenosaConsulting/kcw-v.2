import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { CASE_STUDIES } from '../data/caseStudiesData';
import { ArrowLeftIcon, CheckCircleIcon } from '../components/icons';

const CaseStudyDetailPage: React.FC = () => {
  const { caseStudyId } = useParams<{ caseStudyId: string }>();
  const caseStudy = CASE_STUDIES.find(cs => cs.id === caseStudyId);

  if (!caseStudy) {
    return <Navigate to="/case-studies" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Back Button */}
      <Button asChild variant="ghost" size="sm">
        <Link to="/case-studies">
          <ArrowLeftIcon className="mr-2 h-4 w-4" />
          Back to Case Studies
        </Link>
      </Button>

      {/* Hero Image */}
      <div className="aspect-video relative overflow-hidden rounded-lg">
        <img 
          src={caseStudy.imageUrl} 
          alt={caseStudy.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <span className="inline-block px-3 py-1 bg-accent-blue text-white text-sm font-medium rounded-full mb-4">
            {caseStudy.category}
          </span>
          <h1 className="text-4xl font-bold text-white">{caseStudy.title}</h1>
          <p className="text-lg text-gray-200 mt-2">{caseStudy.client}</p>
        </div>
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

      {/* Content Sections */}
      <div className="space-y-12">
        {/* Challenge Section */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-accent-blue">The Challenge</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {caseStudy.challenge}
          </p>
        </section>

        {/* Solution Section */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-accent-blue">Our Solution</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {caseStudy.solution}
          </p>
        </section>

        {/* Results Section */}
        <section>
          <h2 className="text-2xl font-bold mb-6 text-accent-blue">The Results</h2>
          <div className="space-y-3">
            {caseStudy.results.map((result, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                <p className="text-lg text-muted-foreground">{result}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* CTA Section */}
      <div className="mt-12 p-8 bg-gradient-to-r from-navy-primary to-navy-light rounded-lg text-center space-y-4">
        <h3 className="text-2xl font-bold">Ready to Achieve Similar Results?</h3>
        <p className="text-muted-foreground">
          Let's discuss how we can help transform your business with data-driven strategies.
        </p>
        <Button asChild size="lg">
          <Link to="/contact">Get Started</Link>
        </Button>
      </div>

      {/* Related Case Studies */}
      <section className="mt-16">
        <h3 className="text-2xl font-bold mb-6">Related Case Studies</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {CASE_STUDIES
            .filter(cs => cs.id !== caseStudy.id && cs.category === caseStudy.category)
            .slice(0, 2)
            .map(relatedCase => (
              <Link 
                key={relatedCase.id}
                to={`/case-studies/${relatedCase.id}`}
                className="block group"
              >
                <div className="border border-navy-light rounded-lg p-6 hover:border-accent-blue transition-colors">
                  <h4 className="font-semibold mb-2 group-hover:text-accent-blue transition-colors">
                    {relatedCase.title}
                  </h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {relatedCase.challenge}
                  </p>
                </div>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetailPage;
