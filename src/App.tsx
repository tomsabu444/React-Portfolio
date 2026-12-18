import { lazy, Suspense, useEffect, useState } from "react";
import Layout from "@/layout/Layout";
import HomePage from "@/pages/HomePage";
import LazySection from "@/components/ui/LazySection";
import Loading from "@/components/ui/Loading";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import PrivacyModal from "@/components/PrivacyModal";
import { ConsentProvider } from "@/context/ConsentContext";
import { isResumePath, NAVIGATE_EVENT } from "@/lib/navigation";

const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ExperiencePage = lazy(() => import("@/pages/ExperiencePage"));
const SkillsPage = lazy(() => import("@/pages/SkillsPage"));
const ProjectsPage = lazy(() => import("@/pages/ProjectsPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const ResumePage = lazy(() => import("@/pages/ResumePage"));

function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  useEffect(() => {
    const syncPath = () => setPathname(window.location.pathname);

    window.addEventListener("popstate", syncPath);
    window.addEventListener(NAVIGATE_EVENT, syncPath);
    return () => {
      window.removeEventListener("popstate", syncPath);
      window.removeEventListener(NAVIGATE_EVENT, syncPath);
    };
  }, []);

  const showResume = isResumePath(pathname);

  return (
    <ConsentProvider>
      {showResume ? (
        <Suspense fallback={<Loading />}>
          <ResumePage />
        </Suspense>
      ) : (
        <Layout>
          <HomePage />
          <LazySection id="about" minHeight="min-h-screen">
            <AboutPage />
          </LazySection>
          <LazySection id="experience" minHeight="min-h-[60vh]">
            <ExperiencePage />
          </LazySection>
          <LazySection id="skills" minHeight="min-h-[60vh]">
            <SkillsPage />
          </LazySection>
          <LazySection id="projects" minHeight="min-h-screen">
            <ProjectsPage />
          </LazySection>
          <LazySection id="contact" minHeight="min-h-[50vh]">
            <ContactPage />
          </LazySection>
        </Layout>
      )}
      <CookieConsentBanner />
      <PrivacyModal />
    </ConsentProvider>
  );
}

export default App;
