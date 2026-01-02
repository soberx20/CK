"use client";

import { motion } from "framer-motion";

const steps = [
    {
        num: "01",
        title: "Browse or Imagine",
        description: "Pick a design from our gallery or find inspiration online. If you can imagine it, we can paint it.",
    },
    {
        num: "02",
        title: "Connect",
        description: "DM us on Instagram or WhatsApp with your idea, shoe size, and preferences.",
    },
    {
        num: "03",
        title: "Create",
        description: "Our artists get to work. We hand-paint your shoes with premium materials and seal them.",
    },
    {
        num: "04",
        title: "Deliver",
        description: "We ship your custom kicks straight to your doorstep via secure courier.",
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-black text-white relative overflow-hidden">
            {/* Decorative vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-800 hidden md:block"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <span className="text-[rgb(var(--accent))] font-bold tracking-widest uppercase text-sm">Process</span>
                    <h2 className="text-4xl md:text-5xl font-black mt-2">How It Works</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className={`flex flex-col ${index % 2 === 0 ? 'md:items-end md:text-right' : 'md:items-start md:text-left'} items-center text-center`}
                        >
                            <div className="text-6xl md:text-8xl font-black text-gray-800 mb-4 opacity-50 select-none">
                                {step.num}
                            </div>
                            <h3 className="text-2xl font-bold mb-2 text-white">{step.title}</h3>
                            <p className="text-gray-400 max-w-sm">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
