"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const jobs = [
    { role: "Quantum Research Scientist", location: "San Francisco / Remote", type: "Full-time" },
    { role: "Senior Frontend Engineer", location: "Remote", type: "Full-time" },
    { role: "ML Infrastructure Engineer", location: "New York", type: "Full-time" },
];

export default function Careers() {
    return (
        <section id="careers" className="py-24 bg-surface">
            <div className="container mx-auto px-6 max-w-4xl">
                <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">Join the Quantum Revolution</h2>

                <div className="space-y-4">
                    {jobs.map((job, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group flex flex-col md:flex-row items-center justify-between p-6 rounded-xl bg-background border border-white/5 hover:border-primary/50 transition-all duration-300 cursor-pointer"
                        >
                            <div>
                                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{job.role}</h3>
                                <p className="text-sm text-gray-500 mt-1">{job.location} · {job.type}</p>
                            </div>
                            <div className="mt-4 md:mt-0 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0">
                                <ArrowRight className="text-primary w-6 h-6" />
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <a href="#" className="inline-block px-8 py-3 text-sm font-medium text-black bg-white rounded-full hover:bg-gray-200 transition-colors">
                        View All Positions
                    </a>
                </div>
            </div>
        </section>
    );
}
