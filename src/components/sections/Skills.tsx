"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { SiPython, SiJavascript, SiReact, SiNextdotjs, SiPostgresql, SiGit, SiDocker, SiTailwindcss } from "react-icons/si";

export default function Skills() {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: [
        { name: "Python", icon: SiPython, level: 95 },
        { name: "SQL", icon: SiPostgresql, level: 90 },
        { name: "R", level: 80 },
        { name: "MATLAB", level: 80 },
      ],
    },
    {
      category: "Machine Learning & Data Science",
      skills: [
        { name: "LightGBM / XGBoost", level: 90 },
        { name: "PyTorch / TensorFlow", level: 85 },
        { name: "Scikit-Learn", level: 90 },
        { name: "SHAP / Model Explainability", level: 85 },
      ],
    },
    {
      category: "Cloud & Data Platforms",
      skills: [
        { name: "GCP / Vertex AI", level: 80 },
        { name: "Snowflake / HEX", level: 80 },
        { name: "AWS Sagemaker", level: 75 },
        { name: "SSMS / SSRS", level: 85 },
      ],
    },
    {
      category: "Business Intelligence & Visualisation",
      skills: [
        { name: "Power BI / DAX", level: 90 },
        { name: "Dashboard Development", level: 85 },
        { name: "Git / Azure DevOps", icon: SiGit, level: 90 },
        { name: "Bitbucket / Jira / Confluence", level: 85 },
      ],
    },
    {
      category: "AI Tools & NLP",
      skills: [
        { name: "LlamaIndex Framework", level: 80 },
        { name: "Claude Code / MCP Servers", level: 80 },
        { name: "Microsoft Foundry (Azure AI Foundry)", level: 75 },
        { name: "Prompt Engineering", level: 80 },
      ],
    },
  ];

  return (
    <Section id="skills" number="03" title="Skills" subtitle="Technologies I specialise in">
      <div className="grid md:grid-cols-2 gap-6">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={catIndex}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: catIndex * 0.1 }}
            className="bg-surface rounded-2xl p-6 md:p-7 border border-line"
          >
            <h3 className="text-xl font-semibold mb-5 text-ink">
              {category.category}
            </h3>
            <div className="space-y-5">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      {skill.icon && <skill.icon size={20} className="text-accent" />}
                      <span className="font-medium text-ink/90">{skill.name}</span>
                    </div>
                    <span className="font-mono text-xs text-muted">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-raised rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-accent to-accent-strong"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: catIndex * 0.1 + skillIndex * 0.1 }}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
