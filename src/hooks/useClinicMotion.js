import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useClinicMotion(ref) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      ref.current.querySelectorAll("[data-enter]").forEach(element => {
        gsap.from(element, {
          y: 24, duration: 0.8, ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 94%", once: true },
        });
      });
      gsap.fromTo(".hero-photo img", { scale: 1.02 }, {
        scale: 1.12, ease: "none",
        scrollTrigger: { trigger: ".hero-photo", start: "top top", end: "bottom top", scrub: true },
      });
    }, ref);
    return () => media.revert();
  }, [ref]);
}
