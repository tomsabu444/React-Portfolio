import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  applyAnalyticsConsent,
  getStoredAnalyticsConsent,
  initAnalytics,
  type AnalyticsConsentStatus,
} from "@/services/firebase";
import { ConsentContext } from "@/context/consent-context";

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<AnalyticsConsentStatus | null>(() =>
    getStoredAnalyticsConsent()
  );
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  // Initialize analytics on mount only if the visitor previously opted in
  useEffect(() => {
    if (consent === "granted") {
      void initAnalytics();
    }
  }, [consent]);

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
      isPrivacyOpen,
      acceptConsent,
      declineConsent,
      openPrivacyModal,
      closePrivacyModal,
    }),
    [consent, isPrivacyOpen, acceptConsent, declineConsent, openPrivacyModal, closePrivacyModal]
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}
