"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import { Rocket, DollarSign, BarChart, Palette } from "lucide-react";

const benefits = [
  {
    title: "Increase subscription revenue without app releases",
    description:
      "Manage, target, localize and personalize paywalls without leaving your browser. Update your monetization strategy in real-time.",
    icon: Rocket,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
  {
    title: "Cut refund rate by 40%",
    description:
      "Stop losing revenue on refunds – Adapty automatically shares user activity data with Apple for refund requests and reduces it significantly.",
    icon: DollarSign,
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
  },
  {
    title: "Know your subscription numbers at any moment",
    description:
      "Measure your in-app economy from trials to refunds with a ready-to-go, real-time subscription BI dashboard.",
    icon: BarChart,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
  {
    title: "No-code paywall builder",
    description:
      "Build beautiful native paywalls for iOS, Android, Flutter, and React Native without a dev team. Launch in minutes, not weeks.",
    icon: Palette,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  },
];

export default function Benefits() {
  return (
    <Section className="bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
          Increase app revenue fast
        </h2>
        <p className="text-2xl text-gray-700 font-semibold">
          Powerful features to grow your subscription business
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover className="h-full overflow-hidden p-0">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={benefit.image}
                    alt={benefit.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#6720FF]/80 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed font-medium">
                    {benefit.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
