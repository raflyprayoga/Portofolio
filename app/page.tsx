import AboutSection from "../components/sections/About";
import AchievementsSection from "../components/sections/Achievements";
import ContactSection from "../components/sections/Contact";
import Footer from "../components/Footer";
import HomeSection from "../components/sections/Home";
import Navbar from "../components/Navbar";
import PortraitTransition from "../components/PortraitTransition";
import PortfolioIntro from "../components/PortfolioIntro";
import ProjectsSection from "../components/sections/Projects";
import SectionReveal from "../components/SectionReveal";
import SkillsSection from "../components/sections/Skills";

export default function Home() {
  return (
    <main className="portfolio-page">
      <PortfolioIntro />
      <div className="home-panel">
        <div className="navigation-space">
          <Navbar />
        </div>
        <HomeSection />
      </div>
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <AchievementsSection />
      <ContactSection />
      <Footer />
      <PortraitTransition />
      <SectionReveal />
    </main>
  );
}
