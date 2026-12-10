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
    category: "Programming",
    blurb: "Languages I write analysis and production code in.",
    core: ["Python", "SQL"],
    skills: ["R", "SAS", "MATLAB", "LaTeX"],
  },
  {
    category: "Machine Learning & Data Science",
    blurb: "Modelling libraries, from gradient boosting to deep learning.",
    core: ["Scikit-Learn", "LightGBM", "XGBoost", "Pandas"],
    skills: ["PyTorch", "TensorFlow", "Keras", "NumPy", "Matplotlib", "Streamlit"],
  },
  {
    category: "Methods & Techniques",
    blurb: "How I approach problems, drawn from pricing, forecasting and operations work.",
    core: ["Hypothesis testing", "GLMs", "Forecasting"],
    skills: ["A/B testing", "SHAP explainability", "Actuarial methods", "Simulation validation", "Feature engineering"],
  },
  {
    category: "Mathematical Foundations",
    blurb: "The statistics and maths underneath the models.",
    core: ["Statistical modelling"],
    skills: ["Probabilistic models", "Stochastic processes", "Numerical linear algebra", "Computational mathematics"],
  },
  {
    category: "Cloud & Data Platforms",
    blurb: "Where the data lives and where models get trained.",
    core: ["Snowflake", "GCP"],
    skills: ["Vertex AI", "AWS SageMaker", "SSMS", "HEX"],
  },
  {
    category: "AI Tools & NLP",
    blurb: "Building with LLMs and agentic tooling.",
    core: ["Claude Code"],
    skills: ["LlamaIndex", "Model Context Protocol", "Microsoft Foundry (Azure AI Foundry)"],
  },
  {
    category: "BI & Visualisation",
    blurb: "Dashboards and reporting for internal and client-facing use.",
    core: ["Power BI"],
    skills: ["DAX", "SSRS"],
  },
  {
    category: "Geospatial & Location Intelligence",
    blurb: "Spatial features and catastrophe-area detection.",
    core: ["GeoPandas"],
    skills: ["MapInfo (GIS)"],
  },
  {
    category: "Development & Delivery",
    blurb: "Version control, notebooks and agile delivery tooling.",
    core: ["Git", "Azure DevOps", "VS Code"],
    skills: ["GitHub", "GitLab", "Bitbucket", "Jupyter", "Jira", "Confluence", "Linear", "Kiro IDE"],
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

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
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
