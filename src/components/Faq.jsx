import React from "react";
import { motion as m, AnimatePresence } from "framer-motion";
import { useAccordion } from "../hooks/useAccordion";
import { getFaqs } from "../services/appData";

export default function Faq() {
  const { openIndex, toggle, isOpen } = useAccordion();
  const faqs = getFaqs();

  return (
    <section
      id="faq"
      className=" scroll-mt-24 flex justify-center px-4 pb-24 pt-4"
    >
      <m.div
        className="w-full max-w-4xl"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.23, 0.62, 0.35, 0.99] }}
      >
        <h2 className="mb-8 text-center text-[24px] font-semibold text-neutral-900 md:text-[28px]">
          Frequently asked questions
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const open = isOpen(idx);

            return (
              <div
                key={idx}
                className="cursor-pointer rounded-2xl border border-neutral-200 bg-white p-4 shadow-[0_4px_18px_rgba(15,23,42,0.05)] md:p-5"
                onClick={() => toggle(idx)}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[14px] font-medium text-neutral-900">
                    {faq.q}
                  </p>
                  <span
                    className={`text-[20px] transition-transform ${
                      open ? "rotate-45 text-emerald-600" : "text-neutral-400"
                    }`}
                  >
                    +
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {open && (
                    <m.p
                      key={`faq-${idx}`}
                      className="mt-3 text-[13px] leading-relaxed text-neutral-600"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{
                        duration: 0.3,
                        ease: [0.23, 0.62, 0.35, 0.99],
                      }}
                    >
                      {faq.a}
                    </m.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </m.div>
    </section>
  );
}
