"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, SectionTitle, SectionDescription } from "../ui/Section";

/**
 * Leadership section showcasing management and team leadership experience
 */
export function Leadership() {
  const leadershipAreas = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Team Leadership",
      description: "Lead and manage teams of QE engineers and developers",
      highlights: [
        "Managed cross-functional teams of 3-5 engineers",
        "Mentored junior developers and QE engineers",
        "Conducted code reviews and established best practices",
        "Built high-performing teams from 0 to 1"
      ]
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
      title: "Project Management",
      description: "Plan, execute, and deliver complex technical projects",
      highlights: [
        "Managed full development lifecycle from requirements to deployment",
        "Coordinated with stakeholders and internal clients",
        "Balanced multiple projects and priorities simultaneously",
        "Delivered projects on time with high quality standards"
      ]
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      title: "Stakeholder Communication",
      description: "Bridge technical and business teams effectively",
      highlights: [
        "Communicated complex technical concepts to non-technical stakeholders",
        "Gathered requirements and translated into actionable plans",
        "Created comprehensive technical and non-technical documentation",
        "Presented project status and results to leadership"
      ]
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: "Strategic Planning",
      description: "Design automation strategies and technical roadmaps",
      highlights: [
        "Designed test automation strategies for large-scale coverage",
        "Identified opportunities for efficiency improvements",
        "Planned and implemented LLM-powered automation solutions",
        "Developed tools reducing manual effort by 70%"
      ]
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: "Knowledge Sharing",
      description: "Create documentation and enable team growth",
      highlights: [
        "Wrote comprehensive technical documentation",
        "Conducted knowledge transfer sessions",
        "Created training materials for new team members",
        "Established documentation standards and best practices"
      ]
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Innovation & Tooling",
      description: "Drive adoption of new technologies and tools",
      highlights: [
        "Led development of LLM-powered agentic solutions",
        "Introduced AI/ML tools for test automation",
        "Championed adoption of modern development practices",
        "Built internal tools improving team productivity"
      ]
    }
  ];

  const metrics = [
    { value: "5-10", label: "Team Size Managed" },
    { value: "10+", label: "Projects Led" },
    { value: "100%", label: "On-Time Delivery" }
  ];

  return (
    <Section id="leadership" className="bg-gray-800">
      <SectionHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionTitle>Leadership & Management</SectionTitle>
          <SectionDescription>
            Proven track record of leading teams and delivering results
          </SectionDescription>
        </motion.div>
      </SectionHeader>

      {/* Key Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-3 gap-6 mb-12"
      >
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="text-center p-6 rounded-xl bg-gray-900/50 border border-gray-700"
          >
            <div className="text-3xl font-bold text-primary-400 mb-1">
              {metric.value}
            </div>
            <div className="text-sm text-gray-400">{metric.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Leadership Areas */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {leadershipAreas.map((area, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-6 rounded-xl bg-gray-900/50 border border-gray-700 hover:gradient-border-animated transition-all"
          >
            <div className="w-12 h-12 rounded-lg bg-primary-900/30 text-primary-400 flex items-center justify-center mb-4">
              {area.icon}
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              {area.title}
            </h3>
            <p className="text-sm text-gray-400 mb-4">{area.description}</p>
            <ul className="space-y-2">
              {area.highlights.map((highlight, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-accent-500 mt-1">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
