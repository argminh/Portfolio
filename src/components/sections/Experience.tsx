"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import { HiBriefcase } from "react-icons/hi";

export default function Experience() {
  const experiences = [
    {
      title: "Specialist Data Scientist",
      company: "BHP",
      duration: "Aug 2026 - Present",
      location: "Brisbane, Australia",
      responsibilities: [
        "Manage the lifecycle of maintenance and reliability data products, from solution design and pipeline development to operational support and continuous improvement",
        "Ensure the reliability, quality, and availability of data assets by proactively resolving pipeline issues and implementing preventative controls",
        "Partner with business stakeholders to deliver new features, optimise existing solutions, and translate operational requirements into scalable data and analytics capabilities",
        "Support the Value Engineering team in assessing asset performance across Copper South Australia (CuSA) production operations",
        "Identify and close performance gaps through data-driven analysis of production processes",
        "Apply hypothesis testing on key operational strategies to identify key performance drivers (KPDs) influencing production performance, informing potential uplift opportunities",
        "Collaborate with the System Dynamics team, Product Owners, and Scrum Masters to test simulation hypotheses and validate modelling assumptions within an agile delivery framework",
        "Contribute to shared code repositories across multiple projects within the same asset-focused portfolio, supporting consistency and reuse of analytical approaches",
      ],
      technologies: ["Python", "SQL", "Git", "Jupyter Notebook", "GitLab", "Amazon SageMaker", "Bitbucket", "Kiro", "Snowflake"],
    },
    {
      title: "Data Scientist",
      company: "Sedgwick",
      duration: "Sep 2024 - Aug 2026",
      location: "Brisbane, Australia",
      responsibilities: [
        "Led design and delivery of a production ML system for catastrophe claims forecasting, shifting operations from reactive to proactive day-one visibility of claim volumes during live events",
        "Applied a combination of machine learning and actuarial methods to significantly improve early forecasting accuracy across multiple catastrophe types",
        "Liaised directly with insurer and internal stakeholders to identify opportunities for ML and data science, translating business requirements into technical solutions",
        "Developed automated geographic detection of catastrophe-affected areas using weather data, achieving 95%+ recall",
        "Built and maintained dashboards and reporting for internal and client-facing use during live catastrophe events",
        "Automated recurring data and analysis workflows, reducing manual effort and improving consistency across reporting",
        "Presented system architecture, validation approach, and business impact to CEO and COO on delivery",
        "Provided technical guidance and mentorship to junior data scientists and analysts",
      ],
      technologies: ["Python", "SQL", "Snowflake", "Power BI", "Azure DevOps", "HEX", "Git", "VS Code"],
    },
    {
      title: "Pricing Analyst - Motor Insurance",
      company: "Auto & General Insurance",
      duration: "Nov 2021 - Sep 2024",
      location: "Brisbane, Australia",
      responsibilities: [
        "Developed and maintained GLMs for motor insurance pricing with geospatial variables and driving behaviour metrics",
        "Performed exploratory data analysis using LightGBM and SHAP values to inform feature engineering",
        "Designed and analysed A/B tests measuring impact on conversion rates and portfolio profitability",
        "Built automated data pipelines using Python and SQL for large-scale insurance data processing",
        "Conducted rate change analysis and financial forecasting, presenting recommendations to senior leadership",
      ],
      technologies: ["Python", "R", "SQL", "GCP", "Vertex AI", "SAS", "MapInfo", "Git", "Jupyter Notebook"],
    },
    {
      title: "Teaching Assistant",
      company: "University of Queensland",
      duration: "Feb 2021 - Nov 2021",
      location: "Brisbane, Australia",
      responsibilities: [
        "Ran tutorials and practicals for STAT1201 Analysis of Scientific Data, COSC2500 Numerical Methods in Computational Science, STAT2004 Statistical Modelling & Analysis, and STAT3500 Problems & Applications in Modern Statistics",
        "Provided technical and IT support for online and on-campus lectures",
        "Offered academic support to first and second-year students, and marked assessments and assignments",
      ],
      technologies: ["Statistics", "Numerical Methods", "Teaching"],
    },
  ];

  return (
    <Section id="experience" number="02" title="Experience" subtitle="My professional journey">
      <ol className="relative border-l border-line ml-2 md:ml-0">
        {experiences.map((exp, index) => (
          <motion.li
            key={index}
            className="relative pl-8 md:pl-12 pb-12 last:pb-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            {/* Timeline node */}
            <span
              className={`absolute -left-[7px] top-8 w-3.5 h-3.5 rounded-full border-2 border-canvas ${
                index === 0 ? "bg-accent ring-4 ring-accent/20" : "bg-line"
              }`}
              aria-hidden="true"
            ></span>

            <Card hover>
              <div className="md:flex md:items-start md:justify-between md:gap-6 mb-4">
                <div>
                  <h3 className="text-2xl font-semibold flex items-center gap-2">
                    <HiBriefcase className="text-accent shrink-0" size={20} aria-hidden="true" />
                    {exp.title}
                  </h3>
                  <p className="text-lg text-accent mt-1">{exp.company}</p>
                </div>
                <p className="font-mono text-xs text-muted mt-2 md:mt-1.5 md:text-right shrink-0">
                  {exp.duration} • {exp.location}
                </p>
              </div>

              <ul className="space-y-2.5 mb-5 text-muted leading-relaxed">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-accent mr-3 mt-[0.6rem] w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true"></span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 font-mono text-xs border border-line bg-raised/60 text-ink/80 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Card>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
