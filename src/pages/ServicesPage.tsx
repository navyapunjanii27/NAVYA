import React, { useEffect } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { SERVICES_DATA } from '../data/servicesData';
import type { EnquiryService } from '../types/agency';

interface ServicesPageProps {
  highlightedServiceId?: string;
  onEnquireService: (service: EnquiryService) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  highlightedServiceId,
  onEnquireService,
}) => {
  useEffect(() => {
    if (highlightedServiceId) {
      const target = document.getElementById(`service-${highlightedServiceId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [highlightedServiceId]);

  return (
    <div>
      {/* Header */}
      <section className="bg-[#233653] text-[#E9E4DF] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#D6A078] mb-3">Services &amp; Capabilities</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-6">
              Strategy-Led Creative &amp; Digital Marketing Services.
            </h1>
            <p className="text-base sm:text-lg text-[#E9E4DF]/85 leading-relaxed mb-8">
              Each engagement is structured around clear scope, thoughtful craft, and practical
              deliverables tailored to your business goals.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {SERVICES_DATA.map((service) => (
                <a
                  key={service.id}
                  href={`#service-${service.id}`}
                  className="px-4 py-2 rounded-lg bg-[#192840] border border-[#E9E4DF]/15 text-sm font-medium text-[#E9E4DF] hover:border-[#D6A078] hover:text-[#D6A078] transition-colors whitespace-nowrap"
                >
                  {service.number}. {service.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="divide-y divide-[#233653]/10">
        {SERVICES_DATA.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <section
              key={service.id}
              id={`service-${service.id}`}
              className={`py-20 lg:py-24 scroll-mt-20 ${
                isEven ? 'bg-[#E9E4DF]' : 'bg-[#F4F1ED]'
              }`}
            >
              <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12">
                  <div className="lg:col-span-7">
                    <p className="font-display text-sm font-semibold text-[#BA7E53] tabular-nums mb-2">
                      Discipline {service.number}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#233653] mb-4">
                      {service.title}
                    </h2>
                    <p className="text-base text-[#34343A]/90 leading-relaxed mb-8">
                      {service.detailedDescription}
                    </p>

                    <button
                      type="button"
                      onClick={() => onEnquireService(service.enquiryValue)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#233653] text-[#E9E4DF] text-sm font-medium hover:bg-[#192840] transition-colors cursor-pointer"
                    >
                      Enquire About {service.title}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-xl overflow-hidden border border-[#233653]/12 bg-[#FFFFFF]">
                      <div className="aspect-[4/3] overflow-hidden">
                        <SmartImage
                          src={service.visualImage}
                          alt={`${service.title} visual example`}
                          fallbackTitle={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="px-5 py-3.5 border-t border-[#233653]/10 text-xs text-[#34343A]/75">
                        {service.visualCaption}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-6">
                    <h3 className="font-display text-base font-semibold text-[#233653] mb-4">
                      What&apos;s Included
                    </h3>
                    <ul className="space-y-3 text-sm text-[#34343A]/85">
                      {service.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#BA7E53] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-6">
                    <h3 className="font-display text-base font-semibold text-[#233653] mb-4">
                      Business Problems Addressed
                    </h3>
                    <ul className="space-y-3 text-sm text-[#34343A]/85">
                      {service.problemsAddressed.map((problem) => (
                        <li key={problem} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#233653] mt-2 shrink-0"
                          />
                          <span>{problem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-6">
                    <h3 className="font-display text-base font-semibold text-[#233653] mb-4">
                      Expected Deliverables
                    </h3>
                    <ul className="space-y-3 text-sm text-[#34343A]/85">
                      {service.deliverables.map((deliverable) => (
                        <li key={deliverable} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#D6A078] mt-2 shrink-0"
                          />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
