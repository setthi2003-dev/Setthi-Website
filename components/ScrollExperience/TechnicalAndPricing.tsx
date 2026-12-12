"use client";

import React, { useState } from "react";
import Link from "next/link";

interface TechnicalAndPricingProps {
  onOpenWaitlist: () => void;
}

export default function TechnicalAndPricing({ onOpenWaitlist }: TechnicalAndPricingProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "How does Chat With Your Money get exact numbers?",
      a: "Setthi connects directly to your statement data. Rather than guessing or hallucinating, it calculates exact rupee numbers and dates from your transactions and explains them in plain, clear language.",
    },
    {
      q: "Can Setthi move my money or make payments?",
      a: "Never. Setthi can never touch, move, or make payments with your money. It is only an assistant that helps you understand your spending and answer your questions.",
    },
    {
      q: "Does Setthi train AI on my personal spending?",
      a: "No, never. Your financial records are private to you. We never sell your personal information or use your messages to train public AI models.",
    },
    {
      q: "How is Safe to Spend different from my bank balance?",
      a: "Your bank balance tells you what is in your account today, but it forgets that rent, electricity, or subscriptions are due next week. Setthi puts aside money for your upcoming bills first, so you know exactly what is safe to spend on food or fun without stress.",
    },
    {
      q: "Is Setthi really 100% free?",
      a: "Yes. Every feature is free to use, and there is no paid tier.",
    },
  ];

  return (
    <section id="details" className="relative w-full bg-[#000000] text-[#EDEDED] pt-24 pb-28 sm:pt-32 sm:pb-36 border-t border-white/[0.08]">
      <div className="w-full max-w-[1100px] mx-auto px-5 sm:px-8 space-y-24 sm:space-y-32">

        {/* ========================================================= */}
        {/* WEB PILOT NUMBERS + FREE: the numbers are the design, no cards */}
        {/* ========================================================= */}
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A8F98] mb-5 sm:mb-6">
            Web pilot
          </p>
          <h2 className="text-3xl sm:text-5xl font-medium text-white tracking-tight leading-[1.1] max-w-3xl text-balance">
            972 people tried it on the web. Half of them came back every day.
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#8A8F98] max-w-xl leading-relaxed text-pretty">
            Now we are building the mobile app, with the same plain-English answers.
          </p>

          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 border-t border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            <div className="py-7 sm:py-9 sm:pr-10">
              <p className="text-5xl sm:text-6xl font-medium text-white tracking-tight">972</p>
              <p className="mt-2 text-sm text-[#8A8F98]">people in the web pilot</p>
            </div>
            <div className="py-7 sm:py-9 sm:px-10">
              <p className="text-5xl sm:text-6xl font-medium text-emerald-400 tracking-tight">51%</p>
              <p className="mt-2 text-sm text-[#8A8F98]">used it every day (about 496 people)</p>
            </div>
            <div className="py-7 sm:py-9 sm:pl-10">
              <p className="text-5xl sm:text-6xl font-medium text-white tracking-tight">₹0</p>
              <p className="mt-2 text-sm text-[#8A8F98]">to use. Every feature is free, with no paid tier.</p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* FAQ: ruled list instead of boxed accordions */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-12">
          <h2 className="text-3xl sm:text-4xl font-medium text-white tracking-tight">
            Questions
          </h2>

          <div className="border-t border-white/10">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start justify-between gap-6 text-left py-5 sm:py-6 text-base sm:text-lg text-white hover:text-zinc-300 transition-colors cursor-pointer"
                  >
                    <span className="text-balance">{faq.q}</span>
                    <span
                      className={`text-[#8A8F98] text-xl leading-none mt-0.5 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-6 -mt-1 text-sm sm:text-base text-[#8A8F98] leading-relaxed max-w-xl text-pretty">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* FINAL CTA: one ask, same label as the hero, honest claims */}
        {/* ========================================================= */}
        <div className="pt-16 sm:pt-24 border-t border-white/10">
          <h2 className="text-4xl sm:text-6xl font-medium text-white tracking-tight leading-[1.05] max-w-3xl text-balance">
            Know what&apos;s safe to spend before you spend it.
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#8A8F98] max-w-md leading-relaxed text-pretty">
            The mobile app is coming to iOS and Android. It&apos;s free.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              type="button"
              onClick={onOpenWaitlist}
              className="inline-flex items-center justify-center gap-2 h-11 px-7 rounded-full bg-white text-black hover:bg-zinc-200 text-sm font-semibold tracking-tight active:scale-[0.98] transition-all duration-300 cursor-pointer"
            >
              <span>Join waitlist</span>
              <span className="font-mono">→</span>
            </button>
            <Link
              href="/legal"
              className="text-sm text-[#8A8F98] hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/60 transition-colors"
            >
              Privacy and legal
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
