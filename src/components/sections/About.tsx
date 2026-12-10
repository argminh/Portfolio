"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

const credentials = [
  {
    heading: "Education",
    items: [
      { title: "Bachelor of Mathematics (Statistics major)", detail: "University of Queensland · GPA 6.6/7" },
      { title: "Master of Data Science", detail: "University of Queensland · some coursework completed, degree not awarded" },
    ],
  },
  {
    heading: "Certificates & Awards",
    items: [
      { title: "Microsoft Generative AI Engineering Professional Certificate", detail: "Coursera" },
      { title: "Summer Industry Experience Award", detail: "UQ School of Maths & Physics · 2021" },
      { title: "Dean's Commendation for Academic Excellence", detail: "UQ · 2018, 2020, 2021" },
      { title: "UQ Link Scholarship", detail: "2018 – 2020" },
    ],
  },
  {
    heading: "Community & Talks",
    items: [
      { title: "Invited presenter, SMP Summer Industry Experience Showcase", detail: "University of Queensland · 2022" },
      { title: "CDAO Brisbane", detail: "Attendee · 2025 – 2026" },
      { title: "Machine Learning with Python workshop (CPD151)", detail: "Statistical Society of Australia · 2022" },
      { title: "Women in Technology", detail: "Member · 2024" },
    ],
  },
];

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
            I studied a Bachelor of Mathematics with a Statistics major (GPA 6.6/7) at the University of Queensland, followed by
            coursework in the Master of Data Science, building a strong foundation in statistical modelling, machine learning,
            and computational mathematics. From there I spent three years pricing motor insurance at Auto &amp; General and two years
            building catastrophe claims forecasting systems at Sedgwick.
          </p>
          <p className="text-muted leading-relaxed">
            Today I&apos;m a Specialist Data Scientist at BHP, where I own maintenance and reliability data products end to end and
            support the Value Engineering team in assessing asset performance across Copper South Australia. My work spans data
            pipelines, hypothesis testing and simulation validation, combining rigorous statistical methods with agile delivery.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-5">What I Do</h3>
          <ul className="divide-y divide-line border-y border-line text-muted leading-relaxed">
            <li className="flex items-start py-3.5">
              <span className="text-accent mr-3 font-mono" aria-hidden="true">→</span>
              <span>Build and productionise predictive models, from GLMs to gradient boosting and deep learning</span>
            </li>
            <li className="flex items-start py-3.5">
              <span className="text-accent mr-3 font-mono" aria-hidden="true">→</span>
              <span>Develop geospatial analytics and location intelligence solutions</span>
            </li>
            <li className="flex items-start py-3.5">
              <span className="text-accent mr-3 font-mono" aria-hidden="true">→</span>
              <span>Design reliable data pipelines, data products and dashboards</span>
            </li>
            <li className="flex items-start py-3.5">
              <span className="text-accent mr-3 font-mono" aria-hidden="true">→</span>
              <span>Use statistical analysis to validate and explain model outputs</span>
            </li>
          </ul>
        </div>
      </motion.div>

      <motion.div
        className="mt-16 grid md:grid-cols-3 gap-5"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {credentials.map((group) => (
          <div key={group.heading} className="bg-surface rounded-2xl p-6 border border-line">
            <p className="eyebrow mb-4">{group.heading}</p>
            <ul className="space-y-4">
              {group.items.map((item) => (
                <li key={item.title}>
                  <p className="font-medium text-ink leading-snug">{item.title}</p>
                  <p className="text-sm text-muted mt-1">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </motion.div>
    </Section>
  );
}
