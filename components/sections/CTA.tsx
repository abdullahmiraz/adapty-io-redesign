"use client";

import React from "react";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <Section className="bg-gradient-to-br from-[#6720FF] via-[#8b5cf6] to-[#a78bfa] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-4xl mx-auto relative z-10"
      >
        <div className="inline-flex items-center gap-2 mb-6">
          <Sparkles className="w-6 h-6" />
          <span className="text-lg font-bold">Ready to get started?</span>
        </div>
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
          Get started today or schedule a demo for your personal onboarding
        </h2>
        <p className="text-xl mb-8 opacity-90 font-semibold">
          Join 15,000+ apps already using Adapty to grow their subscription
          revenue
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            href="#signup"
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto group"
          >
            Start for free
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            href="#demo"
            variant="outline"
            size="lg"
            className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/20"
          >
            Schedule a demo
          </Button>
        </div>
      </motion.div>
    </Section>
  );
}
