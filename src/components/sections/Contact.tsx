"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import GlassCard from "@/components/ui/GlassCard";
import { HiMail } from "react-icons/hi";
import { SiLinkedin, SiGithub } from "react-icons/si";

export default function Contact() {
  const contacts = [
    {
      icon: HiMail,
      label: "Email",
      value: "Get in touch",
      href: "mailto:minh.ngn@protonmail.com",
      color: "text-accent",
    },
    {
      icon: SiLinkedin,
      label: "LinkedIn",
      value: "Connect with me",
      href: "https://linkedin.com/in/minhimal",
      color: "text-accent",
    },
    {
      icon: SiGithub,
      label: "GitHub",
      value: "View my code",
      href: "https://github.com/argminh",
      color: "text-accent",
    },
  ];

  return (
    <Section id="contact" number="05" title="Let's Connect" subtitle="I'm open to new opportunities and collaborations">
      <div className="grid md:grid-cols-3 gap-6">
        {contacts.map((contact, index) => (
          <motion.a
            key={index}
            href={contact.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="block group"
          >
            <GlassCard className="h-full cursor-pointer group-hover:-translate-y-1 group-hover:border-accent/50">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent-soft mb-6">
                <contact.icon size={22} className={contact.color} />
              </span>
              <h3 className="text-2xl font-semibold mb-1">{contact.label}</h3>
              <p className="text-muted break-all flex items-center gap-2">
                {contact.value}
                <span className="text-accent transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </p>
            </GlassCard>
          </motion.a>
        ))}
      </div>

    </Section>
  );
}
