import React from 'react';
import { SERVICES } from '../constants';
import { CheckCircleIcon } from './icons';

// FIX: Added full content for components/ServiceComparisonMatrix.tsx
export const ServiceComparisonMatrix: React.FC = () => {
  const allFeatures = Array.from(new Set(SERVICES.flatMap(s => s.features)));

  return (
    <div className="overflow-x-auto bg-navy-primary border border-navy-light rounded-lg">
      <table className="w-full min-w-[800px] text-sm text-left text-gray-400">
        <thead className="text-xs text-gray-300 uppercase bg-navy-light">
          <tr>
            <th scope="col" className="px-6 py-4 sticky left-0 bg-navy-light z-10">
              Feature
            </th>
            {SERVICES.map(service => (
              <th key={service.id} scope="col" className="px-6 py-4 text-center">
                {service.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {allFeatures.map(feature => (
            <tr key={feature} className="border-b border-navy-light hover:bg-navy-light/50 group">
              <th scope="row" className="px-6 py-4 font-medium text-gray-200 whitespace-nowrap sticky left-0 bg-navy-primary group-hover:bg-navy-light/50 z-10">
                {feature}
              </th>
              {SERVICES.map(service => (
                <td key={service.id} className="px-6 py-4 text-center">
                  {service.features.includes(feature) && (
                    <CheckCircleIcon className="w-5 h-5 text-accent-blue mx-auto" />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
