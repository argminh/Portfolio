"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

type SkillGroup = {
  category: string;
  blurb: string;
  // Skills listed in `core` are highlighted as day-to-day tools.
  core: string[];
  skills: string[];
};

const skillGroups: SkillGroup[] = [
  {
    category: "Languages & Libraries",
    blurb: "What I write analysis and production code in.",
    core: ["Python", "SQL"],
    skills: ["R", "SAS", "scikit-learn", "LightGBM", "XGBoost", "PyTorch", "GeoPandas"],
  },
  {
    category: "Modelling",
    blurb: "Methods drawn from pricing, forecasting and operations work.",
    core: ["Machine learning", "Predictive modelling", "Statistical modelling"],
    skills: [
      "GLMs",
      "Time series forecasting",
      "A/B testing",
      "Hypothesis testing",
      "Feature engineering",
      "Model explainability",
      "Geospatial analysis",
      "Actuarial methods",
    ],
  },
  {
    category: "Data & Cloud",
    blurb: "Where the data lives, moves and gets reported.",
    core: ["Snowflake", "GCP"],
    skills: ["Vertex AI", "AWS SageMaker", "Hex", "Power BI", "ETL / data pipelines", "Azure DevOps"],
  },
  {
    category: "AI & Agents",
    blurb: "Building with LLMs and agentic tooling.",
    core: ["Claude Code", "MCP"],
    skills: ["LlamaIndex", "Azure AI Foundry"],
  },
];

export default function Skills() {
  return (
    <Section id="skills" number="03" title="Skills" subtitle="The toolkit I bring to a problem, grouped by what it's for">
      <div className="flex items-center gap-5 mb-8 font-mono text-xs uppercase tracking-wider text-muted">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true"></span>
          Core, used daily
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full border border-line bg-raised" aria-hidden="true"></span>
          Working knowledge
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
            className="group flex flex-col bg-surface rounded-2xl p-6 border border-line transition-colors duration-300 hover:border-accent/50"
          >
            <div className="flex items-baseline gap-3 mb-2">
              <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-xl font-semibold text-ink leading-snug">{group.category}</h3>
            </div>
            <p className="text-sm text-muted leading-relaxed mb-5">{group.blurb}</p>

            <ul className="flex flex-wrap gap-2" aria-label={`${group.category} skills`}>
              {group.core.map((skill) => (
                <li
                  key={skill}
                  className="px-2.5 py-1 font-mono text-xs rounded-md border border-accent/50 bg-accent-soft text-accent-strong"
                >
                  {skill}
                  <span className="sr-only"> (core, used daily)</span>
                </li>
              ))}
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="px-2.5 py-1 font-mono text-xs rounded-md border border-line bg-raised/60 text-ink/80"
                >
                  {skill}
                  <span className="sr-only"> (working knowledge)</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
