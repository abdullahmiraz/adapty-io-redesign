"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import { TrendingUp, Users, DollarSign, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

const useCases = [
  {
    title: "Productivity App",
    metric: "+50% in total revenue",
    description:
      "How pricing tests unlocked app's potential and doubled subscription revenue.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    icon: TrendingUp,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Photo & Video",
    metric: "Over 30% MRR growth",
    description:
      "How to boost revenue with the right experiments and optimization strategies.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    icon: DollarSign,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Travel App",
    metric: "+102% ARPU growth",
    description:
      "New onboarding and pricing strategy doubled revenue per user in 3 months.",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop",
    icon: Users,
    color: "from-green-500 to-emerald-500",
  },
];

export default function UseCases() {
  return (
    <Section className="bg-gradient-to-b from-[#6720FF]/5 to-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
          Real cases of our customers
        </h2>
        <p className="text-xl text-gray-700 font-semibold">
          See how apps are growing revenue with Adapty
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {useCases.map((case_, index) => {
          const Icon = case_.icon;
          return (
            <motion.div
              key={case_.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover className="h-full overflow-hidden p-0">
                <div className="relative h-48">
                  <Image
                    src={case_.image}
                    alt={case_.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-gradient-to-r ${case_.color} text-white text-sm font-bold mb-2`}
                    >
                      <Icon className="w-4 h-4" />
                      {case_.metric}
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {case_.title}
                    </h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 mb-4 font-medium leading-relaxed">
                    {case_.description}
                  </p>
                  <Button
                    href="#"
                    variant="ghost"
                    size="sm"
                    className="group w-full justify-start"
                  >
                    Read more
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <Button href="#cases" variant="outline" size="lg">
          Read all cases
        </Button>
      </motion.div>
    </Section>
  );
}
