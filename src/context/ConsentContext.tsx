import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  applyAnalyticsConsent,
  getStoredAnalyticsConsent,
  initAnalytics,
  setStoredAnalyticsConsent,
  type AnalyticsConsentStatus,
} from "@/services/firebase";
import { ConsentContext } from "@/context/consent-context";

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<AnalyticsConsentStatus | null>(() =>
    getStoredAnalyticsConsent()
  );
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  const isAnalyticsEnabled = consent !== "denied";
  const isNoticeVisible = consent === null;

  // Initialize analytics on mount by default unless the visitor opted out
  useEffect(() => {
    if (isAnalyticsEnabled) {
      void initAnalytics();
    }
  }, [isAnalyticsEnabled]);

  const dismissNotice = useCallback(() => {
    setConsent((prev) => {
      if (prev === "denied") return prev;
      setStoredAnalyticsConsent("granted");
      return "granted";
    });
  }, []);

  const acceptConsent = useCallback(() => {
    setConsent("granted");
    void applyAnalyticsConsent("granted");
  }, []);

  const declineConsent = useCallback(() => {
    setConsent("denied");
    void applyAnalyticsConsent("denied");
  }, []);

  const openPrivacyModal = useCallback(() => {
    setIsPrivacyOpen(true);
  }, []);

  const closePrivacyModal = useCallback(() => {
    setIsPrivacyOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      consent,
      isAnalyticsEnabled,
      isNoticeVisible,
      isPrivacyOpen,
      dismissNotice,
      acceptConsent,
      declineConsent,
      openPrivacyModal,
      closePrivacyModal,
    }),
    [
      consent,
      isAnalyticsEnabled,
      isNoticeVisible,
      isPrivacyOpen,
      dismissNotice,
      acceptConsent,
      declineConsent,
      openPrivacyModal,
      closePrivacyModal,
    ]
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}
