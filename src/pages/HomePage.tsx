import React from 'react';
import {
  ArrowRight,
  Compass,
  Layers,
  Layout,
  Lightbulb,
  Search,
  Share2,
  Sparkles,
  Target,
} from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { STUDIO_IMAGES } from '../data/seedData';
import { SERVICES_DATA } from '../data/servicesData';
import type { PageRoute, PortfolioProject } from '../types/agency';

interface HomePageProps {
  projects: PortfolioProject[];
  onNavigate: (page: PageRoute, section?: string) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'social-media-marketing': <Share2 className="w-5 h-5 text-[#D6A078]" aria-hidden="true" />,
  'branding-creative-design': <Compass className="w-5 h-5 text-[#D6A078]" aria-hidden="true" />,
  'website-design': <Layout className="w-5 h-5 text-[#D6A078]" aria-hidden="true" />,
  'seo-content-strategy': <Search className="w-5 h-5 text-[#D6A078]" aria-hidden="true" />,
};

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Creative Thinking',
    description:
      'Original visual concepts and editorial storytelling designed to help emerging brands stand out without relying on recycled templates.',
    icon: <Lightbulb className="w-5 h-5 text-[#D6A078]" aria-hidden="true" />,
  },
  {
    title: 'Strategy-Led Approach',
    description:
      'Every campaign, website layout, and content calendar begins with audience clarity and business objectives before execution.',
    icon: <Target className="w-5 h-5 text-[#D6A078]" aria-hidden="true" />,
  },
  {
    title: 'Consistent Branding',
    description:
      'Unified typography, color discipline, and tone of voice across social channels, packaging, and web touchpoints.',
    icon: <Layers className="w-5 h-5 text-[#D6A078]" aria-hidden="true" />,
  },
  {
    title: 'Digital Innovation',
    description:
      'Modern web craft, thoughtful UX systems, and structured AI-assisted research workflows balanced by human editorial judgment.',
    icon: <Sparkles className="w-5 h-5 text-[#D6A078]" aria-hidden="true" />,
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description:
      'We audit your current digital footprint, understand your audience, and clarify what makes your brand distinct.',
  },
  {
    step: '02',
    title: 'Strategise',
    description:
      'We define positioning, channel priorities, content pillars, and user journeys tailored to your growth stage.',
  },
  {
    step: '03',
    title: 'Create',
    description:
      'Our studio designs cohesive brand identities, social campaigns, responsive websites, and search-ready content.',
  },
  {
    step: '04',
    title: 'Refine',
    description:
      'We review audience feedback, sharpen messaging clarity, and continuously elevate creative execution.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  projects,
  onNavigate,
  onSelectProject,
}) => {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 3);

  return (
    <div>
      {/* B. Hero Section */}
      <section className="relative bg-[#233653] text-[#E9E4DF] overflow-hidden">
        <div className="absolute inset-0">
          <SmartImage
            src={STUDIO_IMAGES.heroLandscape}
            alt="Architectural twilight horizon in deep navy and copper gold tones"
            className="w-full h-full object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#192840]/95 via-[#233653]/88 to-[#233653]/72"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#D6A078] mb-4 tracking-wide">
                Creative Digital Growth Studio · India &amp; Global
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#E9E4DF] leading-[1.12] mb-6">
                Growth, Driven by Strategy.
              </h1>
              <p className="text-base sm:text-lg text-[#E9E4DF]/85 leading-relaxed max-w-xl mb-8">
                We help brands build their digital presence through creative thinking,
                strategic marketing and impactful design.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#D6A078] text-[#192840] font-medium text-sm hover:bg-[#E0B18E] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#E9E4DF]/30 text-[#E9E4DF] font-medium text-sm hover:border-[#D6A078] hover:text-[#D6A078] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  View Our Work
                </button>
              </div>
            </div>

            {/* Curated Studio Composition Preview */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <div className="bg-[#192840]/90 backdrop-blur-md border border-[#E9E4DF]/15 rounded-xl p-5 shadow-xl">
                  <div className="flex items-center justify-between text-xs text-[#E9E4DF]/70 mb-3">
                    <span>Campaign Architecture</span>
                    <span className="text-[#D6A078] font-medium">Social &amp; Brand</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 mb-3">
                    <div className="aspect-[4/3] rounded-md overflow-hidden border border-[#E9E4DF]/10">
                      <SmartImage
                        src={STUDIO_IMAGES.brandIdentity}
                        alt="Brand identity packaging mockup"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="aspect-[4/3] rounded-md overflow-hidden border border-[#E9E4DF]/10">
                      <SmartImage
                        src={STUDIO_IMAGES.socialCampaign}
                        alt="Social media campaign photography"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="aspect-[4/3] rounded-md overflow-hidden border border-[#E9E4DF]/10">
                      <SmartImage
                        src={STUDIO_IMAGES.webDesign}
                        alt="Website design showcase"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <p className="font-display text-sm font-medium text-[#E9E4DF]">
                    Unified Identity, Web &amp; Content Systems
                  </p>
                </div>

                <div className="bg-[#E9E4DF] text-[#34343A] rounded-xl p-5 border border-[#D6A078]/30 shadow-lg">
                  <div className="flex items-center justify-between text-xs text-[#34343A]/70 mb-2">
                    <span>Strategy Sprint</span>
                    <span className="font-medium text-[#233653]">4-Phase Framework</span>
                  </div>
                  <p className="font-display text-base font-semibold text-[#233653] mb-3.5">
                    Discover · Strategise · Create · Refine
                  </p>
                  <div className="grid grid-cols-4 divide-x divide-[#233653]/12 border-t border-[#233653]/10 pt-3 text-center">
                    {['Audit', 'Position', 'Design', 'Launch'].map((stage, idx) => (
                      <div key={stage} className="px-1">
                        <div className="text-[11px] font-medium text-[#BA7E53] tabular-nums">
                          0{idx + 1}
                        </div>
                        <div className="text-xs font-medium text-[#233653] mt-0.5">{stage}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. About Preview */}
      <section className="py-20 lg:py-24 bg-[#E9E4DF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#BA7E53] mb-3">About Growfluence</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#233653] leading-tight mb-5">
                More Than Marketing. We Build Digital Experiences.
              </h2>
              <p className="text-base text-[#34343A]/90 leading-relaxed mb-4">
                Growfluence partners with startups, independent founders, and growing businesses
                to turn scattered marketing efforts into cohesive brand experiences.
              </p>
              <p className="text-base text-[#34343A]/85 leading-relaxed mb-8">
                By uniting strategic positioning, thoughtful visual design, responsive web
                architecture, and search-focused content, we help brands communicate clearly and
                earn lasting audience trust.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#233653] text-[#E9E4DF] text-sm font-medium hover:bg-[#192840] transition-colors cursor-pointer"
                >
                  Discover Our Story
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden border border-[#233653]/12 bg-[#F4F1ED]">
                <SmartImage
                  src={STUDIO_IMAGES.aboutStudio}
                  alt="Creative strategy workspace with travertine desk and strategy notebook"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Services Overview */}
      <section className="py-20 lg:py-24 bg-[#F4F1ED] border-y border-[#233653]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#BA7E53] mb-2">Core Capabilities</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#233653]">
                Four Disciplines Working as One Growth System
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#233653] hover:text-[#BA7E53] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Full Service Scope
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES_DATA.map((service) => (
              <article
                key={service.id}
                className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#233653] flex items-center justify-center shrink-0">
                      {SERVICE_ICONS[service.id]}
                    </div>
                    <span className="font-display text-sm font-semibold text-[#BA7E53] tabular-nums">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#233653] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#34343A]/85 leading-relaxed mb-5">
                    {service.shortDescription}
                  </p>
                  <ul className="space-y-2 text-sm text-[#34343A]/80 mb-7 border-t border-[#233653]/8 pt-5">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#D6A078] mt-2 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', service.id)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#233653] hover:text-[#BA7E53] transition-colors cursor-pointer"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Why Choose Growfluence */}
      <section className="py-20 lg:py-24 bg-[#233653] text-[#E9E4DF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#D6A078] mb-2">Studio Philosophy</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#E9E4DF]">
              Why Brands Choose Growfluence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="bg-[#192840]/80 border border-[#E9E4DF]/12 rounded-xl p-6"
              >
                <div className="w-10 h-10 rounded-lg bg-[#233653] border border-[#D6A078]/30 flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="font-display text-lg font-semibold text-[#E9E4DF] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#E9E4DF]/78 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Featured Portfolio */}
      <section className="py-20 lg:py-24 bg-[#E9E4DF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#BA7E53] mb-2">Selected Portfolio</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#233653] mb-3">
                Concept Case Studies &amp; Studio Craft
              </h2>
              <p className="text-sm text-[#34343A]/80">
                Every showcase item clearly distinguishes studio concept explorations from client engagements.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#233653]/25 text-sm font-medium text-[#233653] hover:bg-[#233653] hover:text-[#E9E4DF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore All Work
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayProjects.map((project) => (
              <article
                key={project.id}
                className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#233653]">
                    <SmartImage
                      src={project.coverImage}
                      alt={project.title}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#34343A]/70 mb-2.5">
                      <span className="font-medium text-[#BA7E53]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {project.projectType === 'concept' ? 'Concept Study' : 'Client Project'}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#233653] mb-2.5">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#34343A]/85 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#233653] hover:text-[#BA7E53] transition-colors cursor-pointer"
                  >
                    View Case Study
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* G. Our Process */}
      <section className="py-20 lg:py-24 bg-[#F4F1ED] border-t border-[#233653]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#BA7E53] mb-2">How We Work</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#233653]">
              Our Four-Step Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-6"
              >
                <div className="font-display text-2xl font-bold text-[#D6A078] tabular-nums mb-4">
                  {item.step}.
                </div>
                <h3 className="font-display text-lg font-semibold text-[#233653] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#34343A]/85 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Call to Action */}
      <section className="py-20 lg:py-24 bg-[#E9E4DF]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="bg-[#233653] text-[#E9E4DF] rounded-2xl p-10 sm:p-14 text-center border border-[#D6A078]/25">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#E9E4DF] mb-4">
              Ready to Build Your Digital Presence?
            </h2>
            <p className="text-base sm:text-lg text-[#E9E4DF]/80 max-w-xl mx-auto mb-8">
              Let&apos;s turn your ideas into something meaningful.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D6A078] text-[#192840] font-medium text-sm hover:bg-[#E0B18E] transition-colors cursor-pointer"
            >
              Start a Conversation
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
