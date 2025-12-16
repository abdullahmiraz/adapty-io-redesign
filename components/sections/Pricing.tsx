"use client";

import React from "react";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for getting started",
    features: [
      "Up to $10K MRR",
      "Basic analytics",
      "Paywall builder",
      "Email support",
    ],
    cta: "Get started",
    popular: false,
  },
  {
    name: "Growth",
    price: "$99",
    description: "For growing apps",
    features: [
      "Up to $100K MRR",
      "Advanced analytics",
      "A/B testing",
      "Priority support",
      "Custom integrations",
    ],
    cta: "Start free trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large teams",
    features: [
      "Unlimited MRR",
      "AI predictions",
      "Dedicated support",
      "Custom SLA",
      "On-premise option",
    ],
    cta: "Contact sales",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <Section id="pricing" className="bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-[#6720FF]" />
          <span className="text-[#6720FF] font-bold">Pricing</span>
        </div>
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
          Simple, transparent pricing
        </h2>
        <p className="text-xl text-gray-700 font-semibold">
          Choose the plan that fits your needs
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={plan.popular ? "md:-mt-4 md:mb-4" : ""}
          >
            <Card
              hover
              className={`h-full flex flex-col ${
                plan.popular
                  ? "border-2 border-[#6720FF] shadow-xl shadow-[#6720FF]/20"
                  : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-[#6720FF] to-[#8b5cf6] text-white px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <div className="mb-2">
                  <span className="text-4xl font-extrabold text-gray-900">
                    {plan.price}
                  </span>
                  {plan.price !== "Free" && plan.price !== "Custom" && (
                    <span className="text-gray-600 font-semibold">/month</span>
                  )}
                </div>
                <p className="text-gray-600 font-medium">{plan.description}</p>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="w-5 h-5 text-[#6720FF] mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                href="#signup"
                variant={plan.popular ? "primary" : "outline"}
                size="lg"
                className="w-full"
              >
                {plan.cta}
              </Button>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
