"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "Quantum E-Commerce",
    category: "Full Stack Application",
    description:
      "A high-performance realistic e-commerce platform built with Next.js App Router, Stripe, and Redis caching.",
    image:
      "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2669&auto=format&fit=crop",
    link: "#",
    github: "#",
  },
  {
    title: "AI Nexus Dashboard",
    category: "Data Visualization",
    description:
      "Real-time analytics dashboard powered by LLMs to process complex datasets instantly.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
    link: "#",
    github: "#",
  },
  {
    title: "FinTech Mobile Suite",
    category: "Mobile First WebApp",
    description:
      "Secure, performant financial application utilizing React Native Web and bank-grade encryption.",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2000&auto=format&fit=crop",
    link: "#",
    github: "#",
  },
  {
    title: "Web3 NFT Marketplace",
    category: "Blockchain Integration",
    description:
      "Decentralized marketplace with smart contracts deployed on Ethereum testnet.",
    image:
      "https://images.unsplash.com/photo-1620325867502-221ddb5b4f2e?q=80&w=2662&auto=format&fit=crop",
    link: "#",
    github: "#",
  },
];

export default function ProjectsSection() {
  return (
    <section className="py-32 px-6 sm:px-12 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8 border-b border-gray-100 pb-10">
          <div>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight">
              Selected <span className="text-red-600">Works</span>
            </h2>
            <p className="text-gray-500 mt-4 text-lg max-w-xl">
              A collection of realistic, production-ready applications
              engineered for performance, scale, and futuristic UX.
            </p>
          </div>
          <button className="text-gray-900 font-semibold hover:text-red-600 transition-colors flex items-center gap-2 group whitespace-nowrap">
            View All Projects
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group flex flex-col"
            >
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden mb-6 bg-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/20 transition-colors duration-500"></div>

                {/* Actions */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <a
                    href={project.github}
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 shadow-lg text-gray-900 transition-transform hover:scale-110"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.link}
                    className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 shadow-lg text-white transition-transform hover:scale-110"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-red-600 mb-2 uppercase tracking-wider">
                  {project.category}
                </p>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 line-clamp-2 text-balance leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
