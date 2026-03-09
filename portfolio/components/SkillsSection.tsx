"use client";

import { motion } from "framer-motion";
import {
  MonitorSmartphone,
  Terminal,
  Database,
  Cpu,
  Layers,
  Zap,
} from "lucide-react";

const skills = [
  {
    title: "Frontend Engineering",
    description:
      "Building responsive, modern interfaces using React, Next.js, and TypeScript.",
    icon: <MonitorSmartphone className="w-6 h-6 text-red-500" />,
  },
  {
    title: "Backend Services",
    description:
      "Architecting scalable APIs with Node.js, Express, and modern serverless setups.",
    icon: <Terminal className="w-6 h-6 text-red-500" />,
  },
  {
    title: "Database Design",
    description:
      "Structuring and optimizing data using PostgreSQL, MongoDB, and Prisma.",
    icon: <Database className="w-6 h-6 text-red-500" />,
  },
  {
    title: "AI Integrations",
    description:
      "Implementing LLM and ML features for smart, data-driven user experiences.",
    icon: <Cpu className="w-6 h-6 text-red-500" />,
  },
  {
    title: "System Architecture",
    description:
      "Designing robust, realistic and maintainable system designs for complex apps.",
    icon: <Layers className="w-6 h-6 text-red-500" />,
  },
  {
    title: "Performance Optimization",
    description:
      "Maximizing speed and efficiency via caching, edge computing, and clean code.",
    icon: <Zap className="w-6 h-6 text-red-500" />,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

export default function SkillsSection() {
  return (
    <section className="py-32 px-6 sm:px-12 bg-[#fafafa] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
              Technical <span className="text-red-600">Expertise</span>
            </h2>
            <p className="text-lg text-gray-600">
              A specialized skill set tailored for building the next generation
              of web applications. Realistic, scalable, and focused on
              delivering a premier user experience.
            </p>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-red-100 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {skill.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
