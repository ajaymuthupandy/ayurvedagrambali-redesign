import type Lenis from "lenis";

/* Shared smooth-scroll state, so menu clicks land exactly on a section. */
export const scrollState: { lenis: Lenis | null; navigating: boolean } = { lenis: null, navigating: false };

export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  scrollState.navigating = true;
  window.dispatchEvent(new CustomEvent("nav-start"));
  const done = () => window.setTimeout(() => { scrollState.navigating = false; }, 120);
  // land the section's top right under the sticky header (the hero sits at the very top)
  const offset = id === "home" ? 0 : parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 0;
  const y = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - offset;
  if (scrollState.lenis) scrollState.lenis.scrollTo(y, { duration: 1.3, force: true, onComplete: done });
  else { window.scrollTo({ top: y, behavior: "smooth" }); window.setTimeout(done, 900); }
  history.replaceState(null, "", id === "home" ? "/" : `#${id}`);
}
