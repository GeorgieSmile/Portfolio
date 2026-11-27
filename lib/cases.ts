import type { NavLink } from "@/components/Nav";
import { work } from "@/data/profile";

// The work pages, in the overview's order: the nav on each one lists them all, and each ends with the
// previous and next
export const cases = work.map((w) => ({ href: w.href, label: w.navLabel }));

export function caseNav(current: string): NavLink[] {
  return [{ label: "Overview", href: "/" }, ...cases.map((c) => ({ ...c, current: c.href === current }))];
}

export function nextCase(current: string) {
  const i = cases.findIndex((c) => c.href === current);
  return i >= 0 && i < cases.length - 1 ? cases[i + 1] : undefined;
}

export function prevCase(current: string) {
  const i = cases.findIndex((c) => c.href === current);
  return i > 0 ? cases[i - 1] : undefined;
}
