import React, { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { SmartImage } from './SmartImage';
import type { EnquiryService, PortfolioProject } from '../types/agency';

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onStartSimilar: (service: EnquiryService) => void;
}

function mapCategoryToService(category: PortfolioProject['category']): EnquiryService {
  switch (category) {
    case 'Brand Identity':
      return 'Branding & Creative Design';
    case 'Social Media Campaigns':
      return 'Social Media Marketing';
    case 'Website Design':
      return 'Website Design';
    default:
      return 'Full-Stack Growth Retainer';
  }
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onStartSimilar,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#192840]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="bg-[#F4F1ED] text-[#34343A] w-full max-w-4xl rounded-2xl border border-[#233653]/15 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#233653] text-[#E9E4DF] shrink-0">
          <div className="text-xs text-[#D6A078] font-medium">
            {project.category} ·{' '}
            {project.projectType === 'concept' ? 'Concept Case Study' : 'Client Project'}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="w-9 h-9 rounded-lg border border-[#E9E4DF]/20 flex items-center justify-center text-[#E9E4DF] hover:bg-[#E9E4DF]/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#233653]/10 bg-[#233653]">
                <SmartImage
                  src={project.coverImage}
                  alt={project.title}
                  fallbackTitle={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-6">
              <p className="text-xs font-medium text-[#BA7E53] mb-2">
                {project.clientOrContext}
              </p>
              <h2
                id="case-study-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#233653] mb-3"
              >
                {project.title}
              </h2>
              <p className="text-sm sm:text-base text-[#34343A]/90 leading-relaxed">
                {project.summary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-6">
              <h3 className="font-display text-base font-semibold text-[#233653] mb-2.5">
                The Challenge
              </h3>
              <p className="text-sm text-[#34343A]/85 leading-relaxed">{project.challenge}</p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-6">
              <h3 className="font-display text-base font-semibold text-[#233653] mb-2.5">
                Strategic Solution
              </h3>
              <p className="text-sm text-[#34343A]/85 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          {(project.beforeState || project.afterState) && (
            <div className="pt-2">
              <h3 className="font-display text-base font-semibold text-[#233653] mb-3">
                Before &amp; After Concept Transformation
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#233653]/10">
                  <div className="text-xs font-semibold text-[#34343A]/70 mb-1.5">
                    Before
                  </div>
                  <p className="text-sm text-[#34343A]/85 leading-relaxed">
                    {project.beforeState || 'Fragmented brand presence without unified guidelines.'}
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#233653] text-[#E9E4DF]">
                  <div className="text-xs font-semibold text-[#D6A078] mb-1.5">
                    After Growfluence Concept
                  </div>
                  <p className="text-sm text-[#E9E4DF]/90 leading-relaxed">
                    {project.afterState || 'Cohesive visual and strategic digital experience.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {project.deliverables.length > 0 && (
            <div>
              <h3 className="font-display text-base font-semibold text-[#233653] mb-3">
                Key Deliverables
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 bg-[#FFFFFF] border border-[#233653]/10 rounded-lg px-4 py-2.5 text-sm text-[#34343A]"
                  >
                    <Check className="w-4 h-4 text-[#BA7E53] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[#233653]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs text-[#34343A]/75">
              Interested in a similar strategic engagement for your brand?
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartSimilar(mapCategoryToService(project.category));
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#233653] text-[#E9E4DF] text-sm font-medium hover:bg-[#192840] transition-colors cursor-pointer"
            >
              Discuss a Project Like This
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
