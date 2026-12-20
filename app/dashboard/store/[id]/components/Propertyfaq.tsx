
"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How can I contact the property owner?",
    answer:
      "You can contact the property owner directly using the contact or chat option available on this property listing. You can ask questions and arrange a property visit.",
  },
  {
    question: "Can I visit the property before renting it?",
    answer:
      "Yes. You can connect with the owner and request a property visit before making any rental decision. We recommend checking the property's condition and suitability in person.",
  },
  {
    question: "Is the listed rental price negotiable?",
    answer:
      "Rental terms depend on the property owner. You can discuss the monthly rent, security deposit, and other terms directly with the owner.",
  },
  {
    question: "What is included in the property size?",
    answer:
      "The listed size represents the property size provided by the owner. Contact the owner to confirm the usable area, layout, and exact measurements.",
  },
  {
    question: "Are there any additional charges?",
    answer:
      "Additional charges such as maintenance, electricity, water, or security deposits may apply. Please confirm all applicable charges with the owner before finalizing the agreement.",
  },
  {
    question: "How do I know if this property is suitable for my business?",
    answer:
      "Consider the property size, location, nearby businesses, accessibility, and your target customers. You can also explore similar properties nearby to compare available options.",
  },
];

export default function PropertyFAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="mt-12 border-t border-gray-200 pt-10 dark:border-zinc-800">
      {/* HEADER */}
      <div className="mb-7">
        <div className="mb-3 flex items-center gap-2 text-gray-500">
          <HelpCircle size={18} />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Help & Support
          </span>
        </div>

        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
          Frequently asked questions
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Everything you need to know before renting this commercial property.
        </p>
      </div>

      {/* FAQ LIST */}
      <div className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-zinc-800 dark:border-zinc-800">
        {faqs.map((faq, index) => {
          const isOpen = activeIndex === index;

          return (
            <div key={faq.question} className="py-1">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(isOpen ? null : index)
                }
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-5 py-5 text-left"
              >
                <span className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">
                  {faq.question}
                </span>

                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-100 transition-transform duration-300 dark:bg-zinc-800 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  <ChevronDown
                    size={17}
                    className="text-gray-600 dark:text-gray-300"
                  />
                </span>
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-3xl pb-5 pr-8 text-sm leading-7 text-gray-500 dark:text-zinc-400">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FOOTER */}
      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500">
          Still have questions about this property?
        </p>

        <span className="text-sm font-semibold text-gray-900 dark:text-white">
          Contact the property owner
        </span>
      </div>
    </section>
  );
}
