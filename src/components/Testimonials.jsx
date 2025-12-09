import React from "react";
import { motion as m } from "framer-motion";
import { getTestimonials } from "../services/appData";

const container = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.23, 0.62, 0.35, 0.99],
      when: "beforeChildren",
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.23, 0.62, 0.35, 0.99],
    },
  },
};

const testimonials = getTestimonials();

export default function Testimonials() {
  return (
    <section id="testimonials" className="flex justify-center px-4 pb-20 pt-4">
      <m.div
        className="w-full max-w-6xl"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <m.div
          variants={item}
          className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-600">
              TRUSTED BY HUMANS, NOT JUST CHARTS
            </p>
            <h2 className="mt-2 text-[24px] font-semibold text-neutral-900 md:text-[28px]">
              Built for people who actually hate budgeting.
            </h2>
          </div>
          <p className="max-w-md text-[13px] leading-relaxed text-neutral-500">
            Freelancers, founders and tiny teams use FinGen to make money
            decisions without drowning in finance dashboards.
          </p>
        </m.div>

        {/* Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <m.figure
              key={t.name}
              variants={item}
              className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.06)]"
            >
              <div className="mb-4">
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
                  {t.tag}
                </span>
                <p className="mt-3 text-[13px] leading-relaxed text-neutral-700">
                  “{t.quote}”
                </p>
              </div>
              <div className="mt-2 flex items-center justify-between text-[12px]">
                <div>
                  <p className="font-semibold text-neutral-900">{t.name}</p>
                  <p className="text-neutral-500">{t.role}</p>
                </div>
                <div className="flex items-center gap-0.5 text-[11px] text-amber-500">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </div>
              </div>
            </m.figure>
          ))}
        </div>
      </m.div>
    </section>
  );
}
