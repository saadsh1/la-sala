"use client";

import { useEffect } from "react";
import { gsap } from "gsap/dist/gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import home from "../lib/effects/home";
import about from "../lib/effects/about";
import menu from "../lib/effects/menu";
import kitchen from "../lib/effects/kitchen";
import visit from "../lib/effects/visit";
import footer from "../lib/effects/footer";

const initializers = { home, about, menu, kitchen, visit };

export default function PageEffects({ route }) {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const observers = [];
    const listen = (target, type, listener, options = {}) => {
      target?.addEventListener(type, listener, { ...options, signal });
    };
    const createObserver = (callback, options) => {
      const observer = new IntersectionObserver(callback, options);
      observers.push(observer);
      return observer;
    };
    gsap.registerPlugin(ScrollTrigger);
    const args = { gsap, ScrollTrigger, listen, createObserver, signal };
    const context = gsap.context(() => {
      initializers[route]?.(args);
      footer(args);
    });
    // Refresh after fonts and images settle, as in the source.
    const refresh = () => { if (!signal.aborted) ScrollTrigger.refresh(); };
    listen(window, "load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      controller.abort();
      observers.forEach((observer) => observer.disconnect());
      context.revert();
    };
  }, [route]);
  return null;
}
