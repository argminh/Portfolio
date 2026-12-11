"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

const credentials = [
  {
    heading: "Education",
    items: [
      { title: "Bachelor of Mathematics (Statistics major)", detail: "University of Queensland · GPA 6.6/7" },
      { title: "Master of Data Science", detail: "University of Queensland · part-time coursework while working, not completed" },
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
            I&apos;ve always liked figuring out how things work, which is probably how I ended up doing a maths degree at UQ.
            After that I spent three years at Auto &amp; General working out what car insurance should cost, and I chipped away
            at a Master of Data Science part-time while I was there. Then I moved to Sedgwick for two years, predicting how
            severe claims would get when storms and floods hit.
          </p>
          <p className="text-muted leading-relaxed mb-4">
            Now I&apos;m at BHP, building data pipelines and products that keep track of our equipment and how it&apos;s running.
          </p>
          <p className="text-muted leading-relaxed">
            Outside work, I build tools and apps that nobody asked for and nobody needs. I&apos;m also a keen cook, so if my code
            doesn&apos;t work out, at least dinner usually does.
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
