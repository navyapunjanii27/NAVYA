import React from 'react';
import { ArrowRight, Compass, Eye, HeartHandshake, Layers, Sparkles } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { STUDIO_IMAGES } from '../data/seedData';
import type { PageRoute } from '../types/agency';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const CORE_VALUES = [
  {
    title: 'Clarity Before Complexity',
    description:
      'Good digital work simplifies how people understand your business. We strip away visual noise and vague jargon so your message lands immediately.',
  },
  {
    title: 'Strategy & Craft Together',
    description:
      'Design without strategy lacks direction; strategy without strong design fails to hold attention. Both disciplines sit side by side in every project.',
  },
  {
    title: 'Honest Expectations',
    description:
      'We focus on sustainable systems—clear branding, well-structured websites, and thoughtful content—without inflated promises or vanity claims.',
  },
  {
    title: 'Consistency Over Time',
    description:
      'Digital trust is built through recognizable visual language and steady execution across every customer touchpoint.',
  },
];

const APPROACH_PILLARS = [
  {
    step: '01. Listen & Research',
    text: 'We begin by understanding your business model, market context in India or globally, and the real questions your customers ask.',
  },
  {
    step: '02. Define the Narrative',
    text: 'We establish positioning, messaging structure, and creative direction before opening design or campaign tools.',
  },
  {
    step: '03. Build Cohesive Assets',
    text: 'Every identity element, social template, web layout, and editorial piece is crafted to feel unmistakably part of the same brand.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Editorial Intro */}
      <section className="bg-[#233653] text-[#E9E4DF] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#D6A078] mb-3">About Growfluence</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-6">
              A Creative Digital Growth Studio Built on Strategy and Design.
            </h1>
            <p className="text-base sm:text-lg text-[#E9E4DF]/85 leading-relaxed">
              Growfluence helps emerging businesses, startups, and independent brands build and
              strengthen their online presence through digital marketing, branding, social media
              marketing, website design, SEO, and content creation.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-[#E9E4DF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-[#233653]/12">
                <SmartImage
                  src={STUDIO_IMAGES.aboutStudio}
                  alt="Growfluence strategy workspace with notebook and copper pen"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#BA7E53] mb-2">Our Brand Story</p>
              <h2 className="font-display text-3xl font-semibold text-[#233653] mb-5">
                Why Growfluence Exists
              </h2>
              <div className="space-y-4 text-base text-[#34343A]/90 leading-relaxed">
                <p>
                  Many small businesses and startups enter the digital space with strong products
                  or services, yet struggle to translate that quality online. They often end up
                  juggling disconnected freelancers—one for social posts, another for a website,
                  and no unified brand voice tying them together.
                </p>
                <p>
                  Growfluence was shaped around a straightforward conviction: sustainable digital
                  growth happens when brand identity, storytelling, web experience, and search
                  strategy are designed as one connected system.
                </p>
                <p>
                  Rooted in India with the flexibility to collaborate across international markets,
                  our studio brings structured thinking and clean creative execution to brands ready
                  to establish a meaningful digital footprint.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#F4F1ED] border-y border-[#233653]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-8 sm:p-10">
              <div className="w-11 h-11 rounded-lg bg-[#233653] flex items-center justify-center mb-5">
                <Compass className="w-5 h-5 text-[#D6A078]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#233653] mb-3">
                Our Mission
              </h2>
              <p className="text-base text-[#34343A]/85 leading-relaxed">
                To help businesses establish meaningful digital identities through creativity,
                strategic thinking and innovative marketing solutions.
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-8 sm:p-10">
              <div className="w-11 h-11 rounded-lg bg-[#233653] flex items-center justify-center mb-5">
                <Eye className="w-5 h-5 text-[#D6A078]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#233653] mb-3">
                Our Vision
              </h2>
              <p className="text-base text-[#34343A]/85 leading-relaxed">
                To become a trusted creative and digital growth partner for emerging businesses,
                startups and established brands.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-[#E9E4DF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#BA7E53] mb-2">Principles</p>
            <h2 className="font-display text-3xl font-semibold text-[#233653]">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CORE_VALUES.map((value, index) => (
              <div
                key={value.title}
                className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-7"
              >
                <span className="font-display text-sm font-semibold text-[#BA7E53] tabular-nums">
                  0{index + 1}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#233653] mt-2 mb-2.5">
                  {value.title}
                </h3>
                <p className="text-sm text-[#34343A]/85 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach & Why Explore Growfluence */}
      <section className="py-20 bg-[#233653] text-[#E9E4DF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#D6A078] mb-2">Methodology</p>
              <h2 className="font-display text-3xl font-semibold text-[#E9E4DF] mb-6">
                Our Approach
              </h2>
              <div className="space-y-5">
                {APPROACH_PILLARS.map((item) => (
                  <div
                    key={item.step}
                    className="bg-[#192840]/80 border border-[#E9E4DF]/12 rounded-xl p-6"
                  >
                    <h3 className="font-display text-base font-semibold text-[#D6A078] mb-2">
                      {item.step}
                    </h3>
                    <p className="text-sm text-[#E9E4DF]/80 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between bg-[#192840] border border-[#E9E4DF]/12 rounded-2xl p-8 sm:p-10">
              <div>
                <p className="text-sm font-medium text-[#D6A078] mb-2">Partner With Us</p>
                <h2 className="font-display text-3xl font-semibold text-[#E9E4DF] mb-5">
                  Why Businesses Explore Growfluence
                </h2>
                <ul className="space-y-4 text-sm sm:text-base text-[#E9E4DF]/85 leading-relaxed mb-8">
                  <li className="flex items-start gap-3">
                    <Layers className="w-5 h-5 text-[#D6A078] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Integrated expertise across branding, social campaigns, website design, and
                      SEO content—so you never have to coordinate fragmented vendors.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#D6A078] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Tailored creative direction built around your business stage, whether
                      launching from scratch or refreshing an established brand.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <HeartHandshake className="w-5 h-5 text-[#D6A078] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Clear communication, documented deliverables, and strategic transparency from
                      discovery through refinement.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-[#E9E4DF]/12">
                <p className="text-sm text-[#E9E4DF]/75 mb-4">
                  Have an upcoming launch, rebrand, or website initiative in mind?
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D6A078] text-[#192840] font-medium text-sm hover:bg-[#E0B18E] transition-colors cursor-pointer"
                >
                  Start a Conversation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
