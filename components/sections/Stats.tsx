"use client";

import React from "react";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { TrendingUp, Users, Zap } from "lucide-react";

const stats = [
  {
    value: "$2B",
    label: "tracked revenue",
    sublabel: "99.99% historical uptime",
    icon: TrendingUp,
    color: "from-[#6720FF] to-[#8b5cf6]",
  },
  {
    value: "0B",
    label: "users served",
    icon: Users,
    color: "from-[#8b5cf6] to-[#a78bfa]",
  },
  {
    value: "0B",
    label: "API calls / month",
    icon: Zap,
    color: "from-[#a78bfa] to-[#c4b5fd]",
  },
];

export default function Stats() {
  return (
    <Section className="bg-gradient-to-br from-[#6720FF] via-[#8b5cf6] to-[#a78bfa] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          Adapty processes subscription revenue with the industry's highest SLA
          Rate
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 relative z-10">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm mb-4">
                <Icon className="w-10 h-10" />
              </div>
              <div className="text-6xl md:text-7xl font-extrabold mb-2">
                {stat.value}
              </div>
              <div className="text-xl opacity-90 font-semibold">
                {stat.label}
              </div>
              {stat.sublabel && (
                <div className="text-sm opacity-75 mt-2 font-medium">
                  {stat.sublabel}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
