import { useScrollBackground } from "./hooks/useScrollBackground";
import CursorGlow from "./components/CursorGlow";
import SideNav from "./components/SideNav";
import Nav from "./components/Nav";
import ScrollProgress from "./components/ScrollProgress";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import WorkSection from "./components/WorkSection";
import ProcessSection from "./components/ProcessSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import MarqueeBanner from "./components/MarqueeBanner";

const scrollSections = [
  { id: "hero", color: "#080808" },
  { id: "about", color: "#0a0a18" },
  { id: "work", color: "#080808" },
  { id: "finpulse", color: "#0d0818" },
  { id: "novabrand", color: "#180e00" },
  { id: "orbitcms", color: "#001208" },
  { id: "process", color: "#0a0a12" },
  { id: "contact", color: "#080810" },
];

export default function App() {
  const bgColor = useScrollBackground(scrollSections);

  return (
    <div
      className="min-h-screen relative text-white antialiased"
      style={{
        backgroundColor: bgColor,
        transition: "background-color 0.1s ease",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Navigation */}
      <Nav />

      {/* Cursor glow */}
      <CursorGlow />

      {/* Side navigation dots */}
      <SideNav />

      {/* Subtle noise texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />

      {/* Main content */}
      <main className="relative z-10">
        {/* Hero */}
        <HeroSection />

        {/* Marquee */}
        <MarqueeBanner direction={1} />

        {/* About */}
        <AboutSection />

        {/* Marquee reverse */}
        <MarqueeBanner direction={-1} />

        {/* Work / Case Studies */}
        <WorkSection />

        {/* Process */}
        <ProcessSection />

        {/* Contact */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
