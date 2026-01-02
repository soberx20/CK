"use client";

import { motion } from "framer-motion";
import { Palette, ShieldCheck, GraduationCap } from "lucide-react";

const features = [
    {
        title: "Unlimited Customization",
        description: "Send us any design, reference, or wild idea. We'll paint it on your sneakers with precision.",
        icon: Palette,
    },
    {
        title: "Premium Quality",
        description: "We use durable canvas shoes and high-quality paints sealed with water-resistant coating.",
        icon: ShieldCheck,
    },
    {
        title: "Student-Led Venture",
        description: "Support a local university startup. Passionate creators turning hustles into masterpieces.",
        icon: GraduationCap,
    },
];

export default function Features() {
    return (
        <section className="py-20 bg-black text-white border-t border-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose Custom Kicks?</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        More than just shoes, we deliver art that you can wear.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            className="p-8 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-[rgb(var(--accent))] transition-colors group"
                        >
                            <div className="w-14 h-14 bg-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[rgb(var(--accent))] transition-colors">
                                <feature.icon className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
