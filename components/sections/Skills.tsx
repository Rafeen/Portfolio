"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, SectionTitle, SectionDescription } from "../ui/Section";
import { Badge } from "../ui/Badge";
import { resumeData } from "@/data/resume";
import { SkillCategory } from "@/types";

/**
 * Skills section with categorized skill badges
 * Implements staggered grid animations
 */
export function Skills() {
  const skillsByCategory = resumeData.skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<SkillCategory, typeof resumeData.skills>);

  const categoryTitles: Record<SkillCategory, string> = {
    languages: "Languages",
    frameworks: "Frameworks & Libraries",
    tools: "Tools & Platforms",
    "soft-skills": "Soft Skills",
  };

  return (
    <Section id="skills" className="bg-gray-800">
      <SectionHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionTitle>Skills & Technologies</SectionTitle>
          <SectionDescription>
            Technologies and tools I work with to bring ideas to life
          </SectionDescription>
        </motion.div>
      </SectionHeader>

      <div className="space-y-6">
        {Object.entries(skillsByCategory).map(([category, skills], categoryIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
          >
            <h3 className="text-lg font-semibold text-white mb-3">
              {categoryTitles[category as SkillCategory]}
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Badge variant="primary" className="text-sm py-2 px-4">
                    {skill.name}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
