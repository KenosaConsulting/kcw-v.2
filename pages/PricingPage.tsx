
import React from 'react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { PRICING_TIERS } from '../constants';
import { cn } from '../lib/utils';
import { CheckCircleIcon } from '../components/icons';
import { Link } from 'react-router-dom';

const PricingPage: React.FC = () => {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">Our Pricing</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Transparent pricing plans designed to scale with your strategic needs.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {PRICING_TIERS.map((tier) => (
          <Card
            key={tier.name}
            className={cn(
              'flex flex-col bg-navy-primary border-navy-light',
              tier.isFeatured && 'border-accent-blue ring-2 ring-accent-blue'
            )}
          >
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">{tier.name}</CardTitle>
              <CardDescription>{tier.description}</CardDescription>
              <p className="text-4xl font-bold pt-4">{tier.price}</p>
              {tier.name !== "Enterprise" && <span className="text-muted-foreground text-sm">per month</span>}
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-between">
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <CheckCircleIcon className="w-5 h-5 text-accent-blue mr-2 mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="w-full" variant={tier.isFeatured ? 'default' : 'outline'}>
                <Link to="/contact">{tier.name === "Enterprise" ? "Contact Us" : "Get Started"}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PricingPage;
