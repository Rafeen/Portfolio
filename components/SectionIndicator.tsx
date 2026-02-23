"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "about", label: "About" },
  { id: "strengths", label: "Strengths" },
  { id: "skills", label: "Skills" },
  { id: "leadership", label: "Leadership" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/**
 * Sidebar section indicator
 * Shows current section with dots and labels on hover
 */
export function SectionIndicator() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          if (
            element.offsetTop <= scrollPosition &&
            element.offsetTop + element.offsetHeight > scrollPosition
          ) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
      <div className="flex flex-col gap-3">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => handleClick(section.id)}
            className="group relative"
            aria-label={`Go to ${section.label}`}
          >
            {/* Dot indicator */}
            <div
              className={cn(
                "w-2.5 h-2.5 rounded-full transition-all duration-300",
                activeSection === section.id
                  ? "bg-primary-500 scale-125"
                  : "bg-gray-600 hover:bg-gray-400 hover:scale-110"
              )}
            />
            
            {/* Label on hover */}
            <span
              className={cn(
                "absolute right-full mr-3 top-1/2 -translate-y-1/2",
                "px-3 py-1 rounded-lg bg-gray-900 border border-gray-700",
                "text-xs font-medium whitespace-nowrap",
                "opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none",
                activeSection === section.id ? "text-primary-400" : "text-gray-300"
              )}
            >
              {section.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
