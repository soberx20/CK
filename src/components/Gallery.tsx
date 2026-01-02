"use client";

import { motion } from "framer-motion";

const designs = [
    { name: "The Galaxy", color: "bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500" },
    { name: "Street Vibe", color: "bg-gradient-to-br from-gray-900 to-gray-500" },
    { name: "Floral Dream", color: "bg-gradient-to-br from-red-400 to-pink-300" },
    { name: "Anime Hero", color: "bg-gradient-to-br from-orange-500 to-yellow-500" },
    { name: "Neon Lights", color: "bg-gradient-to-br from-blue-400 to-cyan-300" },
    { name: "Retro Wave", color: "bg-gradient-to-br from-pink-500 to-purple-800" },
    { name: "Minimalist", color: "bg-gray-100" },
    { name: "Abstract Art", color: "bg-gradient-to-tr from-green-400 to-blue-500" },
    { name: "Dark Knight", color: "bg-black border border-gray-700" },
    { name: "Ocean Breeze", color: "bg-gradient-to-b from-blue-300 to-blue-600" },
];

export default function Gallery() {
    return (
        <section id="gallery" className="py-20 bg-background text-foreground">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-end justify-between mb-12">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-black mb-2 uppercase italic tracking-tighter">
                            The Collection
                        </h2>
                        <p className="text-gray-500 text-lg">Some of our signature custom works.</p>
                    </div>
                    <div className="mt-4 md:mt-0">
                        <a href="#" className="text-[rgb(var(--accent))] font-bold hover:underline">
                            View all on Instagram &rarr;
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {designs.map((design, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer shadow-lg"
                        >
                            <div className={`absolute inset-0 ${design.color} transition-transform duration-500 group-hover:scale-110`}></div>

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>

                            <div className="absolute bottom-0 left-0 p-4 w-full bg-gradient-to-t from-black/80 to-transparent">
                                <p className="text-white font-bold text-sm md:text-base truncate">
                                    {design.name}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
