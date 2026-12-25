import { useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ChallengesAndSolutions } from './components/ChallengesAndSolutions';
import { CtaBanner } from './components/CtaBanner';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ModulesEcosystem } from './components/ModulesEcosystem';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { TechStackSection } from './components/TechStackSection';
import { FutureScopeSection } from './components/FutureScopeSection';
import { DeveloperSection } from './components/DeveloperSection';
import { FaqSection } from './components/FaqSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import {
  ScreenshotLightbox,
  type LightboxImage,
} from './components/ScreenshotLightbox';
import { MODULES, type GalleryItem } from './data/pathforgeData';

interface LightboxSession {
  items: LightboxImage[];
  index: number;
}

export default function App() {
  const [activeModuleId, setActiveModuleId] = useState<string>(MODULES[0].id);
  const [lightboxSession, setLightboxSession] = useState<LightboxSession | null>(
    null
  );
  const demoVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false,
      offset: 60,
      disable: () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });

    const onLoad = () => AOS.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const PROXIMITY_PX = 14;
    let rafId = 0;
    let lastX = -1;
    let lastY = -1;

    const checkProximity = () => {
      rafId = 0;
      const targets = document.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), [role="tab"], [role="button"]'
      );
      let isNear = false;

      for (let i = 0; i < targets.length; i += 1) {
        const rect = targets[i].getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        if (
          lastX >= rect.left - PROXIMITY_PX &&
          lastX <= rect.right + PROXIMITY_PX &&
          lastY >= rect.top - PROXIMITY_PX &&
          lastY <= rect.bottom + PROXIMITY_PX
        ) {
          isNear = true;
          break;
        }
      }

      document.body.classList.toggle('near-interactive-cursor', isNear);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(checkProximity);
      }
    };

    const onPointerLeave = () => {
      document.body.classList.remove('near-interactive-cursor');
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
      document.body.classList.remove('near-interactive-cursor');
    };
  }, []);

  const handleWatchDemo = () => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const demoSection = document.getElementById('demo');
    if (demoSection) {
      demoSection.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
    window.setTimeout(() => {
      demoVideoRef.current?.play().catch(() => {
        // Browsers may block unmuted autoplay; native controls remain accessible.
      });
    }, 500);
  };

  const handleOpenSingleLightbox = (image: LightboxImage) => {
    setLightboxSession({ items: [image], index: 0 });
  };

  const handleOpenGalleryLightbox = (items: GalleryItem[], index: number) => {
    setLightboxSession({
      items: items.map((item) => ({
        type: 'image',
        src: item.src,
        title: item.title,
        caption: `${item.category} · ${item.subtitle}`,
        alt: item.alt,
      })),
      index,
    });
  };

  const activeLightboxImage = lightboxSession
    ? lightboxSession.items[lightboxSession.index] ?? null
    : null;

  const hasMultipleImages =
    Boolean(lightboxSession) && (lightboxSession?.items.length ?? 0) > 1;

  const handlePrevLightbox = () => {
    if (!lightboxSession || lightboxSession.items.length <= 1) return;
    setLightboxSession({
      ...lightboxSession,
      index:
        (lightboxSession.index - 1 + lightboxSession.items.length) %
        lightboxSession.items.length,
    });
  };

  const handleNextLightbox = () => {
    if (!lightboxSession || lightboxSession.items.length <= 1) return;
    setLightboxSession({
      ...lightboxSession,
      index: (lightboxSession.index + 1) % lightboxSession.items.length,
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9FF] text-[#211B32]">
        <Navbar />

        <main>
          <HeroSection onWatchDemo={handleWatchDemo} />
          <AboutSection />
          <ChallengesAndSolutions />
          <CtaBanner onOpenLightbox={handleOpenSingleLightbox} />
          <HowItWorksSection onOpenLightbox={handleOpenSingleLightbox} />
          <ModulesEcosystem
            activeModuleId={activeModuleId}
            onSelectModule={setActiveModuleId}
            onOpenLightbox={handleOpenSingleLightbox}
          />
          <PortfolioShowcase
            videoRef={demoVideoRef}
            onOpenGalleryLightbox={handleOpenGalleryLightbox}
            onOpenVideoLightbox={handleOpenSingleLightbox}
          />
          <TechStackSection />
          <FutureScopeSection />
          <DeveloperSection />
          <FaqSection />
          <ContactAndFooter />
        </main>

        <ScrollToTopButton />

        <ScreenshotLightbox
          image={activeLightboxImage}
          onClose={() => setLightboxSession(null)}
          onPrev={hasMultipleImages ? handlePrevLightbox : undefined}
          onNext={hasMultipleImages ? handleNextLightbox : undefined}
          counterLabel={
            hasMultipleImages && lightboxSession
              ? `${String(lightboxSession.index + 1).padStart(2, '0')} / ${String(
                  lightboxSession.items.length
                ).padStart(2, '0')}`
              : undefined
          }
        />
      </div>
    </MotionConfig>
  );
}
