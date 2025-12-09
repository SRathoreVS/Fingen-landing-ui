import { useState } from "react";

export function useBillingCycle(initial = "monthly") {
  const [billing, setBilling] = useState(initial);

  const isMonthly = billing === "monthly";
  const isYearly = billing === "yearly";

  function setMonthly() {
    setBilling("monthly");
  }

  function setYearly() {
    setBilling("yearly");
  }

  return {
    billing,
    isMonthly,
    isYearly,
    setMonthly,
    setYearly,
  };
}
