"use client";

import { Twitter, Linkedin, Github } from "lucide-react";
import QuantumParticles from "./QuantumParticles";

export default function Footer() {
    return (
        <footer className="relative bg-black pt-24 pb-12 overflow-hidden border-t border-white/10">
            <div className="absolute inset-0 opacity-30">
                <QuantumParticles />
            </div>

            <div className="container relative z-10 mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start mb-16">
                    <div className="mb-8 md:mb-0">
                        <span className="text-2xl font-bold tracking-widest text-white block mb-2">VZETEK</span>
                        <p className="text-gray-500 text-sm max-w-xs">
                            Quantum AI/ML/DL: Revolutionizing Entanglement for Tomorrow's Intelligence.
                        </p>
                    </div>

                    <div className="flex space-x-12">
                        <div>
                            <h4 className="font-bold text-white mb-4">Product</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><a href="#" className="hover:text-primary transition-colors">Simulation</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Optimization</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Frameworks</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-white mb-4">Company</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
                    <div className="text-xs text-gray-600 mb-4 md:mb-0">
                        © {new Date().getFullYear()} VZETEK Inc. All rights reserved.
                    </div>

                    <div className="flex space-x-6">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
