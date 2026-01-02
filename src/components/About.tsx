"use client";

import { motion } from "framer-motion";
import { GraduationCap, Palette, Users, Star } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-24 bg-white relative overflow-hidden">
            {/* Decorative Blob */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-yellow-200 to-orange-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Text Content */}
                <motion.div
                    initial={{ x: -30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 mb-6 bg-black/5 px-4 py-2 rounded-full border border-black/5">
                        <GraduationCap size={18} className="text-purple-600" />
                        <span className="text-sm font-bold text-gray-800 uppercase tracking-wide">University Student Venture</span>
                    </div>

                    <h2 className="text-5xl md:text-6xl font-black mb-8 leading-[0.9] text-gray-900">
                        MAKING FASHION <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">
                            ACCESSIBLE FOR ALL
                        </span>
                    </h2>

                    <p className="text-xl text-gray-600 mb-8 leading-relaxed font-light">
                        We are a group of university students with a simple promise:
                        <strong> Style shouldn't cost a fortune.</strong>
                    </p>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                        Custom Kicks started in a dorm room. We realized that custom art was too expensive for the average student. So, we decided to change that. We're bringing high-end customization to the streets of Pakistan at prices that actually make sense.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                            <Palette className="mb-4 text-purple-600" size={32} />
                            <h4 className="font-bold text-xl mb-2">Unleashed Creativity</h4>
                            <p className="text-gray-500 text-sm">Validating every crazy idea you have. No design is too complex.</p>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                            <Users className="mb-4 text-blue-600" size={32} />
                            <h4 className="font-bold text-xl mb-2">Community First</h4>
                            <p className="text-gray-500 text-sm">Built by students, for the culture. We support local artists.</p>
                        </div>
                    </div>
                </motion.div>

                {/* Visual Content - Collage */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="grid grid-cols-2 gap-4">
                        <img
                            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=600&auto=format&fit=crop"
                            className="rounded-3xl shadow-2xl rotate-[-2deg] hover:rotate-0 transition-transform duration-500"
                            alt="Sneaker Art"
                        />
                        <div className="space-y-4 pt-12">
                            <div className="bg-black text-white p-6 rounded-3xl shadow-xl">
                                <Star className="text-yellow-400 mb-2" fill="currentColor" />
                                <p className="font-bold text-lg">"Best thing I bought this semester!"</p>
                                <p className="text-sm opacity-50 mt-2">- Sarah, Lums</p>
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop"
                                className="rounded-3xl shadow-2xl"
                                alt="Galaxy Sneaker"
                            />
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
