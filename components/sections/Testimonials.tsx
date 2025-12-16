"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Adapty SDK made integrating in-app purchases a walk in the park. With just a few lines of code, I was able to implement subscriptions seamlessly for both iOS and Android.",
    author: "Magnús Ólafsson",
    role: "Chief Technology Officer",
    company: "Smitten",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote:
      "Whether it's A/B testing paywalls, predicting LTV, or analyzing subscription metrics, Adapty is the ultimate toolkit for app success.",
    author: "Ilgar Tali",
    role: "Founder & Chief Vision Officer",
    company: "Smartist",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote:
      "Adapty's analytics provides invaluable insights into our app's performance. With detailed real-time metrics like revenue, ARPU, and churn rate, we make informed decisions.",
    author: "Nikolay Chebotarev",
    role: "Head of UA",
    company: "Moonly.app",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face",
  },
];

export default function Testimonials() {
  return (
    <Section id="cases" className="bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
          Trusted for usability and customer service
        </h2>
        <p className="text-xl text-gray-700 font-semibold">
          Based on 500+ reviews from real customers
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card hover className="h-full flex flex-col relative">
              <Quote className="absolute top-6 right-6 w-12 h-12 text-[#6720FF]/20" />
              <div className="flex items-center mb-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-bold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    {testimonial.role}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 mb-6 flex-grow italic font-medium leading-relaxed">
                {testimonial.quote}
              </p>
              <div className="pt-4 border-t border-gray-100">
                <div className="text-sm font-bold text-[#6720FF]">
                  {testimonial.company}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
