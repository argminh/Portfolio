"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import { HiExternalLink, HiCode, HiLockClosed } from "react-icons/hi";

type Project = {
  title: string;
  description: string;
  technologies: string[];
  comingSoon: boolean;
  github?: string;
  demo?: string;
  // Shown instead of a Code link while the repository is private.
  privateRepo?: boolean;
  status?: string;
};

export default function Projects() {
  const projects: Project[] = [
    {
      title: "Portfolio Website",
      description: "Modern, responsive portfolio website built with Next.js 14, TypeScript, and Tailwind CSS. Features dark mode, smooth animations with Framer Motion, and glassmorphism UI elements.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      comingSoon: false,
    },
    {
      title: "Quest Atlas",
      description: "A personal app that turns everyday tasks into quests. Each one earns XP and air miles to fly a 3D globe to dream destinations, with a crew of AI agents to delegate research, life admin and meal planning to.",
      technologies: ["TypeScript", "Vite", "Globe.gl", "AI Agents"],
      comingSoon: false,
      privateRepo: true,
      status: "In progress",
    },
    {
      title: "More Projects",
      description: "Additional data science and machine learning projects currently in development. Check back soon for updates.",
      technologies: ["Python", "Machine Learning", "Data Analytics"],
      comingSoon: true,
    },
  ];

  return (
    <Section id="projects" number="04" title="Projects" subtitle="Things I've built">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card hover className="h-full flex flex-col">
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")}</span>
                {project.comingSoon && (
                  <span className="text-sm" role="img" aria-label="Coming soon">🚧</span>
                )}
                {project.status && (
                  <span className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-sage">
                    <span className="w-1.5 h-1.5 rounded-full bg-sage" aria-hidden="true"></span>
                    {project.status}
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>

              <p className="text-muted leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 font-mono text-xs border border-line bg-raised/60 text-ink/80 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {!project.comingSoon && (
                <div className="flex gap-4">
                  {project.privateRepo && (
                    <span className="flex items-center gap-2 text-muted">
                      <HiLockClosed size={18} aria-hidden="true" />
                      <span>Private repo</span>
                    </span>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-accent hover:text-accent-strong transition-colors"
                    >
                      <HiCode size={20} />
                      <span>Code</span>
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-accent hover:text-accent-strong transition-colors"
                    >
                      <HiExternalLink size={20} />
                      <span>Demo</span>
                    </a>
                  )}
                </div>
              )}
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
