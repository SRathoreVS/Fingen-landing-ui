import React from "react";
import { motion as m } from "framer-motion";
import { getAiTools } from "../services/appData";

const tools = getAiTools();

const container = {
  hidden: { opacity: 0, y: 18 },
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

export default function AiTools() {
  return (
    <section
      id="insights"
      className="scroll-mt-24 flex justify-center px-4 pb-20 pt-2"
    >
      <m.div
        className="w-full max-w-6xl"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Section header */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <m.div variants={item}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-600">
              AI TOOLKIT
            </p>
            <h2 className="mt-2 text-[22px] font-semibold text-neutral-900 md:text-[26px]">
              Your everyday{" "}
              <span className="text-emerald-600">finance copilot</span>, not
              another spreadsheet.
            </h2>
          </m.div>

          <m.p
            variants={item}
            className="max-w-md text-[13px] leading-relaxed text-neutral-500"
          >
            FinGen runs in the background, quietly analysing your transactions
            and surfacing the 2–3 things that actually matter each week.
          </m.p>
        </div>

        {/* Cards grid */}
        <div className="grid gap-4 md:grid-cols-3">
          {tools.map((tool) => (
            <m.div
              key={tool.label}
              variants={item}
              className="
                group
                rounded-2xl
                bg-white
                border border-neutral-200
                p-4 md:p-5
                shadow-[0_10px_30px_rgba(15,23,42,0.06)]
                transition-all
                hover:-translate-y-2
                hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)]
                hover:border-emerald-100
              "
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-600">
                  {tool.badge}
                </span>
              </div>
              <h3 className="mb-2 text-[14px] font-semibold text-neutral-900">
                {tool.label}
              </h3>
              <p className="text-[12px] leading-relaxed text-neutral-500">
                {tool.description}
              </p>
            </m.div>
          ))}
        </div>
      </m.div>
    </section>
  );
}
