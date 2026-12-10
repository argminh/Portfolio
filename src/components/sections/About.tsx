"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

export default function About() {
  return (
    <Section id="about" number="01" title="About Me" subtitle="From mathematics to data science">
      <motion.div
        className="grid md:grid-cols-2 gap-10 md:gap-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <h3 className="text-2xl font-semibold mb-5">My Journey</h3>
          <p className="text-muted leading-relaxed mb-4">
            With a Bachelor of Mathematics (Statistics major, GPA 6.6/7) and currently pursuing a Master of Data Science
            at University of Queensland, I&apos;ve built a strong foundation in statistical modelling, machine learning, and computational mathematics.
          </p>
          <p className="text-muted leading-relaxed">
            Currently a Specialist Data Scientist at BHP, I support the Value Engineering team in assessing asset performance
            across mining operations. My work spans hypothesis testing, simulation validation, and data-driven identification
            of production uplift opportunities — combining rigorous statistical methods with agile delivery practices.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-5">What I Do</h3>
          <ul className="divide-y divide-line border-y border-line text-muted leading-relaxed">
            <li className="flex items-start py-3.5">
              <span className="text-accent mr-3 font-mono" aria-hidden="true">→</span>
              <span>Build predictive models using ensemble methods and deep learning</span>
            </li>
            <li className="flex items-start py-3.5">
              <span className="text-accent mr-3 font-mono" aria-hidden="true">→</span>
              <span>Develop geospatial analytics and location intelligence solutions</span>
            </li>
            <li className="flex items-start py-3.5">
              <span className="text-accent mr-3 font-mono" aria-hidden="true">→</span>
              <span>Design data pipelines and visualisation dashboards</span>
            </li>
            <li className="flex items-start py-3.5">
              <span className="text-accent mr-3 font-mono" aria-hidden="true">→</span>
              <span>Use statistical analysis to validate and explain model outputs</span>
            </li>
          </ul>
        </div>
      </motion.div>
    </Section>
  );
}
