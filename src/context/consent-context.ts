import { createContext, useContext } from "react";
import type { AnalyticsConsentStatus } from "@/services/firebase";

export interface ConsentContextValue {
  consent: AnalyticsConsentStatus | null;
  isAnalyticsEnabled: boolean;
  isNoticeVisible: boolean;
  isPrivacyOpen: boolean;
  dismissNotice: () => void;
  acceptConsent: () => void;
  declineConsent: () => void;
  openPrivacyModal: () => void;
  closePrivacyModal: () => void;
}

export const ConsentContext = createContext<ConsentContextValue | null>(null);

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent must be used within a ConsentProvider");
  }
  return ctx;
}
