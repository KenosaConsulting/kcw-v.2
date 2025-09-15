import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import NotFoundPage from './NotFoundPage';
import { Button } from '../components/ui/Button';
import { CheckCircleIcon, ArrowRightIcon } from '../components/icons';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';

const ServiceDetailPage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = SERVICES.find(s => s.id === serviceId);

  if (!service) {
    return <NotFoundPage />;
  }

  const otherServices = SERVICES.filter(s => s.id !== serviceId);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          <header>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-navy-light rounded-full p-3">
                <service.icon className="h-8 w-8 text-accent-blue" />
              </div>
              <h1 className="text-4xl font-bold">{service.title}</h1>
            </div>
            <p className="text-lg text-muted-foreground">{service.longDescription}</p>
          </header>

          <section>
            <h2 className="text-2xl font-semibold mb-6">Key Features</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {service.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircleIcon className="w-5 h-5 text-accent-blue mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">Typical Deliverables</h2>
            <div className="grid sm:grid-cols-2 gap-6">
                {service.deliverables.map((deliverable, index) => (
                    <div key={index} className="bg-navy-primary p-4 border border-navy-light rounded-lg flex items-start gap-3">
                        <ArrowRightIcon className="w-5 h-5 text-accent-blue mt-1 flex-shrink-0" />
                        <span className="font-medium">{deliverable}</span>
                    </div>
                ))}
            </div>
          </section>
        </div>
        
        <aside className="space-y-8">
            <div className="bg-navy-primary border border-navy-light rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold mb-4">Ready to gain a strategic advantage?</h3>
                <p className="text-muted-foreground mb-6">Let's discuss how our {service.title} service can help you achieve your goals.</p>
                <Button asChild size="lg" className="w-full">
                    <Link to="/contact">Request a Consultation</Link>
                </Button>
            </div>

            <div className="space-y-4">
                <h3 className="text-xl font-semibold">Other Services</h3>
                {otherServices.slice(0, 4).map(other => (
                    <Link to={`/services/${other.id}`} key={other.id} className="group block">
                        <Card className="bg-navy-primary border-navy-light hover:border-accent-blue/50">
                            <CardHeader className="flex-row items-center gap-4 p-4">
                                <other.icon className="h-6 w-6 text-accent-blue flex-shrink-0"/>
                                <CardTitle className="text-lg group-hover:text-accent-blue-light transition-colors">{other.title}</CardTitle>
                            </CardHeader>
                        </Card>
                    </Link>
                ))}
            </div>
        </aside>

      </div>
    </div>
  );
};

export default ServiceDetailPage;
