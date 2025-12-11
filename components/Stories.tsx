"use client";

import { motion } from "framer-motion";

const stories = [
    {
        title: "Entangling Qubits in Real-World ML",
        category: "Research",
        date: "Dec 10, 2025",
        image: "bg-gradient-to-r from-blue-800 to-cyan-900",
    },
    {
        title: "The Future of Hybrid AI Models",
        category: "Insights",
        date: "Nov 28, 2025",
        image: "bg-gradient-to-r from-violet-900 to-purple-900",
    },
];

export default function Stories() {
    return (
        <section id="stories" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">Latest Insights</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {stories.map((story, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="group cursor-pointer"
                        >
                            <div className={`h-64 rounded-2xl mb-6 ${story.image} relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
                                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
                            </div>

                            <div className="flex items-center space-x-4 mb-3 text-sm text-gray-400">
                                <span className="text-primary font-medium">{story.category}</span>
                                <span>•</span>
                                <span>{story.date}</span>
                            </div>

                            <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                                {story.title}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
