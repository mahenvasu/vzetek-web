"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import QuantumParticles from "./QuantumParticles";

export default function Hero() {
    return (
        <section className="relative flex items-center justify-center min-h-screen overflow-hidden bg-background">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/10 via-background to-background z-0" />
            <QuantumParticles />

            <div className="container relative z-10 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col items-center"
                >
                    {/* Logo/Icon Animation */}
                    <motion.div
                        className="w-24 h-24 mb-6 relative"
                        animate={{
                            rotate: [0, 180, 360],
                            scale: [1, 1.1, 1]
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                        {/* Abstract V-Qubit Shape */}
                        <div className="absolute inset-0 border-4 border-primary/30 rounded-full animate-[spin_10s_linear_infinite]" />
                        <div className="absolute inset-4 border-4 border-secondary/50 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                        <div className="absolute inset-[30%] bg-white rounded-full blur-[20px] opacity-20 animate-pulse" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">V</span>
                        </div>
                    </motion.div>

                    {/* Title */}
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                            VZETEK
                        </span>
                    </h1>

                    <h2 className="text-xl md:text-3xl font-light italic text-primary/80 mb-8 tracking-wide">
                        Entangling Tomorrow
                    </h2>

                    <p className="max-w-2xl text-lg text-gray-400 mb-10 leading-relaxed">
                        Quantum AI/ML/DL: Revolutionizing Entanglement for Tomorrow's Intelligence.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <Link
                            href="#solutions"
                            className="px-8 py-4 text-base font-medium text-black bg-accent rounded-full hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(0,255,136,0.3)]"
                        >
                            Get Started
                        </Link>
                        <Link
                            href="#explore"
                            className="px-8 py-4 text-base font-medium text-primary border border-primary/50 rounded-full hover:bg-primary/10 hover:border-primary transition-all duration-300 backdrop-blur-sm"
                        >
                            Explore Solutions
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-0.5 h-16 bg-gradient-to-b from-primary/0 via-primary to-primary/0" />
            </motion.div>
        </section>
    );
}
