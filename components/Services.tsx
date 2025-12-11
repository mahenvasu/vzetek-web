"use client";

import { motion } from "framer-motion";
import { Cpu, Zap, Layers, ArrowRight } from "lucide-react";

const services = [
    {
        title: "Quantum Simulation",
        description: "High-fidelity qubit emulation for testing next-gen algorithms before deployment.",
        icon: Cpu,
        color: "text-primary",
    },
    {
        title: "ML Optimization",
        description: "Hybrid quantum-classical optimizers designed to accelerate learning on massive datasets.",
        icon: Zap,
        color: "text-secondary",
    },
    {
        title: "DL Frameworks",
        description: "Scalable tensor-network based deep learning architectures for complex problem solving.",
        icon: Layers,
        color: "text-accent",
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 relative bg-background">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 md:mb-24"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        <span className="text-gradient-cyan">Core Capabilities</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl text-lg">
                        Leveraging quantum mechanics to solve problems beyond the reach of classical computing.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative p-8 rounded-2xl bg-surface border border-white/5 hover:border-white/10 transition-colors"
                        >
                            {/* Hover Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

                            <div className="relative z-10">
                                <div className={`p-3 rounded-lg bg-white/5 w-fit mb-6 ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                                    <service.icon className="w-8 h-8" />
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                    {service.title}
                                </h3>

                                <p className="text-gray-400 mb-6 leading-relaxed">
                                    {service.description}
                                </p>

                                <a href="#" className="inline-flex items-center text-sm font-medium text-white/70 hover:text-white transition-colors group/link">
                                    Learn more
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
