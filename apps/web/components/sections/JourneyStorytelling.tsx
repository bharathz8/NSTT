"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Plane, Building2, Mountain } from "lucide-react";

const STORY_CHAPTERS = [
  {
    step: "01",
    title: "City Streets",
    subtitle: "Calm urban mobility",
    description:
      "Navigate busy business districts, meetings and daily schedules in clean, air-conditioned comfort.",
    icon: Building2,
  },
  {
    step: "02",
    title: "Scenic Highways",
    subtitle: "Intercity connectivity",
    description:
      "Smooth long-distance highway travel designed for families, groups and intercity business trips.",
    icon: Compass,
  },
  {
    step: "03",
    title: "Mountain Landscapes",
    subtitle: "Unhurried getaways",
    description:
      "Experienced travel support for hill-station retreats, scenic passes and memorable weekend escapes.",
    icon: Mountain,
  },
  {
    step: "04",
    title: "Airport & Business Travel",
    subtitle: "Coordinated transitions",
    description:
      "Dependable pickups and drops connecting terminals, hotels and corporate campuses seamlessly.",
    icon: Plane,
  },
];

export function JourneyStorytelling() {
  const sectionRef = useRef<HTMLElement>(null);
  const routeLineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (routeLineRef.current) {
        const length = routeLineRef.current.getTotalLength();
        gsap.set(routeLineRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(routeLineRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        });
      }

      gsap.from(".story-card", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 68%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8F7F4] py-20 md:py-28"
      aria-labelledby="storytelling-heading"
    >
      <div className="container-editorial">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D506E]">
            The Experience
          </p>
          <h2
            id="storytelling-heading"
            className="font-editorial mt-3 text-3xl font-semibold text-[#172B36] sm:text-4xl lg:text-5xl"
          >
            Wherever Life Takes You.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52636D]">
            Different journeys call for different pacing—our transportation adapts to the road
            ahead.
          </p>
        </div>

        {/* Animated route connector on desktop */}
        <div className="relative mt-14">
          <svg
            className="pointer-events-none absolute left-0 right-0 top-10 hidden h-12 w-full lg:block"
            viewBox="0 0 1200 48"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 100 24 C 300 4, 450 44, 600 24 C 750 4, 900 44, 1100 24"
              stroke="#E2DED5"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              ref={routeLineRef}
              d="M 100 24 C 300 4, 450 44, 600 24 C 750 4, 900 44, 1100 24"
              stroke="#C9A66B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STORY_CHAPTERS.map((chapter) => {
              const Icon = chapter.icon;
              return (
                <div
                  key={chapter.step}
                  className="story-card relative rounded-lg border border-[#E2DED5] bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#082B3D] text-[#C9A66B]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-editorial text-2xl font-semibold text-[#E2DED5]">
                      {chapter.step}
                    </span>
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#0D506E]">
                    {chapter.subtitle}
                  </p>
                  <h3 className="font-editorial mt-1.5 text-xl font-semibold text-[#172B36]">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#52636D]">
                    {chapter.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
