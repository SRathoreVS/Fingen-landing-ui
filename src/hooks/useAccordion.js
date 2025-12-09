import { useState } from "react";

export function useAccordion(initialIndex = null) {
  const [openIndex, setOpenIndex] = useState(initialIndex);

  function toggle(index) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  function isOpen(index) {
    return openIndex === index;
  }

  return {
    openIndex,
    toggle,
    isOpen,
  };
}
