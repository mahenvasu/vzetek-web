"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-32 relative overflow-hidden bg-background">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent skew-x-12" />

            <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
                <div className="md:w-1/2">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-sm font-bold tracking-widest text-primary mb-4 uppercase">Our Mission</h2>
                        <h3 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
                            Pioneering <span className="text-white">hybrid quantum-classical AI</span>.
                        </h3>
                        <p className="text-xl text-gray-400 leading-relaxed mb-6">
                            We believe the future of intelligence lies at the intersection of quantum mechanics and deep learning. VZETEK is building the bridge to that future.
                        </p>
                    </motion.div>
                </div>

                <div className="md:w-1/2 w-full">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative aspect-square md:aspect-video rounded-3xl overflow-hidden bg-surface border border-white/10"
                    >
                        {/* Placeholder for Team Photo */}
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
                            <span className="text-gray-600 font-mono text-sm">[Team Photo Placeholder]</span>
                        </div>

                        {/* Overlay Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
                            <p className="text-white font-bold">The VZETEK Research Team</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
