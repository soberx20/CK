"use client";

import { motion } from "framer-motion";

const team = [
    {
        name: "Aaqib",
        role: "Co-Founder & Operations",
        color: "bg-blue-100",
        image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=400&auto=format&fit=crop" // Placeholder portrait
    },
    {
        name: "Ammar",
        role: "Lead Artist & Creative",
        color: "bg-purple-100",
        image: "https://images.unsplash.com/photo-1542596768-5d1d21f1cf06?q=80&w=400&auto=format&fit=crop" // Placeholder portrait
    },
];

export default function Team() {
    return (
        <section id="team" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-[rgb(var(--accent))] font-bold uppercase tracking-widest text-sm">The Creators</span>
                    <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">MEET THE TEAM</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        The creative minds turning your shoes into art.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-16">
                    {team.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="text-center group relative w-full sm:w-72"
                        >
                            <div className="aspect-square rounded-3xl overflow-hidden mb-6 relative">
                                <div className={`absolute inset-0 ${member.color} opacity-20`}></div>
                                {/* 
                     Ideally we would use the real photos here. 
                     For now using a colorful gradient placeholder with initials if image fails,
                     But using the Unsplash links provided in array.
                 */}
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                                />
                            </div>

                            <h3 className="text-2xl font-black text-gray-900">{member.name}</h3>
                            <p className="text-[rgb(var(--accent))] font-bold text-sm uppercase tracking-wider mt-1">
                                {member.role}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
