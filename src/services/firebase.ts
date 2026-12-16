import { initializeApp, getApp, getApps } from "firebase/app";
import type { Analytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCcacivC5B8J11mEf9S3bbfqQp8ZsuRVGg",
  authDomain: "my-portfolio-d5edb.firebaseapp.com",
  databaseURL: "https://my-portfolio-d5edb-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "my-portfolio-d5edb",
  storageBucket: "my-portfolio-d5edb.firebasestorage.app",
  messagingSenderId: "931386512042",
  appId: "1:931386512042:web:5b33a47172839f5b22f6d3",
  measurementId: "G-GH6RJQD63M",
};

export const ANALYTICS_CONSENT_KEY = "portfolio_analytics_consent_v1";
export type AnalyticsConsentStatus = "granted" | "denied";

const GA_DISABLE_KEY = `ga-disable-${firebaseConfig.measurementId}`;

// Initialize Firebase App singleton
export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

let analyticsInstance: Analytics | null = null;
let analyticsPromise: Promise<Analytics | null> | null = null;

function setGaDisableFlag(disabled: boolean) {
  if (typeof window === "undefined") return;
  (window as unknown as Record<string, unknown>)[GA_DISABLE_KEY] = disabled;
}

/**
 * Reads the persisted analytics consent preference from localStorage.
 * Returns null when the visitor has not made a choice yet.
 */
export function getStoredAnalyticsConsent(): AnalyticsConsentStatus | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    if (value === "granted" || value === "denied") {
      return value;
    }
  } catch {
    // Ignore storage access errors (e.g. restricted browsing modes)
  }
  return null;
}

/**
 * Persists the visitor's analytics consent choice.
 */
export function setStoredAnalyticsConsent(status: AnalyticsConsentStatus): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, status);
  } catch {
    // Ignore storage access errors
  }
}

/**
 * Returns true only when the visitor has explicitly opted in to analytics.
 */
export function hasAnalyticsConsent(): boolean {
  return getStoredAnalyticsConsent() === "granted";
}

/**
 * Best-effort cleanup of first-party Google Analytics cookies (_ga, _ga_*)
 * when a visitor declines or revokes analytics consent.
 */
export function clearAnalyticsCookies(): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  const cookieNames = document.cookie
    .split(";")
    .map((entry) => entry.split("=")[0]?.trim())
    .filter((name): name is string => Boolean(name && (name === "_ga" || name.startsWith("_ga_"))));

  if (cookieNames.length === 0) return;

  const hostname = window.location.hostname;
  const hostParts = hostname.split(".");
  const domains: (string | null)[] = [null, hostname];

  if (hostParts.length >= 2) {
    domains.push(`.${hostname}`);
    const rootDomain = hostParts.slice(-2).join(".");
    if (rootDomain !== hostname) {
      domains.push(rootDomain, `.${rootDomain}`);
    }
  }

  for (const name of cookieNames) {
    for (const domain of domains) {
      const domainAttr = domain ? `; domain=${domain}` : "";
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}; SameSite=Lax`;
    }
  }
}

/**
 * Safely initializes Google Analytics only after explicit user consent
 * and browser support verification.
 * Dynamically imports firebase/analytics to allow code-splitting and guarantee
 * zero GA4 scripts or cookies load prior to opt-in.
 */
export async function initAnalytics(): Promise<Analytics | null> {
  if (!hasAnalyticsConsent()) return null;
  if (analyticsInstance) return analyticsInstance;

  if (!analyticsPromise) {
    analyticsPromise = (async () => {
      try {
        setGaDisableFlag(false);
        const { getAnalytics, isSupported, setAnalyticsCollectionEnabled, setConsent } =
          await import("firebase/analytics");
        const supported = await isSupported();
        if (supported && typeof window !== "undefined") {
          analyticsInstance = getAnalytics(app);

          setConsent({
            analytics_storage: "granted",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
          });

          // Disable analytics in dev (npm run dev), enable in preview/production build
          const isDev = import.meta.env.DEV;
          setAnalyticsCollectionEnabled(analyticsInstance, !isDev);

          if (isDev) {
            console.log("[Google Analytics] Consent granted, collection disabled in development mode.");
          }

          return analyticsInstance;
        }
      } catch (err) {
        console.warn("Google Analytics is not supported in this environment:", err);
      }
      analyticsPromise = null;
      return null;
    })();
  }

  return analyticsPromise;
}

/**
 * Persists and applies a visitor's analytics consent choice immediately.
 */
export async function applyAnalyticsConsent(status: AnalyticsConsentStatus): Promise<void> {
  setStoredAnalyticsConsent(status);

  if (status === "granted") {
    setGaDisableFlag(false);
    const analytics = await initAnalytics();
    if (analytics) {
      const { setAnalyticsCollectionEnabled, setConsent } = await import("firebase/analytics");
      setConsent({
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      setAnalyticsCollectionEnabled(analytics, !import.meta.env.DEV);

      const currentSection = window.location.hash.replace(/^#/, "") || "home";
      await logSectionView(currentSection);
    }
    return;
  }

  // Consent denied or revoked
  setGaDisableFlag(true);
  if (analyticsInstance) {
    try {
      const { setAnalyticsCollectionEnabled, setConsent } = await import("firebase/analytics");
      setConsent({
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      setAnalyticsCollectionEnabled(analyticsInstance, false);
    } catch (err) {
      console.warn("Failed to update Google Analytics consent state:", err);
    }
  }
  clearAnalyticsCookies();
}

/**
 * Helper to log custom Google Analytics events dynamically.
 * Short-circuits cleanly if the user has not opted in.
 */
export async function logAnalyticsEvent(eventName: string, eventParams?: Record<string, unknown>) {
  if (!hasAnalyticsConsent()) return;

  const analytics = await initAnalytics();
  if (analytics) {
    const { logEvent } = await import("firebase/analytics");
    logEvent(analytics, eventName, eventParams);
  }
}

/**
 * Log a section view event when the user navigates or scrolls to a portfolio section.
 */
export async function logSectionView(sectionId: string) {
  await logAnalyticsEvent("page_view", {
    page_title: sectionId.charAt(0).toUpperCase() + sectionId.slice(1),
    page_location: `${window.location.origin}/#${sectionId}`,
    page_path: `/#${sectionId}`,
  });
  await logAnalyticsEvent("section_view", {
    section_id: sectionId,
  });
}

/**
 * Log when a user clicks on a project link (Live Demo or GitHub).
 */
export async function logProjectClick(projectName: string, linkType: "demo" | "github") {
  await logAnalyticsEvent("project_click", {
    project_name: projectName,
    link_type: linkType,
  });
}

/**
 * Log when a user interacts with your Resume / CV.
 */
export async function logResumeClick(actionType: "view" | "download" = "view") {
  await logAnalyticsEvent("resume_action", {
    action_type: actionType,
  });
}

/**
 * Log when a user clicks a social media profile link.
 */
export async function logSocialClick(platform: string) {
  await logAnalyticsEvent("social_click", {
    platform,
  });
}

/**
 * Log contact form interactions.
 */
export async function logContactSubmit(status: "success" | "error") {
  await logAnalyticsEvent("contact_submit", {
    submission_status: status,
  });
}
