import { useEffect, useRef } from "react";
import { IconArrowRight } from "@tabler/icons-react";
import heroGifVideo from "../../assets/gif.MP4";
import { chips } from "./config/hero.config";

export const Hero = ({ onOpenRegistration }) => {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    let frame = 0;

    const updateParallax = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const offset = rect.top * -0.18;

      hero.style.setProperty("--hero-parallax", `${offset}px`);
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <section className="hero section-dark" ref={heroRef}>
      <video
        className="hero-video-bg"
        src={heroGifVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className="hero-copy">
        <p className="eyebrow">Bioinformatics + AI + Precision Medicine</p>
        <h1>
          <span className="hero-title-main">Hackatomics</span>
          <span className="hero-title-year">
            2026
            <span className="hero-title-date">10-14 октября</span>
          </span>
        </h1>
        <p className="lead">72 часа, чтобы создать решения для прецизионной медицины</p>

        <div className="chip-row">
          {chips.map((chip) => (
            <span key={chip} className="chip">
              {chip}
            </span>
          ))}
        </div>

        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={onOpenRegistration}>
            Участвовать
            <IconArrowRight aria-hidden="true" />
          </button>
          <a className="btn btn-ghost" href="#about">
            Подробнее
          </a>
        </div>
      </div>
    </section>
  );
};
