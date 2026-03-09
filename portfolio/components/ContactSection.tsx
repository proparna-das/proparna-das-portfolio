"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, MapMapPin, Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="bg-gray-950 text-white relative py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-[300px] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-red-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white">
                Let&apos;s build <br /> something{" "}
                <span className="text-red-500">extraordinary</span>.
              </h2>
              <p className="text-gray-400 text-lg max-w-md mb-12">
                Available for freelance opportunities and full-time roles.
                Let&apos;s turn your vision into a realistic, high-performance
                digital product.
              </p>

              <div className="space-y-6">
                <a
                  href="mailto:hello@example.com"
                  className="group flex items-center gap-4 text-gray-300 hover:text-white transition-colors text-lg"
                >
                  <div className="w-12 h-12 rounded-full glass bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-500 transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  hello@example.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className="bg-white/5 backdrop-blur-md rounded-[2.5rem] p-8 md:p-12 border border-white/10 shadow-2xl">
              <h3 className="text-2xl font-semibold mb-8">Send a Message</h3>

              <div className="space-y-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                <button className="w-full group relative px-8 py-5 bg-red-600 text-white font-semibold rounded-xl overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(220,38,38,0.3)] mt-4">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Send Message
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-red-700 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out z-0"></div>
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Simple Footer */}
        <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>
            © {new Date().getFullYear()} Modern Portfolio. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href="#" className="hover:text-white transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
