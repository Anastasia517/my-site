import { useEffect, useState } from "react";
import { Header } from "../components/header/Header";
import { Hero } from "../components/hero/Hero";
import { About } from "../components/about/About";
import { Organizers } from "../components/organizers/Organizers";
import { Projects } from "../components/projects/Projects";
import { Terms } from "../components/terms/Terms";
import { Registration } from "../components/registration/Registration";
import { Venue } from "../components/venue/Venue";
import { Footer } from "../components/footer/Footer";
import { RegistrationModal } from "../modules/registrationForm/components/RegistrationModal";
import "./App.css";

export const App = () => {
  const [regOpen, setRegOpen] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const elements = Array.from(
      document.querySelectorAll(
        ".about-stat-card, .about-info-card, .lecturer-card, .moderator-card, .sponsor-card, .project-card, .terms-card, .terms-info-card, .terms-alert, .map-card, .section-head, .about-reference-copy"
      )
    );
    if (!elements.length) return undefined;

    elements.forEach((el) => el.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const openRegistration = () => setRegOpen(true);

  return (
    <div className="landing">
      <Header onOpenRegistration={openRegistration} />

      <main id="top">
        <Hero onOpenRegistration={openRegistration} />
        <About />
        <Organizers />
        <Projects />
        <Terms onOpenRegistration={openRegistration} />
        <Registration onOpenRegistration={openRegistration} />
        <Venue />
      </main>

      <Footer onOpenRegistration={openRegistration} />
      {regOpen && <RegistrationModal onClose={() => setRegOpen(false)} />}
    </div>
  );
};
