"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import { Code2, Smartphone, Globe, Layers, Gamepad2, Zap } from "lucide-react";

const sdks = [
  { name: "Swift", icon: Zap, color: "from-orange-500 to-red-500" },
  { name: "Kotlin", icon: Code2, color: "from-purple-500 to-indigo-500" },
  {
    name: "React Native",
    icon: Smartphone,
    color: "from-blue-500 to-cyan-500",
  },
  { name: "Flutter", icon: Globe, color: "from-blue-400 to-blue-600" },
  { name: "Unity", icon: Gamepad2, color: "from-gray-600 to-gray-800" },
  { name: "Web API", icon: Layers, color: "from-green-500 to-emerald-500" },
];

const codeExample = `// Your app's code
import Adapty

do {
  try await Adapty.activate("PUBLIC_SDK_KEY")
  
  // Make a purchase, Adapty handles the rest
  let purchaseResult = try await Adapty.makePurchase(product)
  // successful purchase
} catch {
  // handle the error
}`;

export default function SDKShowcase() {
  return (
    <Section id="docs" className="bg-gradient-to-b from-[#6720FF]/5 to-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
          Integrate in-app purchases with a few lines of code
        </h2>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto font-semibold">
          Integrate IAPs within a few hours without server coding. Adapty
          handles the correct subscription state, taking everything under the
          hood.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100 font-mono text-sm overflow-x-auto border-0 shadow-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <pre className="whitespace-pre-wrap text-[13px] leading-relaxed">
              {codeExample}
            </pre>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-6">
            Get the SDK for your platform
          </h3>
          <p className="text-gray-700 mb-8 font-medium">
            100% Open Source SDKs available for all major platforms. Quick
            integration, comprehensive documentation.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {sdks.map((sdk, index) => {
              const Icon = sdk.icon;
              return (
                <motion.div
                  key={sdk.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer"
                >
                  <Card hover className="text-center">
                    <div
                      className={`w-16 h-16 mx-auto mb-3 rounded-xl bg-gradient-to-br ${sdk.color} flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="font-bold text-gray-900">{sdk.name}</div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
      >
        <Image
          src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&h=600&fit=crop"
          alt="Code editor"
          width={1200}
          height={600}
          className="w-full h-auto"
        />
      </motion.div>
    </Section>
  );
}
