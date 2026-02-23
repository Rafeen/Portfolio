"use client";

import { useState } from "react";
import { ChatMessage } from "@/types";
import { Navigation } from "@/components/Navigation";
import { SectionIndicator } from "@/components/SectionIndicator";
import { FloatingTechIcons } from "@/components/FloatingTechIcons";
import { HeroAbout } from "@/components/sections/HeroAbout";
import { Strengths } from "@/components/sections/Strengths";
import { Skills } from "@/components/sections/Skills";
import { Leadership } from "@/components/sections/Leadership";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { ChatModal } from "@/components/chat/ChatModal";
import { ChatButton } from "@/components/chat/ChatButton";

/**
 * Main portfolio page
 * Integrates all sections and chat functionality
 */
export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hi! I can answer questions about my experience, skills, and projects. What would you like to know?",
      timestamp: Date.now(),
    },
  ]);

  const handleChatOpen = () => setIsChatOpen(true);
  const handleChatClose = () => setIsChatOpen(false);

  return (
    <main className="min-h-screen relative">
      {/* Floating Tech Icons Background */}
      <FloatingTechIcons />

      {/* Navigation */}
      <Navigation onChatOpen={handleChatOpen} />

      {/* Section Progress Indicator */}
      <SectionIndicator />

      {/* Combined Hero + About Section */}
      <div className="relative z-10">
        <HeroAbout onChatOpen={handleChatOpen} />
      </div>

      {/* Strengths Section */}
      <Strengths />

      {/* Skills Section */}
      <Skills />

      {/* Leadership Section */}
      <Leadership />

      {/* Projects Section */}
      <Projects />

      {/* Experience Section */}
      <Experience />

      {/* Contact Section */}
      <Contact onChatOpen={handleChatOpen} />

      {/* Chat Components */}
      <ChatButton onClick={handleChatOpen} />
      <ChatModal 
        isOpen={isChatOpen} 
        onClose={handleChatClose}
        messages={chatMessages}
        setMessages={setChatMessages}
      />

      {/* Footer */}
      <footer className="bg-black text-white py-8 border-t border-gray-800">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} All rights reserved.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Built with Next.js, TypeScript, and Tailwind CSS
          </p>
        </div>
      </footer>
    </main>
  );
}
