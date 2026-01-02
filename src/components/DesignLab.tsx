"use client";

import { motion } from "framer-motion";
import { MessageSquare, Wand2 } from "lucide-react";

export default function DesignLab() {
    return (
        <section id="design-lab" className="py-24 bg-gray-900 text-white relative overflow-hidden">
            {/* Abstract Shapes */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[rgb(var(--accent))] opacity-10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center justify-center p-4 bg-gray-800 rounded-full mb-8">
                        <Wand2 className="w-8 h-8 text-[rgb(var(--accent-secondary))]" />
                    </div>

                    <h2 className="text-4xl md:text-6xl font-black mb-6">
                        DON'T LIKE THESE? <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[rgb(var(--accent-secondary))] to-[rgb(var(--accent))]">
                            CREATE YOUR OWN.
                        </span>
                    </h2>

                    <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                        Our artists can paint <strong>ANYTHING</strong>. Send us a picture, a doodle, or a mood board.
                        We turn your imagination into wearable art.
                    </p>

                    <a
                        href="https://wa.me/923268923781?text=Hi%20Custom%20Kicks!%20I%20have%20a%20custom%20design%20idea."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-colors"
                    >
                        <MessageSquare size={20} />
                        Chat with Artist on WhatsApp
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
