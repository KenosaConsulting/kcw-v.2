import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CASE_STUDIES } from '../data/caseStudiesData';
import { CaseStudy, CaseStudyCategory } from '../types';
import { ArrowRightIcon } from '../components/icons';

const CaseStudiesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CaseStudyCategory | 'All'>('All');

  const categories: (CaseStudyCategory | 'All')[] = [
    'All',
    'Market Intelligence',
    'Competitive Analysis',
    'Go-to-Market Strategy',
    'Technology Scouting'
  ];

  const filteredCaseStudies = selectedCategory === 'All' 
    ? CASE_STUDIES 
    : CASE_STUDIES.filter(cs => cs.category === selectedCategory);

  const stats = [
    { label: 'Projects Delivered', value: '100+' },
    { label: 'Client Success Rate', value: '95%' },
    { label: 'Industries Served', value: '15+' },
    { label: 'Avg. ROI', value: '300%' }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <h1 className="text-5xl font-bold">Case Studies</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Real results from rapid engagements. From 72-hour prototypes to enterprise transformations, 
          see how we deliver measurable impact for high-growth companies.
        </p>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <CardContent className="pt-6">
              <p className="text-3xl font-bold text-accent-blue">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Category Filter */}
      <section className="flex flex-wrap gap-3 justify-center">
        {categories.map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(category)}
            size="sm"
          >
            {category}
          </Button>
        ))}
      </section>

      {/* Case Studies Grid */}
      <section className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredCaseStudies.map((caseStudy) => (
          <Card key={caseStudy.id} className="group hover:border-accent-blue transition-all duration-300">
            <div className="aspect-video relative overflow-hidden rounded-t-lg">
              <img 
                src={caseStudy.imageUrl} 
                alt={caseStudy.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-navy-deep/90 backdrop-blur-sm text-xs font-medium rounded-full text-accent-blue-light">
                  {caseStudy.category}
                </span>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="text-xl line-clamp-2">{caseStudy.title}</CardTitle>
              <CardDescription className="text-sm">{caseStudy.client}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-3">
                {caseStudy.challenge}
              </p>
              <div className="flex flex-wrap gap-2">
                {caseStudy.tags.slice(0, 3).map((tag, index) => (
                  <span 
                    key={index}
                    className="text-xs px-2 py-1 bg-navy-light rounded"
                  >
                    {tag}
                  </span>
                ))}
                {caseStudy.tags.length > 3 && (
                  <span className="text-xs px-2 py-1 text-muted-foreground">
                    +{caseStudy.tags.length - 3} more
                  </span>
                )}
              </div>
              <Button asChild variant="ghost" className="w-full group/btn">
                <Link to={`/case-studies/${caseStudy.id}`}>
                  Read Full Case Study
                  <ArrowRightIcon className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-6 py-12 px-6 bg-gradient-to-r from-navy-primary to-navy-light rounded-lg">
        <h2 className="text-3xl font-bold">Ready to Write Your Success Story?</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Let's discuss how we can deliver rapid, measurable results for your organization.
        </p>
        <Button asChild size="lg">
          <Link to="/contact">Start a Conversation</Link>
        </Button>
      </section>
    </div>
  );
};

export default CaseStudiesPage;