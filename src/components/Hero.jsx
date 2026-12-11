import React from 'react';

function Cube({ className, style }) {
  return (
    <div className={`cube ${className || ''}`} style={style} aria-hidden="true">
      <div className="face front" />
      <div className="face back" />
      <div className="face left" />
      <div className="face right" />
      <div className="face top" />
      <div className="face bottom" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-canvas" aria-hidden="true">
        <Cube className="cube-one" />
        <Cube className="cube-two" />
        <Cube className="cube-three" />
        <div className="hero-orb" />
        <div className="hero-glow" />
      </div>

      <div className="hero-inner">
        <h1 className="hero-title">
          NATHANIEL
          <span className="hero-title-line">
            C. ALVAREZ
            <em className="hero-cursor" aria-hidden="true" />
          </span>
        </h1>
        <p className="hero-role">
          Software Developer, Front end &amp; Web Systems Builder.
        </p>
        <p className="hero-meta">
          Based in {`Iloilo, Philippines`} · Available for freelance &amp; full-time work
        </p>
      </div>

      <a className="hero-scroll" href="#expertise" aria-label="Scroll to expertise">
        <span className="scroll-ring" aria-hidden="true" />
        <span>Scroll</span>
      </a>
    </section>
  );
}
