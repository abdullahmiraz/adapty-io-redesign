"use client";

import React from "react";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import { Code, BarChart3, Target, CheckCircle2 } from "lucide-react";

const features = [
  {
    title: "For Developers",
    icon: Code,
    items: ["Subscriptions SDK", "Remote config", "Fallback paywalls"],
    gradient: "from-[#6720FF] to-[#8b5cf6]",
  },
  {
    title: "For App Owners",
    icon: BarChart3,
    items: [
      "Revenue analytics",
      "LTV analytics",
      "AI LTV and revenue predictions",
    ],
    gradient: "from-[#8b5cf6] to-[#a78bfa]",
  },
  {
    title: "For Marketers",
    icon: Target,
    items: ["A/B testing", "No-code Builder", "Localizations", "Targeting"],
    gradient: "from-[#a78bfa] to-[#c4b5fd]",
  },
];

export default function Features() {
  return (
    <Section
      id="product"
      className="bg-gradient-to-b from-white to-[#6720FF]/5"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
          Help your team run the mobile subscription business.
        </h2>
        <p className="text-2xl text-gray-700 font-semibold">
          Faster and cheaper.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover className="h-full">
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <ul className="space-y-3">
                  {feature.items.map((item, i) => (
                    <li
                      key={i}
                      className="text-gray-700 flex items-center font-medium"
                    >
                      <CheckCircle2 className="text-[#6720FF] mr-3 w-5 h-5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
