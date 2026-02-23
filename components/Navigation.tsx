"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { NAVIGATION_LINKS } from "@/lib/constants";
import { Button } from "./ui/Button";
import { AnimatedBar } from "./ui/AnimatedBar";

interface NavigationProps {
  onChatOpen: () => void;
}

/**
 * Sticky navigation with smooth scroll and backdrop blur
 * Implements responsive design and active section detection
 */
export function Navigation({ onChatOpen }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      
      // Detect active section
      const sections = NAVIGATION_LINKS.map(link => 
        document.querySelector(link.href)
      );
      
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        if (section) {
          const element = section as HTMLElement;
          if (
            element.offsetTop <= scrollPosition &&
            element.offsetTop + element.offsetHeight > scrollPosition
          ) {
            setActiveSection(`#${element.id}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 relative",
        isScrolled
          ? "bg-gray-900/80 backdrop-blur-md shadow-lg border-b border-gray-800"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="text-xl font-bold text-white hover:text-primary-400 transition-colors"
            onClick={(e) => handleNavClick(e, "#")}
          >
            Ishtiaque
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  activeSection === link.href
                    ? "text-primary-400 bg-gray-800"
                    : "text-gray-300 hover:text-white hover:bg-gray-800"
                )}
              >
                {link.label}
              </a>
            ))}
            
            <Button
              size="sm"
              onClick={onChatOpen}
              className="ml-4"
            >
              Ask AI
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-300 hover:bg-gray-800"
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Animated gradient bar */}
      <AnimatedBar />
    </nav>
  );
}
