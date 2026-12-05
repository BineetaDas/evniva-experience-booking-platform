import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How can I book an experience?",
    answer:
      "Explore your favourite category, select an experience and follow the booking steps to complete your booking.",
  },
  {
    question: "Can I cancel or modify my booking?",
    answer:
      "Cancellation and modification options depend on the booking policy of the selected experience. Please check the details before confirming.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "You can choose from the available payment methods displayed during checkout to complete your booking securely.",
  },
  {
    question: "Where can I find my booking details?",
    answer:
      "You can find your booking information, ticket details and experience updates in the My Bookings section of your account.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can reach our support team through the contact form on this page. We'll be happy to help you.",
  },
];

const ContactFAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-evniva-cream px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
      {/* Round Gradient Effects */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#0b3437]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-[#ff5a36]/10 blur-[100px]" />

      <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#0b3437]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />

            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
              Frequently Asked Questions
            </span>

            <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />
          </div>

          <h2 className="font-display text-2xl leading-tight text-evniva-dark sm:text-3xl lg:text-4xl">
            Everything You Need to Know{" "}
            <span className="italic text-evniva-coral">about EVNIVA.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-evniva-dark/60 sm:text-sm">
            Find answers to common questions about booking and enjoying your
            favourite experiences.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="mx-auto max-w-4xl space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                  isOpen
                    ? "border-evniva-coral/40 bg-[#fffdf8] shadow-sm"
                    : "border-evniva-dark/10 bg-[#fffdf8]/90 hover:border-evniva-dark/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 px-5 py-4 text-left sm:px-6"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-display text-base text-evniva-coral/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-xs font-semibold text-evniva-dark sm:text-sm">
                      {faq.question}
                    </span>
                  </div>

                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-evniva-coral text-white"
                        : "bg-evniva-dark/[0.06] text-evniva-dark/60"
                    }`}
                  >
                    <ChevronDown size={14} />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-4 sm:px-6 sm:pl-[4.5rem]">
                    <div className="border-t border-evniva-dark/10 pt-3">
                      <p className="max-w-2xl text-xs leading-6 text-evniva-dark/60">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactFAQ;
