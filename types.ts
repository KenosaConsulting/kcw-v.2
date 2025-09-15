import { SVGProps } from 'react';

// FIX: Added full content for types.ts
export type IconComponent = (props: SVGProps<SVGSVGElement>) => JSX.Element;

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: IconComponent;
  features: string[];
  deliverables: string[];
}

export type CaseStudyCategory = 'Market Intelligence' | 'Competitive Analysis' | 'Go-to-Market Strategy' | 'Technology Scouting';

export interface CaseStudy {
  id: string;
  title: string;
  category: CaseStudyCategory;
  imageUrl: string;
  challenge: string;
  solution: string;
  results: string[];
  client: string;
  tags: string[];
}

export interface PricingTier {
  name: string;
  description: string;
  price: string;
  features: string[];
  isFeatured: boolean;
}

export interface DetailedCaseStudy extends CaseStudy {
  timeline?: {
    duration: string;
    breakdown?: {
      phase: string;
      activities: string[];
    }[];
  };
  technicalStack?: {
    frontend?: string[];
    backend?: string[];
    keyDecisions?: string[];
  };
  features?: {
    title: string;
    description: string;
    metrics?: string[];
  }[];
  performanceMetrics?: {
    category: string;
    metrics: { label: string; value: string }[];
  }[];
  businessImpact?: {
    immediate: string[];
    strategic: { label: string; value: string }[];
  };
  testimonial?: string;
}