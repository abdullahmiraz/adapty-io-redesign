"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { Zap, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-[#6720FF]/10 via-white to-[#8b5cf6]/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(103,32,255,0.1),transparent_50%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#6720FF]/10 rounded-full text-[#6720FF] font-bold text-sm mb-6">
              <Zap className="w-4 h-4" />
              Trusted by 15,000+ apps worldwide
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold text-gray-900 mb-6 leading-tight">
              Revenue management for{" "}
              <span className="gradient-text">in-app purchases</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-700 mb-10 leading-relaxed font-medium"
          >
            Save months on integrating subscriptions and double your app revenue
            with paywall management. Process{" "}
            <span className="font-bold text-[#6720FF]">$2B+</span> in
            subscription revenue annually.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <Button href="#demo" size="lg" className="group">
              Book a demo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              href="#docs"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              View Documentation
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop"
                alt="Dashboard preview"
                width={1200}
                height={600}
                className="w-full h-auto"
                priority
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12"
          >
            <p className="text-sm text-gray-500 mb-6 font-semibold">
              Trusted by the world&apos;s largest app publishers
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
              {["Feeld", "Bumble", "Weewoo", "AppNation", "Smitten"].map(
                (brand, i) => (
                  <div
                    key={i}
                    className="text-gray-600 font-bold text-lg hover:text-[#6720FF] transition-colors"
                  >
                    {brand}
                  </div>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
