import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from "motion/react";
import Lenis from "lenis";
import { Cursor, Preloader, ScrollProgress } from "./fx";
import { Hero, Nav } from "./hero";
import { About, Contact, Experience, Marquee, Skills, Stats, Work } from "./sections";

export default function App() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -20 } });
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!ready && <Preloader key="pre" onDone={done} />}</AnimatePresence>
      <div aria-hidden className="grain" />
      <ScrollProgress />
      <Cursor />
      <a href="#main" className="sr-only z-[80] rounded-full bg-bone px-4 py-2 text-sm text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero ready={ready} />
        <Stats />
        <Marquee />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </MotionConfig>
    </LazyMotion>
  );
}
