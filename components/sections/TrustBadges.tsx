"use client";

import React from "react";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { Shield, Zap, MessageCircle, Building2 } from "lucide-react";

const badges = [
  {
    label: "SOC2 verified",
    icon: Shield,
    description: "Enterprise-grade security",
    color: "from-[#6720FF] to-[#8b5cf6]",
  },
  {
    label: "99.99% SLA",
    icon: Zap,
    description: "Industry-leading uptime",
    color: "from-[#8b5cf6] to-[#a78bfa]",
  },
  {
    label: "24/7 Support",
    icon: MessageCircle,
    description: "Always here to help",
    color: "from-[#a78bfa] to-[#c4b5fd]",
  },
  {
    label: "Enterprise-grade",
    icon: Building2,
    description: "Built for scale",
    color: "from-[#c4b5fd] to-[#ddd6fe]",
  },
];

export default function TrustBadges() {
  return (
    <Section className="bg-gradient-to-b from-white to-[#6720FF]/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Enterprise-grade platform
        </h2>
        <p className="text-xl text-gray-700 font-semibold">
          Secure, reliable, and always available
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {badges.map((badge, index) => {
          const Icon = badge.icon;
          return (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center"
            >
              <div
                className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${badge.color} flex items-center justify-center shadow-lg`}
              >
                <Icon className="w-10 h-10 text-white" />
              </div>
              <div className="text-lg font-bold text-gray-900 mb-1">
                {badge.label}
              </div>
              <div className="text-sm text-gray-600 font-medium">
                {badge.description}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
