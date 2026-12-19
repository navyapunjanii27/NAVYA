import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { ENQUIRY_SERVICES, validateEnquiryInput } from '../lib/agencyLogic';
import { submitEnquiry } from '../lib/agencyService';
import type { EnquiryService } from '../types/agency';

interface ContactPageProps {
  initialService?: EnquiryService;
}

const BUDGET_RANGES = [
  'Exploring / Undecided',
  '₹25,000 – ₹60,000',
  '₹60,000 – ₹1,50,000',
  '₹1,50,000+ / Retainer',
  'International Scope ($1,500+)',
];

export const ContactPage: React.FC<ContactPageProps> = ({ initialService }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceInterest, setServiceInterest] = useState<EnquiryService>(
    initialService || 'General Enquiry'
  );
  const [budgetRange, setBudgetRange] = useState('Exploring / Undecided');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialService) {
      setServiceInterest(initialService);
    }
  }, [initialService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const payload = {
      name,
      email,
      company,
      serviceInterest,
      budgetRange,
      message,
    };

    const validation = validateEnquiryInput(payload);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const refId = await submitEnquiry(payload);
      setSubmittedRef(refId);
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? 'Unable to send your enquiry right now. Please try again shortly.'
          : 'Unable to send your enquiry right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#233653] text-[#E9E4DF] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#D6A078] mb-3">Contact Us</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-5">
              Let&apos;s Turn Your Ideas Into Something Meaningful.
            </h1>
            <p className="text-base sm:text-lg text-[#E9E4DF]/85 leading-relaxed">
              Tell us a little about your brand, what you are building, and where you need
              strategic or creative support. We review every enquiry personally.
            </p>
          </div>
        </div>
      </section>

      {/* Form & Details */}
      <section className="py-16 lg:py-20 bg-[#E9E4DF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-7">
                <h2 className="font-display text-xl font-semibold text-[#233653] mb-4">
                  Direct Studio Contact
                </h2>
                <div className="space-y-4 text-sm text-[#34343A]/85">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#BA7E53] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="font-medium text-[#233653]">Email</div>
                      <a
                        href="mailto:hello@growfluence.studio"
                        className="hover:text-[#BA7E53] transition-colors"
                      >
                        hello@growfluence.studio
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#BA7E53] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="font-medium text-[#233653]">Location &amp; Reach</div>
                      <p>Based in India · Partnering remotely with global teams</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#233653] text-[#E9E4DF] rounded-xl p-7">
                <h3 className="font-display text-lg font-semibold text-[#E9E4DF] mb-3">
                  What Happens Next
                </h3>
                <ol className="space-y-3 text-sm text-[#E9E4DF]/80">
                  <li>1. We review your project brief and current digital presence.</li>
                  <li>2. We schedule a focused discovery conversation to align on goals.</li>
                  <li>3. You receive a clear scope outline, deliverables, and timeline.</li>
                </ol>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-2xl p-7 sm:p-10">
                {submittedRef ? (
                  <div className="py-6">
                    <div className="w-12 h-12 rounded-xl bg-[#233653] flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-6 h-6 text-[#D6A078]" aria-hidden="true" />
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#233653] mb-3">
                      Thank You — Your Enquiry Has Been Received
                    </h2>
                    <p className="text-sm sm:text-base text-[#34343A]/85 leading-relaxed mb-6">
                      We have logged your project details (Reference:{' '}
                      <span className="font-medium text-[#233653] tabular-nums">
                        {submittedRef}
                      </span>
                      ) and will respond with next steps for a discovery conversation.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="px-5 py-2.5 rounded-lg bg-[#233653] text-[#E9E4DF] text-sm font-medium hover:bg-[#192840] transition-colors cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <h2 className="font-display text-2xl font-semibold text-[#233653] mb-1">
                      Start a Project Conversation
                    </h2>
                    <p className="text-sm text-[#34343A]/75 mb-4">
                      Fields marked with * are required.
                    </p>

                    {submitError && (
                      <div
                        role="alert"
                        className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                      >
                        {submitError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block text-sm font-medium text-[#233653] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Aarav Mehta"
                          className="w-full px-4 py-2.5 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm text-[#34343A]"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="block text-sm font-medium text-[#233653] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full px-4 py-2.5 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm text-[#34343A]"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="enquiry-company"
                          className="block text-sm font-medium text-[#233653] mb-1.5"
                        >
                          Brand / Company Name
                        </label>
                        <input
                          id="enquiry-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Optional"
                          className="w-full px-4 py-2.5 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm text-[#34343A]"
                        />
                        {errors.company && (
                          <p className="mt-1.5 text-xs text-red-700">{errors.company}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-service"
                          className="block text-sm font-medium text-[#233653] mb-1.5"
                        >
                          Service of Interest *
                        </label>
                        <select
                          id="enquiry-service"
                          value={serviceInterest}
                          onChange={(e) =>
                            setServiceInterest(e.target.value as EnquiryService)
                          }
                          className="w-full px-4 py-2.5 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm text-[#34343A]"
                        >
                          {ENQUIRY_SERVICES.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-budget"
                        className="block text-sm font-medium text-[#233653] mb-1.5"
                      >
                        Estimated Scope / Investment Range
                      </label>
                      <select
                        id="enquiry-budget"
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm text-[#34343A]"
                      >
                        {BUDGET_RANGES.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="block text-sm font-medium text-[#233653] mb-1.5"
                      >
                        Project Details &amp; Goals *
                      </label>
                      <textarea
                        id="enquiry-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share what your business offers, your current website or social links, and what you would like to achieve..."
                        className="w-full px-4 py-3 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm text-[#34343A]"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#233653] text-[#E9E4DF] text-sm font-medium hover:bg-[#192840] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
