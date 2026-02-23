"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, SectionTitle, SectionDescription } from "../ui/Section";
import { Badge } from "../ui/Badge";
import { resumeData } from "@/data/resume";
import { formatDate, isCurrent } from "@/lib/utils";

/**
 * Experience section with vertical timeline
 * Implements progressive disclosure pattern
 */
export function Experience() {
  const experiences = resumeData.experience;

  return (
    <Section id="experience" className="bg-gray-800">
      <SectionHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionTitle>Work Experience</SectionTitle>
          <SectionDescription>
            My professional journey and key achievements
          </SectionDescription>
        </motion.div>
      </SectionHeader>

      <div className="max-w-4xl mx-auto">
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 border-l-2 border-primary-200"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-primary-500 ring-4 ring-gray-800" />

              <div className="bg-gray-900 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-700">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {exp.position}
                    </h3>
                    <p className="text-lg text-primary-400 font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <div className="text-sm text-gray-400">
                    {formatDate(exp.startDate)} -{" "}
                    {isCurrent(exp.endDate) ? (
                      <span className="text-accent-600 font-medium">Present</span>
                    ) : (
                      formatDate(exp.endDate!)
                    )}
                  </div>
                </div>

                <p className="text-gray-300 mb-4">{exp.description}</p>

                <div className="space-y-2 mb-4">
                  {exp.achievements.map((achievement, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <svg
                        className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-300 text-sm">{achievement}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
