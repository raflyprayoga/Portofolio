import AboutSection from "../components/sections/About";
import ContactSection from "../components/sections/Contact";
import Footer from "../components/Footer";
import HomeSection from "../components/sections/Home";
import Navbar from "../components/Navbar";
import PortraitTransition from "../components/PortraitTransition";
import ProjectsSection from "../components/sections/Projects";
import SkillsSection from "../components/sections/Skills";

export default function Home() {
  return (
    <main className="portfolio-page">
      <div className="home-panel">
        <div className="navigation-space">
          <Navbar />
        </div>
        <HomeSection />
      </div>
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
      <PortraitTransition />
    </main>
  );
}
