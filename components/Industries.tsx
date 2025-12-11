"use client";

import { motion } from "framer-motion";
import { Landmark, HeartPulse, Smartphone, Server } from "lucide-react";

const industries = [
    {
        name: "Finance",
        desc: "Portfolio optimization and risk analysis at quantum speeds.",
        icon: Landmark,
        image: "from-blue-900 to-indigo-900",
    },
    {
        name: "Healthcare",
        desc: "Accelerating drug discovery and genomic sequencing.",
        icon: HeartPulse,
        image: "from-purple-900 to-fuchsia-900",
    },
    {
        name: "Technology",
        desc: "Next-gen cryptography and secure communications.",
        icon: Server,
        image: "from-emerald-900 to-teal-900",
    },
    {
        name: "Mobile AI",
        desc: "Edge quantum processing for sophisticated mobile apps.",
        icon: Smartphone,
        image: "from-orange-900 to-red-900",
    },
];

export default function Industries() {
    return (
        <section id="industries" className="py-24 bg-[#0e0e12] border-y border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-6 mb-12">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Industries Transforming</h2>
                    <p className="text-gray-400">Pioneering applications across critical sectors.</p>
                </motion.div>
            </div>

            <div className="relative w-full overflow-x-auto pb-8 hide-scrollbar cursor-grab active:cursor-grabbing">
                <div className="flex px-6 space-x-6 w-max">
                    {industries.map((industry, index) => (
                        <motion.div
                            key={industry.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative w-[300px] md:w-[400px] h-[450px] rounded-3xl p-8 flex flex-col justify-end overflow-hidden group hover:shadow-2xl hover:shadow-${industry.image.split('-')[1]}-500/20 transition-all duration-500`}
                        >
                            {/* Card Background */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${industry.image} opacity-40 group-hover:opacity-60 transition-opacity duration-500`} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                            <div className="relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl w-fit mb-4">
                                    <industry.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">{industry.name}</h3>
                                <p className="text-gray-300 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                    {industry.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
