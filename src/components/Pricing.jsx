import React from "react";
import { motion as m } from "framer-motion";
import { useBillingCycle } from "../hooks/useBillingCycle";
import { getPlans } from "../services/appData";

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

export default function Pricing() {
  const { billing, isMonthly, isYearly, setMonthly, setYearly } =
    useBillingCycle();
  const plans = getPlans();

  return (
    <section id="pricing" className="flex justify-center px-4 pb-24 pt-4">
      <m.div
        className="w-full max-w-6xl"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <m.div variants={item}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-600">
              PRICING
            </p>
            <h2 className="mt-2 text-[24px] font-semibold text-neutral-900 md:text-[28px]">
              Simple plans for every money journey.
            </h2>
            <p className="mt-2 max-w-md text-[13px] leading-relaxed text-neutral-500">
              Start free, upgrade when you&apos;re ready. No lock-ins, no hidden
              fees — just clear visibility into your finances.
            </p>
          </m.div>

          {/* Billing toggle */}
          <m.div
            variants={item}
            className="flex items-center gap-3 text-[12px] text-neutral-500"
          >
            <span
              className={`cursor-pointer ${
                isMonthly ? "text-neutral-900 font-medium" : ""
              }`}
              onClick={setMonthly}
            >
              Monthly
            </span>
            <div className="h-px w-6 bg-neutral-300" />
            <span
              className={`cursor-pointer flex items-center gap-1 ${
                isYearly ? "text-neutral-900 font-medium" : ""
              }`}
              onClick={setYearly}
            >
              Yearly
            </span>
          </m.div>
        </div>

        {/* Plans */}
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((plan) => {
            const isPopular = plan.popular;
            const price =
              billing === "monthly" ? plan.priceMonthly : plan.priceYearly;
            const suffix = billing === "monthly" ? "/mo" : "/yr";

            return (
              <m.div
                key={plan.name}
                variants={item}
                className={`relative flex flex-col rounded-2xl border bg-white p-5 md:p-6 transition-all shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)] ${
                  isPopular
                    ? "border-emerald-400 bg-emerald-50/60"
                    : "border-neutral-200"
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3 right-4 rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_10px_25px_rgba(16,185,129,0.6)]">
                    Most popular
                  </div>
                )}

                <h3 className="text-[15px] font-semibold text-neutral-900">
                  {plan.name}
                </h3>
                <p className="mt-1 text-[12px] text-neutral-500">
                  {plan.tagline}
                </p>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-[24px] font-semibold text-neutral-900">
                    ₹{price}
                  </span>
                  <span className="text-[11px] text-neutral-500">
                    {plan.name === "Starter" ? "forever" : suffix}
                  </span>
                </div>

                <ul className="mt-4 flex-1 space-y-2 text-[12px] text-neutral-600">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`mt-5 w-full rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${
                    isPopular
                      ? "bg-neutral-900 text-white hover:bg-black"
                      : "bg-neutral-900 text-white hover:bg-black"
                  }`}
                >
                  {plan.name === "Starter"
                    ? "Get started free"
                    : "Start 14-day trial"}
                </button>
              </m.div>
            );
          })}
        </div>
      </m.div>
    </section>
  );
}
