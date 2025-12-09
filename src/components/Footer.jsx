import React from "react";

export default function Footer() {
  return (
    <footer className="scroll-mt-24 mt-4 border-t border-neutral-200 bg-[#f5f7f6]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 md:flex-row md:justify-between">
        {/* Left: brand + short text */}
        <div className="max-w-sm space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-3 py-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.35)]">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[14px]">
              ƒ
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
                FinGen
              </span>
              <span className="text-[11px] text-neutral-300">
                AI Finance Copilot
              </span>
            </div>
          </div>
          <p className="text-[12px] leading-relaxed text-neutral-500">
            FinGen helps freelancers, founders and small teams see where every
            rupee goes — and what to do next.
          </p>
        </div>

        {/* Right: link columns */}
        <div className="grid flex-1 grid-cols-2 gap-6 text-[12px] md:grid-cols-3 md:justify-items-end">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Product
            </p>
            <ul className="space-y-1 text-neutral-600">
              <li>
                <a href="#dashboard" className="hover:text-neutral-900">
                  Overview
                </a>
              </li>
              <li>
                <a href="#insights" className="hover:text-neutral-900">
                  AI toolkit
                </a>
              </li>
              <li>
                <a href="#analytics" className="hover:text-neutral-900">
                  Analytics
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-neutral-900">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Company
            </p>
            <ul className="space-y-1 text-neutral-600">
              <li>
                <button className="cursor-default text-neutral-500">
                  About (coming soon)
                </button>
              </li>
              <li>
                <button className="cursor-default text-neutral-500">
                  Blog (coming soon)
                </button>
              </li>
              <li>
                <a href="#faq" className="hover:text-neutral-900">
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@fingen.app"
                  className="hover:text-neutral-900"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Legal
            </p>
            <ul className="space-y-1 text-neutral-600">
              <li>
                <button className="cursor-default text-neutral-500">
                  Privacy
                </button>
              </li>
              <li>
                <button className="cursor-default text-neutral-500">
                  Terms
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-neutral-200">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-[11px] text-neutral-500 md:flex-row">
          <p>© {new Date().getFullYear()} FinGen. All rights reserved.</p>
          <p className="text-neutral-400">
            Made for portfolios, freelancers &amp; tiny teams.
          </p>
        </div>
      </div>
    </footer>
  );
}
