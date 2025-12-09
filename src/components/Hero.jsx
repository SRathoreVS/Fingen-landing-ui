import React from "react";
import { motion as m } from "framer-motion";

// parent variants for stagger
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
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.23, 0.62, 0.35, 0.99],
    },
  },
};

const card = {
  hidden: { opacity: 0, scale: 0.96, y: 18 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.23, 0.62, 0.35, 0.99],
      delay: 0.15,
    },
  },
};

export default function Hero() {
  return (
    <section
      id="dashboard"
      className="scroll-mt-24 mt-10 flex justify-center px-4 pb-20 pt-10"
    >
      <m.div
        className="w-full max-w-6xl rounded-3xl bg-neutral-950 px-6 py-10 md:px-10 md:py-14 shadow-[0_32px_80px_rgba(0,0,0,0.55)]"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          {/* LEFT: Text */}
          <div>
            <m.p
              variants={item}
              className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400"
            >
              AI-POWERED FINANCE
            </m.p>

            <m.h1
              variants={item}
              className="text-3xl font-semibold leading-tight text-neutral-50 md:text-4xl lg:text-5xl"
            >
              Turn your raw transactions into{" "}
              <span className="text-emerald-400">actionable insights.</span>
            </m.h1>

            <m.p
              variants={item}
              className="mt-4 max-w-md text-sm text-neutral-400 md:text-base"
            >
              FinGen connects to your accounts, analyzes every rupee you spend,
              and surfaces clear daily guidance on saving, budgeting, and
              upcoming risks.
            </m.p>

            {/* CTA row */}
            <m.div
              variants={item}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <button className="rounded-full bg-emerald-400 px-6 py-2 text-sm font-semibold text-neutral-950 shadow-[0_10px_30px_rgba(16,185,129,0.45)] transition-colors hover:bg-emerald-300">
                Start 14-day free trial
              </button>
              <button className="rounded-full border border-neutral-700 px-5 py-2 text-sm font-medium text-neutral-100 transition-colors hover:border-neutral-500 hover:bg-neutral-900">
                View live demo
              </button>
            </m.div>

            {/* Small trust row */}
            <m.div
              variants={item}
              className="mt-5 flex flex-wrap items-center gap-4 text-xs text-neutral-500"
            >
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                No credit card required
              </span>
              <span className="h-3 w-px bg-neutral-700" />
              <span>Built for freelancers &amp; founders</span>
            </m.div>
          </div>

          {/* RIGHT: Mock dashboard card */}
          <m.div className="relative" variants={card}>
            <div className="pointer-events-none absolute -top-10 -right-6 h-32 w-32 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/80 p-4 shadow-[0_18px_45px_rgba(0,0,0,0.7)] md:p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-400">
                  Monthly overview
                </span>
                <span className="rounded-full bg-neutral-800 px-3 py-1 text-[11px] text-neutral-200">
                  AI summary
                </span>
              </div>

              {/* Fake chart bars */}
              <div className="mb-5 flex h-28 items-end gap-2">
                <div className="w-3 flex-1 rounded-full bg-neutral-800">
                  <div className="h-[45%] w-full rounded-full bg-emerald-400" />
                </div>
                <div className="w-3 flex-1 rounded-full bg-neutral-800">
                  <div className="h-[70%] w-full rounded-full bg-emerald-400" />
                </div>
                <div className="w-3 flex-1 rounded-full bg-neutral-800">
                  <div className="h-[35%] w-full rounded-full bg-emerald-400" />
                </div>
                <div className="w-3 flex-1 rounded-full bg-neutral-800">
                  <div className="h-[90%] w-full rounded-full bg-emerald-400" />
                </div>
              </div>

              {/* AI insight card */}
              <div className="flex gap-3 rounded-xl border border-neutral-800 bg-neutral-900 p-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-sm text-emerald-300">
                  ✦
                </div>
                <div>
                  <p className="mb-1 text-xs font-medium text-neutral-100">
                    This week&apos;s pattern
                  </p>
                  <p className="text-[11px] text-neutral-400">
                    Dining and cabs are 26% above your usual. Reduce by ₹1,800
                    to stay on track for your monthly savings goal.
                  </p>
                </div>
              </div>
            </div>
          </m.div>
        </div>
      </m.div>
    </section>
  );
}
