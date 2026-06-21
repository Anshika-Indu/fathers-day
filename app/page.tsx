"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGES = {
  happy: "/happy.png",
  fathers: "/fathers.png",
  day: "/day.png",
  ending: "/jai-hind-bye-bye.png",
};

const PHOTOS = Array.from({ length: 26 }, (_, i) => `/photo-${i + 1}.jpg`);

const ROTATIONS = [
  -2, 1, -3, 2, -1, 3, -2, 1, -3, 2,
  -1, 3, -2, 1, -3, 2, -1, 3, -2, 1,
  -3, 2, -1, 3, -2, 0,
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const happySectionRef = useRef<HTMLDivElement>(null);
  const fathersSectionRef = useRef<HTMLDivElement>(null);
  const daySectionRef = useRef<HTMLDivElement>(null);
  const galleryWrapperRef = useRef<HTMLDivElement>(null);
  const endingSectionRef = useRef<HTMLDivElement>(null);
  const circle1Ref = useRef<HTMLDivElement>(null);
  const circle2Ref = useRef<HTMLDivElement>(null);
  const circle3Ref = useRef<HTMLDivElement>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        // ============================================================
        // SECTION 1 — Happy → Father's (White → Dark circle reveal)
        // ============================================================
        gsap.set(circle1Ref.current, { scale: 0 });

        const tl1 = gsap.timeline({
          scrollTrigger: {
            trigger: happySectionRef.current,
            start: "top top",
            end: "+=130%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });

        tl1.fromTo(
          circle1Ref.current,
          { scale: 0 },
          { scale: 4, ease: "power2.inOut" },
          0.35
        );

        // ============================================================
        // SECTION 2 — Father's → Day (Dark → White circle reveal)
        // ============================================================
        gsap.set(circle2Ref.current, { scale: 0 });

        const tl2 = gsap.timeline({
          scrollTrigger: {
            trigger: fathersSectionRef.current,
            start: "top top",
            end: "+=130%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });

        tl2.fromTo(
          circle2Ref.current,
          { scale: 0 },
          { scale: 4, ease: "power2.inOut" },
          0.35
        );

        // ============================================================
        // SECTION 3 — Day (brief pause, then quick transition)
        // ============================================================
        const tl3 = gsap.timeline({
          scrollTrigger: {
            trigger: daySectionRef.current,
            start: "top top",
            end: "+=100%",
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
          },
        });

        tl3.to(daySectionRef.current, { opacity: 0, duration: 0.2 }, 0.6);

        // ============================================================
        // SECTION 4 — Memory Gallery (Horizontal scroll)
        // ============================================================
        const track = galleryTrackRef.current;
        const wrapper = galleryWrapperRef.current;

        if (track && wrapper) {
          const totalScroll = track.scrollWidth - window.innerWidth;

          gsap.to(track, {
            x: -totalScroll,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top top",
              end: () => `+=${totalScroll + window.innerWidth * 0.6}`,
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
        }

        // ============================================================
        // SECTION 5 — Ending (White → Dark circle reveal)
        // ============================================================
        gsap.set(circle3Ref.current, { scale: 0 });

        const tl4 = gsap.timeline({
          scrollTrigger: {
            trigger: endingSectionRef.current,
            start: "top top",
            end: "+=130%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });

        tl4.fromTo(
          circle3Ref.current,
          { scale: 0 },
          { scale: 4, ease: "power2.inOut" },
          0.35
        );
      }, containerRef);

      // Refresh ScrollTrigger after images load
      const images = document.querySelectorAll("img");
      let loadedCount = 0;
      const totalImages = images.length;

      const checkAllLoaded = () => {
        loadedCount++;
        if (loadedCount >= totalImages) {
          ScrollTrigger.refresh();
        }
      };

      images.forEach((img) => {
        if (img.complete) {
          checkAllLoaded();
        } else {
          img.addEventListener("load", checkAllLoaded);
          img.addEventListener("error", checkAllLoaded);
        }
      });

      setTimeout(() => ScrollTrigger.refresh(), 1000);

      return () => {
        ctx.revert();
      };
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={containerRef}>
      {/* ============================================================ */}
      {/* SECTION 1 — Happy */}
      {/* ============================================================ */}
      <section
        ref={happySectionRef}
        className="hero-section"
        style={{
          position: "relative",
          width: "100vw",
          height: "100vh",
          background: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <img
          src={HERO_IMAGES.happy}
          alt="Happy"
          style={{
            width: "85vw",
            maxWidth: "700px",
            height: "auto",
            objectFit: "contain",
            display: "block",
            position: "relative",
            zIndex: 2,
          }}
        />
        <div
          ref={circle1Ref}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "150vmax",
            height: "150vmax",
            background: "#000217",
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: 5,
            willChange: "transform",
          }}
        />
      </section>

      {/* ============================================================ */}
      {/* SECTION 2 — Father's */}
      {/* ============================================================ */}
      <section
        ref={fathersSectionRef}
        className="hero-section"
        style={{
          position: "relative",
          width: "100vw",
          height: "100vh",
          background: "#000217",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <img
          src={HERO_IMAGES.fathers}
          alt="Father's"
          style={{
            width: "85vw",
            maxWidth: "700px",
            height: "auto",
            objectFit: "contain",
            display: "block",
            position: "relative",
            zIndex: 2,
          }}
        />
        <div
          ref={circle2Ref}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "150vmax",
            height: "150vmax",
            background: "#FFFFFF",
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: 5,
            willChange: "transform",
          }}
        />
      </section>

      {/* ============================================================ */}
      {/* SECTION 3 — Day */}
      {/* ============================================================ */}
      <section
        ref={daySectionRef}
        className="hero-section"
        style={{
          position: "relative",
          width: "100vw",
          height: "100vh",
          background: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <img
          src={HERO_IMAGES.day}
          alt="Day"
          style={{
            width: "85vw",
            maxWidth: "700px",
            height: "auto",
            objectFit: "contain",
            display: "block",
            position: "relative",
            zIndex: 2,
          }}
        />
      </section>

      {/* ============================================================ */}
      {/* SECTION 4 — Memory Gallery */}
      {/* ============================================================ */}
      <section
        ref={galleryWrapperRef}
        style={{
          position: "relative",
          width: "100vw",
          height: "100vh",
          background: "#FFFFFF",
          overflow: "hidden",
        }}
      >
        <div
          ref={galleryTrackRef}
          style={{
            display: "flex",
            alignItems: "center",
            height: "100vh",
            paddingLeft: "5vw",
            paddingRight: "40vw",
            gap: "8vw",
            willChange: "transform",
          }}
        >
          {PHOTOS.map((photo, index) => {
            const isLast = index === PHOTOS.length - 1;
            const rotation = ROTATIONS[index];

            return (
              <div
                key={index}
                style={{
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  transform: `rotate(${rotation}deg)`,
                  transition: isLast ? "transform 0.5s ease" : undefined,
                }}
              >
                <div
                  style={{
                    background: "#FFFFFF",
                    padding: "10px 10px 36px 10px",
                    boxShadow: "0 6px 24px rgba(0, 0, 0, 0.12)",
                    borderRadius: "2px",
                  }}
                >
                  <img
                    src={photo}
                    alt={`Memory ${index + 1}`}
                    style={{
                      width: "70vw",
                      maxWidth: "320px",
                      height: "auto",
                      maxHeight: "60vh",
                      objectFit: "cover",
                      display: "block",
                      borderRadius: "1px",
                    }}
                    loading={index < 6 ? "eager" : "lazy"}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5 — Jai Hind, Bye Bye */}
      {/* ============================================================ */}
      <section
        ref={endingSectionRef}
        className="hero-section"
        style={{
          position: "relative",
          width: "100vw",
          height: "100vh",
          background: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <div
          ref={circle3Ref}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "150vmax",
            height: "150vmax",
            background: "#000217",
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: 5,
            willChange: "transform",
          }}
        />
        <img
          src={HERO_IMAGES.ending}
          alt="Jai Hind, Bye Bye"
          style={{
            width: "85vw",
            maxWidth: "700px",
            height: "auto",
            objectFit: "contain",
            display: "block",
            position: "relative",
            zIndex: 10,
          }}
        />
      </section>

      <div style={{ height: "5vh", background: "#000217" }} />
    </div>
  );
}
