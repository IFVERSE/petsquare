"use client";

import { useEffect } from "react";

const targets = "main :is(section, article, .interactive-card), main > :is(div, form, header, aside, ul, ol), body footer";
const easing = { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };

export default function ScrollMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !("animate" in Element.prototype)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observed = new Set<Element>();
    const entered = new WeakSet<Element>();
    const animations = new Map<Element, Animation>();
    let frame = 0;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!observed.has(target)) continue;
        if (!isIntersecting) {
          entered.delete(target);
          continue;
        }
        if (entered.has(target)) continue;
        entered.add(target);
        if (reducedMotion.matches || animations.has(target) || target.contains(document.activeElement)) continue;

        const bounds = target.getBoundingClientRect();
        const fromBottom = bounds.top >= window.innerHeight / 2;
        const animation = target.animate([
          { opacity: 0.82, translate: fromBottom ? "0 8px" : "0 -8px" },
          { opacity: 1, translate: "0 0" },
        ], easing);
        animations.set(target, animation);
        const remove = () => {
          if (animations.get(target) === animation) animations.delete(target);
        };
        animation.onfinish = remove;
        animation.oncancel = remove;
      }
    });

    function refreshTargets() {
      frame = 0;
      const current = new Set(document.querySelectorAll(targets));
      for (const target of observed) {
        if (current.has(target)) continue;
        observer.unobserve(target);
        observed.delete(target);
        entered.delete(target);
        animations.get(target)?.cancel();
      }
      for (const target of current) {
        if (observed.has(target) || target.closest("[data-scroll-motion='off'], dialog, nav")) continue;
        const position = getComputedStyle(target).position;
        if (position === "fixed" || position === "sticky") continue;
        // Observe nested cards and sections independently of their layout wrappers.
        if (target.matches("main > div") && target.querySelector("section, article")) continue;
        observed.add(target);
        observer.observe(target);
      }
    }

    function cancelAnimations() {
      for (const animation of animations.values()) animation.cancel();
      animations.clear();
    }

    const updates = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(refreshTargets);
    });
    updates.observe(document.body, { childList: true, subtree: true });
    reducedMotion.addEventListener("change", cancelAnimations);
    refreshTargets();

    return () => {
      observer.disconnect();
      updates.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimations();
      reducedMotion.removeEventListener("change", cancelAnimations);
    };
  }, []);

  return null;
}
