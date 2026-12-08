import { Header, Hero, Marquee } from "./components/TopSection";
import {
  AboutSection,
  PartnershipSection,
  ServicesSection,
  StatsSection,
} from "./components/AboutSections";
import {
  ContactSection,
  Footer,
  ProcessSection,
  WorkSection,
} from "./components/WorkContactSections";

function App() {
  return (
    <div className="scroll-smooth overflow-x-hidden bg-cream font-sans text-ink antialiased">
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <PartnershipSection />
        <AboutSection />
        <ServicesSection />
        <StatsSection />
        <WorkSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;