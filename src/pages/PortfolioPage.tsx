import React, { useMemo, useState } from 'react';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { filterPortfolioProjects, PORTFOLIO_CATEGORIES } from '../lib/agencyLogic';
import type {
  PageRoute,
  PortfolioCategory,
  PortfolioProject,
  ProjectType,
} from '../types/agency';

interface PortfolioPageProps {
  projects: PortfolioProject[];
  loading: boolean;
  onSelectProject: (project: PortfolioProject) => void;
  onNavigate: (page: PageRoute) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  projects,
  loading,
  onSelectProject,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory | 'All'>('All');
  const [selectedType, setSelectedType] = useState<ProjectType | 'all'>('all');

  const filteredProjects = useMemo(
    () => filterPortfolioProjects(projects, selectedCategory, selectedType),
    [projects, selectedCategory, selectedType]
  );

  return (
    <div>
      {/* Header */}
      <section className="bg-[#233653] text-[#E9E4DF] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#D6A078] mb-3">Our Work &amp; Portfolio</p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-5">
                Selected Creative Concepts &amp; Digital Case Studies.
              </h1>
              <p className="text-base sm:text-lg text-[#E9E4DF]/85 leading-relaxed">
                Explore how we approach brand identity, social campaigns, responsive web design,
                and integrated digital marketing. Concept explorations are clearly labeled as
                Concept Studies until client engagements are published.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E9E4DF]/25 text-xs font-medium text-[#E9E4DF] hover:border-[#D6A078] hover:text-[#D6A078] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              Manage Portfolio in Admin
            </button>
          </div>
        </div>
      </section>

      {/* Filter Bar + Project Grid */}
      <section className="py-16 lg:py-20 bg-[#E9E4DF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#233653]/12">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
              {(['All', ...PORTFOLIO_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#233653] text-[#E9E4DF]'
                        : 'bg-[#F4F1ED] text-[#34343A] border border-[#233653]/10 hover:bg-[#FFFFFF]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 bg-[#F4F1ED] p-1 rounded-lg border border-[#233653]/10 self-start">
              {(
                [
                  { id: 'all', label: 'All Types' },
                  { id: 'concept', label: 'Concept Studies' },
                  { id: 'client', label: 'Client Work' },
                ] as const
              ).map((item) => {
                const active = selectedType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedType(item.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#FFFFFF] text-[#233653] shadow-xs'
                        : 'text-[#34343A]/75 hover:text-[#233653]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl h-96 animate-pulse"
                />
              ))}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="bg-[#F4F1ED] border border-[#233653]/10 rounded-xl p-12 text-center">
              <h2 className="font-display text-xl font-semibold text-[#233653] mb-2">
                No matching projects in this filter
              </h2>
              <p className="text-sm text-[#34343A]/80 mb-6">
                Try switching categories or view all portfolio work.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedType('all');
                }}
                className="px-5 py-2.5 rounded-lg bg-[#233653] text-[#E9E4DF] text-sm font-medium cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#233653]">
                      <SmartImage
                        src={project.coverImage}
                        alt={project.title}
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-7">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#34343A]/70 mb-2.5">
                        <span className="font-medium text-[#BA7E53]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {project.projectType === 'concept' ? 'Concept Study' : 'Client Project'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.clientOrContext}</span>
                      </div>

                      <h2 className="font-display text-2xl font-semibold text-[#233653] mb-3">
                        {project.title}
                      </h2>
                      <p className="text-sm text-[#34343A]/85 leading-relaxed mb-5">
                        {project.summary}
                      </p>

                      {project.beforeState && project.afterState && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#233653]/10 text-xs">
                          <div>
                            <span className="font-semibold text-[#34343A]/70 block mb-1">
                              Before
                            </span>
                            <p className="text-[#34343A]/80 line-clamp-2">{project.beforeState}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-[#BA7E53] block mb-1">
                              After Concept
                            </span>
                            <p className="text-[#34343A]/90 line-clamp-2">{project.afterState}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-7 pb-7 pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#233653] hover:text-[#BA7E53] transition-colors cursor-pointer"
                    >
                      Open Full Case Study
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-xs text-[#34343A]/60 tabular-nums">
                      {project.deliverables.length} deliverables
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
