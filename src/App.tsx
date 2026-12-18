import { lazy } from "react";
import Layout from "@/layout/Layout";
import HomePage from "@/pages/HomePage";
import LazySection from "@/components/ui/LazySection";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import PrivacyModal from "@/components/PrivacyModal";
import ResumeModal from "@/components/ResumeModal";
import ResumeFab from "@/components/ResumeFab";
import { ConsentProvider } from "@/context/ConsentContext";

const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ExperiencePage = lazy(() => import("@/pages/ExperiencePage"));
const SkillsPage = lazy(() => import("@/pages/SkillsPage"));
const ProjectsPage = lazy(() => import("@/pages/ProjectsPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));

function App() {
  return (
    <ConsentProvider>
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
      <ResumeFab />
      <CookieConsentBanner />
      <PrivacyModal />
      <ResumeModal />
    </ConsentProvider>
  );
}

export default App;
