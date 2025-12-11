"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ProjectCard {
  title: string;
  subtitle: string;
  image: string;
}

export default function LatestWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const projects: ProjectCard[] = [
    { title: "VibeMatch AI", subtitle: "AI-Powered Influencer Recommendation Engine<br/>using vector embeddings and ML models for brand-influencer matching.<br/><br/>Tech: Python, Django, NeonDB, OpenAI Embeddings, FastAPI, Pinecone/Weaviate", image: "/work1.jpg" },
    { title: "AutoServe Backend Engine", subtitle: "Automation Platform for Business Workflows<br/>that automates lead routing, email sequencing, and analytics reporting,<br/>reducing manual operations by 40%.<br/><br/>Tech: Django REST, Celery, Redis, PostgreSQL, AWS Lambda", image: "/work2.jpg" },
    { title: "InsightX Dashboard", subtitle: "Realtime Analytics & Monitoring Platform<br/>with ML-based anomaly detection and role-based access.<br/><br/>Tech: Django, React, Chart.js, WebSockets, Machine Learning Models", image: "/work3.jpg" },
  ];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current;

    if (!section || !title || cards.length === 0) return;

    let ctx = gsap.context(() => {
      // Fade title as we scroll into the section
      gsap.fromTo(title, {
        opacity: 1,
      }, {
        opacity: 0.15,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "center center",
          scrub: 1,
        },
      });

      // Pin section and reveal cards from top after scroll stops
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=2000",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Animate cards sliding up from bottom with stagger
      cards.forEach((card, idx) => {
        tl.fromTo(
          card,
          { y: 600, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
          },
          idx * 0.15
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full h-screen bg-black text-white overflow-hidden relative flex flex-col items-center justify-center pt-32"
    >
      {/* Title - Background Text */}
      <h1
        ref={titleRef}
        className="text-9xl md:text-[180px] font-bold text-center z-10 opacity-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 whitespace-nowrap transition-opacity duration-300 pointer-events-none"
      >
        Latest Work
      </h1>

      {/* Cards Container - Vertical reveal from top */}
      <div className="flex items-center justify-center gap-6 px-8 absolute inset-0 z-20 mt-20">
        {projects.map((project, idx) => (
          <div
            key={idx}
            ref={(el) => {
              if (el) cardsRef.current[idx] = el;
            }}
            className="card w-[26vw] h-[60vh] rounded-3xl overflow-hidden relative shadow-2xl flex-shrink-0 transform transition-transform"
            style={{
              border: "2px solid transparent",
              backgroundImage:
                "linear-gradient(#000, #000), linear-gradient(135deg, rgba(255,255,255,0.4), rgba(106,79,255,0.6), rgba(255,255,255,0.2))",
              backgroundOrigin: "border-box",
              backgroundClip: "padding-box, border-box",
            }}
          >
            {/* Project Image */}
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority={idx === 0}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                {project.title}
              </h2>
              <p className="text-lg text-white/80">{project.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
