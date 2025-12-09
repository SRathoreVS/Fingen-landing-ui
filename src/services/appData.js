export function getAiTools() {
  return [
    {
      label: "AI Spending Analyzer",
      description:
        "Automatically groups your transactions into clear categories so you instantly see where money leaks are happening.",
      badge: "Pattern detection",
    },
    {
      label: "Cashflow Forecasts",
      description:
        "Projects your next 30–90 days of balance based on past behaviour, subscriptions, and upcoming recurring bills.",
      badge: "Future view",
    },
    {
      label: "Smart Alerts & Nudges",
      description:
        "Gently warns you when you drift off-budget and suggests realistic adjustments you can actually stick with.",
      badge: "Real-time nudges",
    },
  ];
}

export function getPlans() {
  return [
    {
      name: "Starter",
      priceMonthly: "0",
      priceYearly: "0",
      tagline: "For individuals just getting clarity on their money.",
      popular: false,
      features: [
        "Connect 1 bank or card account",
        "90 days of spending history",
        "Weekly AI spending summary",
        "Basic category breakdowns",
      ],
    },
    {
      name: "Pro",
      priceMonthly: "399",
      priceYearly: "3,999",
      tagline: "For freelancers and solo founders who want control.",
      popular: true,
      features: [
        "Connect up to 5 accounts",
        "24 months of history",
        "Daily AI check-ins in plain language",
        "Cashflow forecasts up to 90 days",
        "Smart alerts for overspending & bills",
      ],
    },
    {
      name: "Teams",
      priceMonthly: "899",
      priceYearly: "8,999",
      tagline: "For small teams tracking runway and burn.",
      popular: false,
      features: [
        "Unlimited connected accounts",
        "Shared dashboards for up to 5 members",
        "Export-ready reports for investors",
        "Priority support & onboarding",
      ],
    },
  ];
}

export function getTestimonials() {
  return [
    {
      name: "Rohit Verma",
      role: "Freelance product designer",
      quote:
        "Before FinGen I was guessing where my money went. Now I get a clear weekly summary in plain language. It feels like a calm finance buddy.",
      tag: "Solo creator",
    },
    {
      name: "Ananya Singh",
      role: "Founder, D2C skincare brand",
      quote:
        "We used to live in spreadsheets. FinGen shows our burn, runway and major cost spikes in one view. It’s the only dashboard I actually open daily.",
      tag: "Founder",
    },
    {
      name: "The PixelStack team",
      role: "3-person dev studio",
      quote:
        "The AI alerts are scarily accurate. A single nudge about SaaS tools saved us more than the entire yearly subscription.",
      tag: "Small team",
    },
  ];
}

export function getFaqs() {
  return [
    {
      q: "Is my financial data safe?",
      a: "Absolutely. We use bank-level encryption and never store your credentials. You can revoke access at any time.",
    },
    {
      q: "Which banks does FinGen support?",
      a: "Major Indian banks including Axis, HDFC, ICICI, SBI along with many Neo-banks and wallets. UPI support is coming soon.",
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. Cancel in a click — you’ll still have access until the end of your billing period. No lock-in contracts.",
    },
    {
      q: "Will FinGen charge me automatically?",
      a: "We remind you before any billing change. Transparent pricing, no surprises.",
    },
    {
      q: "Does using FinGen affect my credit score?",
      a: "No. We only read spending data to help you understand behaviour — we never perform credit checks or share data.",
    },
  ];
}
