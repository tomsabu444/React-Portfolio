export const NAVIGATE_EVENT = "portfolio:navigate";

export function normalizePathname(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function isResumePath(pathname: string): boolean {
  return normalizePathname(pathname) === "/resume";
}

export function navigateTo(path: string): void {
  if (typeof window === "undefined") return;
  const target = normalizePathname(path);
  if (normalizePathname(window.location.pathname) !== target) {
    window.history.pushState({}, "", target);
  }
  window.scrollTo({ top: 0, behavior: "instant" });
  window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT, { detail: { path: target } }));
}
