"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, SectionTitle, SectionDescription } from "../ui/Section";
import { Button } from "../ui/Button";
import { resumeData } from "@/data/resume";
import { socialLinks } from "@/data/social-links";

interface ContactProps {
  onChatOpen: () => void;
}

/**
 * Contact section with email and social links
 * Provides multiple ways to get in touch
 */
export function Contact({ onChatOpen }: ContactProps) {
  return (
    <Section id="contact">
      <SectionHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionTitle>Get In Touch</SectionTitle>
          <SectionDescription>
            Have a project in mind? Let&apos;s work together
          </SectionDescription>
        </motion.div>
      </SectionHeader>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="max-w-2xl mx-auto text-center"
      >
        <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl p-8 md:p-12 border border-gray-600">
          <a
            href={`mailto:${resumeData.email}`}
            className="inline-block text-3xl md:text-4xl font-bold text-primary-400 hover:text-primary-300 transition-colors mb-6"
          >
            {resumeData.email}
          </a>

          <p className="text-gray-300 mb-8">
            Or reach out through social media
          </p>

          <div className="flex justify-center gap-4 mb-8">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-gray-900 text-gray-300 hover:text-primary-400 hover:shadow-md transition-all border border-gray-700"
                aria-label={link.name}
              >
                {link.icon === "email" && (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                    <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                  </svg>
                )}
                {link.icon === "linkedin" && (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                )}
              </a>
            ))}
          </div>

          <div className="pt-6 border-t border-gray-600">
            <p className="text-sm text-gray-400 mb-4">
              Want to know more? Ask my AI assistant anything!
            </p>
            <Button onClick={onChatOpen} size="lg">
              💬 Chat with AI
            </Button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
