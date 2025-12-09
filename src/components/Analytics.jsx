import React from "react";
import { motion as m } from "framer-motion";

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

export default function Analytics() {
  return (
    <section
      id="analytics"
      className="scroll-mt-24 flex justify-center px-4 pb-20 pt-2"
    >
      <m.div
        className="w-full max-w-6xl rounded-3xl bg-white/80 px-6 py-8 shadow-[0_26px_70px_rgba(15,23,42,0.12)] md:px-10 md:py-10"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.1fr)] items-center">
          {/* LEFT – copy + metrics */}
          <div className="space-y-5">
            <m.div variants={item}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-600">
                LIVE ANALYTICS
              </p>
              <h2 className="mt-2 text-[24px] font-semibold text-neutral-900 md:text-[28px]">
                See your entire money story on a single, calm screen.
              </h2>
            </m.div>

            <m.p
              variants={item}
              className="max-w-md text-[13px] leading-relaxed text-neutral-500"
            >
              No more Excel chaos. FinGen pulls transactions, highlights trends,
              and explains what changed this week in plain language — not
              finance jargon.
            </m.p>

            <div className="grid max-w-md grid-cols-2 gap-4 text-[12px]">
              <m.div
                variants={item}
                className="rounded-2xl bg-neutral-900 text-neutral-50 px-4 py-3 shadow-[0_12px_30px_rgba(15,23,42,0.7)]"
              >
                <p className="text-[11px] text-neutral-400">Net savings rate</p>
                <p className="mt-1 text-[20px] font-semibold text-emerald-400">
                  18.4%
                </p>
                <p className="mt-1 text-[11px] text-neutral-400">
                  Up 4.2% vs last month
                </p>
              </m.div>
              <m.div
                variants={item}
                className="rounded-2xl border border-dashed border-emerald-200 bg-emerald-50/60 px-4 py-3"
              >
                <p className="text-[11px] text-emerald-700">
                  This week&apos;s focus
                </p>
                <p className="mt-1 text-[12px] font-medium text-emerald-900">
                  Trim food delivery by ₹1,200 to stay perfectly on track.
                </p>
              </m.div>
            </div>
          </div>

          {/* RIGHT – dashboard preview card */}
          <m.div variants={item} className="relative">
            <div className="pointer-events-none absolute -top-8 -left-6 h-32 w-32 rounded-full bg-emerald-500/15 blur-3xl" />
            <div className="rounded-2xl border border-neutral-200 bg-neutral-950 text-neutral-50 p-4 md:p-5 shadow-[0_22px_60px_rgba(15,23,42,0.75)]">
              {/* Top row: title + filters */}
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] text-neutral-400">Spending trend</p>
                  <p className="text-[13px] font-medium text-neutral-50">
                    Last 90 days
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <button className="rounded-full bg-neutral-800 px-3 py-1 text-neutral-100">
                    Monthly
                  </button>
                  <button className="rounded-full border border-neutral-700 px-3 py-1 text-neutral-400">
                    Weekly
                  </button>
                </div>
              </div>

              {/* Line chart mock */}
              <div className="mb-4 h-32 rounded-xl bg-neutral-900/80 px-3 py-3">
                <div className="flex h-full items-end gap-2">
                  {/* we fake a line/area chart with bars + blur */}
                  <div className="relative h-full flex-1">
                    <div className="absolute inset-x-0 bottom-0 h-[50%] rounded-t-full bg-linear-to-t from-emerald-500/70 via-emerald-400/50 to-transparent blur-sm" />
                    <div className="absolute bottom-[8%] left-[5%] h-[30%] w-0.5 rounded-full bg-emerald-300" />
                    <div className="absolute bottom-[18%] left-[25%] h-[45%] w-0.5 rounded-full bg-emerald-300" />
                    <div className="absolute bottom-[12%] left-[45%] h-[38%] w-0.5 rounded-full bg-emerald-300" />
                    <div className="absolute bottom-[25%] left-[65%] h-[60%] w-0.5 rounded-full bg-emerald-300" />
                    <div className="absolute bottom-[15%] left-[85%] h-[40%] w-0.5 rounded-full bg-emerald-300" />
                  </div>
                </div>
              </div>

              {/* Bottom row: breakdown + AI note */}
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-1 flex-wrap gap-3 text-[11px]">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="text-neutral-300">Essentials</span>
                    <span className="text-neutral-500">47%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-sky-400" />
                    <span className="text-neutral-300">Lifestyle</span>
                    <span className="text-neutral-500">28%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-violet-400" />
                    <span className="text-neutral-300">Investments</span>
                    <span className="text-neutral-500">25%</span>
                  </div>
                </div>
                <div className="rounded-xl bg-neutral-900 px-3 py-2 text-[11px] text-neutral-300">
                  <span className="text-emerald-400">AI tip: </span>
                  Your savings rate is healthy. Consider moving extra ₹3,000
                  into your investment bucket this month.
                </div>
              </div>
            </div>
          </m.div>
        </div>
      </m.div>
    </section>
  );
}
