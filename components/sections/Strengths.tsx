"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, SectionTitle, SectionDescription } from "../ui/Section";

/**
 * Strengths section showcasing value proposition
 * Highlights capabilities for freelance/consulting work
 */
export function Strengths() {
  const strengths = [
    {
      title: "AI/LLM Integration Specialist",
      description: "Expert in building intelligent applications",
      points: [
        "Production-grade RAG and Graph-RAG implementations",
        "LangChain & LangGraph agentic workflows",
        "Claude AI, OpenAI, and Ollama integration",
        "Vector databases and semantic search",
        "LLM evaluation and reliability testing"
      ],
      icon: "🤖"
    },
    {
      title: "Backend Architecture & Microservices",
      description: "Production-grade systems from design to deployment",
      points: [
        "GoLang microservices handling 100+ concurrent pipelines",
        "Python backend development with Django, FastAPI, Flask",
        "Database design and optimization (PostgreSQL, MySQL)",
        "Docker containerization and orchestration",
        "API design and RESTful services"
      ],
      icon: "⚙️"
    },
    {
      title: "Full-Stack Development",
      description: "End-to-end product delivery capability",
      points: [
        "Mobile development with Flutter (iOS & Android)",
        "Swift development for Apple platforms",
        "Frontend development with modern frameworks",
        "Backend services and database architecture",
        "Complete project lifecycle management"
      ],
      icon: "💻"
    },
    {
      title: "Technical Consulting & Team Leadership",
      description: "Drive projects from 0 to 1 with expert guidance",
      points: [
        "Requirements analysis and technical planning",
        "Team management and developer mentoring",
        "Stakeholder communication and reporting",
        "Architecture design and technology selection",
        "Code review and best practices implementation"
      ],
      icon: "👥"
    },
    {
      title: "Test Automation & Tooling",
      description: "Build tools that reduce manual effort and boost productivity",
      points: [
        "Comprehensive test automation frameworks for quality assurance",
        "Internal developer tools and productivity enhancements",
        "Monitoring dashboards (Splunk, Grafana, Prometheus)",
        "Automated test pipelines and device provisioning",
        "Workflow optimization reducing manual effort by 70%"
      ],
      icon: "🚀"
    },
    {
      title: "Data Analysis & Machine Learning",
      description: "Extract insights and build intelligent systems",
      points: [
        "Large-scale data analysis with Python",
        "Pattern recognition and anomaly detection",
        "Data visualization and dashboard creation",
        "Predictive analytics for decision making"
      ],
      icon: "📊"
    }
  ];

  return (
    <Section id="strengths">
      <SectionHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionTitle>What I Bring to the Table</SectionTitle>
          <SectionDescription>
            Core strengths for development and consulting engagements
          </SectionDescription>
        </motion.div>
      </SectionHeader>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {strengths.map((strength, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-6 rounded-xl bg-gray-900/50 border border-gray-700 hover:gradient-border-animated transition-all group"
          >
            <div className="text-4xl mb-3">{strength.icon}</div>
            <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
              {strength.title}
            </h3>
            <p className="text-sm text-gray-400 mb-4">{strength.description}</p>
            <ul className="space-y-2">
              {strength.points.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-accent-500 mt-1 flex-shrink-0">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-12 text-center"
      >
        <div className="inline-block p-6 rounded-2xl bg-gradient-to-r from-primary-900/20 to-accent-900/20 border border-primary-700/30">
          <p className="text-gray-300 mb-4">
            Available for <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent font-semibold">freelance development</span> and{" "}
            <span className="bg-gradient-to-r from-accent-400 to-primary-500 bg-clip-text text-transparent font-semibold">technical consulting</span> projects
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#contact"
              className="px-6 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors font-medium"
            >
              Hire Me for Development
            </a>
            <a
              href="#contact"
              className="px-6 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 hover:border-primary-500 transition-colors font-medium"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
