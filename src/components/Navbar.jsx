import React from "react";

const links = [
  { label: "Dashboard", href: "#dashboard" },
  { label: "Insights", href: "#insights" },
  { label: "Automations", href: "#automations" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  return (
    <nav className="w-full flex justify-center pt-12">
      {/* Outer pill container */}
      <div
        className="
          flex items-center justify-between
          rounded-full
          bg-[#181818]
          px-5 md:px-8
          py-2.5
          shadow-[0_18px_40px_rgba(0,0,0,0.35)]
          max-w-5xl
          w-[92%]
        "
      >
        {/* Left logo circle */}
        <div
          className="
            flex items-center justify-center
            h-11 w-11 md:h-12 md:w-12
            rounded-full
            bg-white
            shadow-[0_6px_18px_rgba(0,0,0,0.25)]
            shrink-0
          "
        >
          {/* Replace with your SVG later if you want */}
          <span className="text-[18px] md:text-[20px] -rotate-12">🛰️</span>
        </div>

        {/* Center links */}
        <ul
          className="
            flex
            items-center
            justify-center
            gap-6 md:gap-10
            text-[13px] md:text-[14px]
            font-medium
            text-neutral-100
            flex-1
            mx-4 md:mx-8
          "
        >
          {links.map((item) => (
            <li key={item.href} className="flex">
              <button
                className="
                  relative
                  px-1
                  pb-0.5
                  outline-none
                  tracking-[0.02em]
                  hover:text-white
                  transition-colors
                  duration-150
hover:animate-[navRoll_0.65s_cubic-bezier(0.25,0.46,0.45,0.94)_1]
                "
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right email pill */}
        <div
          className="
            hidden sm:flex
            items-center justify-center
            rounded-full
            bg-white
            px-4 md:px-6
            py-1.5 md:py-2
            text-[12px] md:text-[13px]
            font-medium
            text-neutral-900
            shadow-[0_6px_18px_rgba(0,0,0,0.25)]
            shrink-0
          "
        >
          hello@fingen.app
        </div>
      </div>
    </nav>
  );
}
