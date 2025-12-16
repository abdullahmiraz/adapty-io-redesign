"use client";

import React from "react";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { BarChart3, Zap, Share2, Database, Cloud, Webhook } from "lucide-react";

const integrations = [
  { name: "Amplitude", icon: BarChart3, category: "Analytics" },
  { name: "Mixpanel", icon: BarChart3, category: "Analytics" },
  { name: "Firebase", icon: Zap, category: "Analytics" },
  { name: "Facebook Ads", icon: Share2, category: "Attribution" },
  { name: "Google Ads", icon: Share2, category: "Attribution" },
  { name: "AppFlyer", icon: Share2, category: "Attribution" },
  { name: "Amazon S3", icon: Database, category: "Storage" },
  { name: "Google Cloud", icon: Cloud, category: "Storage" },
  { name: "Webhooks", icon: Webhook, category: "Custom" },
];

export default function Integrations() {
  return (
    <Section id="resources" className="bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
          Sync purchase data with other services
        </h2>
        <p className="text-xl text-gray-700 font-semibold max-w-3xl mx-auto">
          Forward subscription events to analytics and attribution services
          without coding. Seamless integration with 30+ popular tools.
        </p>
      </motion.div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
        {integrations.map((integration, index) => {
          const Icon = integration.icon;
          return (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
            >
              <Card hover className="text-center p-4">
                <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-br from-[#6720FF] to-[#8b5cf6] flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-sm font-bold text-gray-900">
                  {integration.name}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {integration.category}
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
        className="text-center mt-12"
      >
        <p className="text-gray-600 font-semibold mb-4">
          And many more integrations available
        </p>
        <Button href="#integrations" variant="outline" size="md">
          View all integrations
        </Button>
      </motion.div>
    </Section>
  );
}
