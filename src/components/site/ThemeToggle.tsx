"use client";

import { Icon } from "@/components/ui/Icon";

export function ThemeToggle() {
  const change = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing can block saving. The colours still change for this visit.
    }
  };
  return (
    <button type="button" onClick={change} className="flex items-center gap-2 hover:text-on-photo">
      <Icon name="moon" className="size-4.5 dark:hidden" />
      <Icon name="sun" className="hidden size-4.5 dark:block" />
      <span className="dark:hidden">Dark mode</span>
      <span className="hidden dark:inline">Light mode</span>
    </button>
  );
}
