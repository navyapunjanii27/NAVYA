import React from 'react';
import { ArrowLeft } from 'lucide-react';
import type { PageRoute } from '../types/agency';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onNavigate: (page: PageRoute) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode, onNavigate }) => {
  const isPrivacy = mode === 'privacy';

  return (
    <section className="bg-[#E9E4DF] py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#233653] hover:text-[#BA7E53] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Home
        </button>

        <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-2xl p-8 sm:p-12 space-y-6">
          <div>
            <p className="text-xs font-medium text-[#BA7E53] mb-2">GROWFLUENCE Legal</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#233653]">
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </h1>
          </div>

          {isPrivacy ? (
            <div className="space-y-5 text-sm sm:text-base text-[#34343A]/85 leading-relaxed">
              <p>
                Growfluence respects your privacy and handles all enquiry details shared through
                this website with care.
              </p>
              <h2 className="font-display text-lg font-semibold text-[#233653]">
                1. Information We Collect
              </h2>
              <p>
                When you submit the Contact Us form, we collect the name, email address, optional
                company name, service interest, and project message you voluntarily provide so we
                can respond to your enquiry.
              </p>
              <h2 className="font-display text-lg font-semibold text-[#233653]">
                2. How We Use Your Information
              </h2>
              <p>
                Enquiry information is used strictly to communicate regarding your project request,
                prepare proposals, and manage studio correspondence. We do not sell or rent contact
                information to third parties.
              </p>
              <h2 className="font-display text-lg font-semibold text-[#233653]">
                3. Data Access &amp; Deletion
              </h2>
              <p>
                You may request review or deletion of your submitted enquiry details at any time by
                emailing hello@growfluence.studio.
              </p>
            </div>
          ) : (
            <div className="space-y-5 text-sm sm:text-base text-[#34343A]/85 leading-relaxed">
              <p>
                By accessing the Growfluence website, you agree to the following general terms of
                use.
              </p>
              <h2 className="font-display text-lg font-semibold text-[#233653]">
                1. Portfolio &amp; Concept Work
              </h2>
              <p>
                Portfolio items labeled as Concept Studies represent original creative explorations
                and strategic concepts produced by Growfluence to illustrate design capabilities.
                Client engagements are explicitly labeled when published.
              </p>
              <h2 className="font-display text-lg font-semibold text-[#233653]">
                2. Service Scope &amp; Expectations
              </h2>
              <p>
                All marketing, branding, web design, and SEO &amp; content engagements are governed
                by written project proposals detailing deliverables and timelines. Digital
                marketing outcomes depend on market conditions and execution collaboration;
                Growfluence does not guarantee fixed search rankings or revenue figures.
              </p>
              <h2 className="font-display text-lg font-semibold text-[#233653]">
                3. Intellectual Property
              </h2>
              <p>
                All copy, brand marks, and custom visuals presented on this site belong to
                Growfluence unless otherwise noted.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
