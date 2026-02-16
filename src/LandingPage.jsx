import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import PageTransition from './components/PageTransition';
import { TextReveal } from './components/TextReveal';
import AnimatedCounter from './components/AnimatedCounter';
import { HoverEffect } from './components/HoverCard';

const features = [
    {
        title: "Predictive AI",
        description: "Machine learning models trained on 10M+ rockfall events to forecast instability patterns.",
        icon: <span className="material-icons text-primary text-3xl">psychology</span>,
    },
    {
        title: "Sensor Network",
        description: "High-density mesh network of geophones and LiDAR scanners ensuring 100% site coverage.",
        icon: <span className="material-icons text-primary text-3xl">hub</span>,
    },
    {
        title: "Real-Time Alerts",
        description: "Instant multi-channel notifications via SMS, siren triggers, and radio integration.",
        icon: <span className="material-icons text-primary text-3xl">notification_important</span>,
    },
    {
        title: "Control Dashboard",
        description: "Centralized command center visualization with 3D terrain mapping and live status.",
        icon: <span className="material-icons text-primary text-3xl">dashboard</span>,
    },
];

const LandingPage = () => {
    return (
        <PageTransition>
            <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased selection:bg-primary selection:text-white">
                {/* Navigation */}
                <nav className="fixed w-full z-50 bg-background-dark/95 backdrop-blur-sm border-b border-white/10 text-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-20">
                            <div className="flex items-center gap-2">
                                <span className="material-icons text-primary text-3xl">landscape</span>
                                <span className="font-bold text-xl tracking-tight">ROCKFALL<span className="text-primary">.AI</span></span>
                            </div>
                            <div className="hidden md:block">
                                <div className="ml-10 flex items-baseline space-x-8">
                                    <a className="hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium" href="#">Technology</a>
                                    <a className="hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium" href="#">Sensors</a>
                                    <a className="hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium" href="#">Case Studies</a>
                                    <Link className="bg-primary hover:bg-primary-dark transition-colors px-5 py-2 rounded text-sm font-bold shadow-lg shadow-primary/20" to="/dashboard">Client Portal</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* 1. Hero Section */}
                <header className="relative bg-stone-dark min-h-[90vh] flex items-center justify-center overflow-hidden">
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                        <img
                            alt="Open pit mine massive excavation site"
                            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                            data-alt="Open pit mine massive excavation site"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsed189pqOssTd-jaIC82vLK3qU0gXiP6nj4wJyDfW_dpU43ySXmBEPYwW7IC-pSpIF9o3AVvL3O8A5VEDCSK3TNZhRf63H5Zw746UhNulRZFmS728gL-73wNMfMWRMImqk1Mprt2kYSSWKWYZqr0HOW4Rfqqt3iXvIBCpt7eRpQaJbiDjhXKsRa31b78Fn1WRYbwzuXNMEkYK2aujGhzpsxzlpQu_9mafDIJBOczt16pJmfkbUcDTsBoscRDYVaBxpcj91gvnKBzW"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>
                    </div>
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
                        <div className="max-w-3xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-sm font-semibold mb-6">
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                SYSTEM LIVE: v4.2 DEPLOYED
                            </div>
                            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
                                <TextReveal text="Stop Rockfall Disasters" className="inline-block mr-2" />
                                <br />
                                <TextReveal text="Before They Strike" className="text-primary inline-block" />
                            </h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.8 }}
                                className="text-xl text-gray-300 mb-10 max-w-2xl font-light"
                            >
                                The world's first predictive AI monitoring system engineered to save lives and protect heavy machinery in active open-pit mines.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8, duration: 0.8 }}
                                className="flex flex-col sm:flex-row gap-4"
                            >
                                <Link to="/dashboard" className="bg-primary hover:bg-primary-dark text-white text-lg font-bold py-4 px-8 rounded shadow-lg shadow-primary/30 transform transition hover:-translate-y-1 flex items-center justify-center gap-2">
                                    See the System in Action
                                    <span className="material-icons">arrow_forward</span>
                                </Link>
                                <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white text-lg font-semibold py-4 px-8 rounded flex items-center justify-center gap-2">
                                    <span className="material-icons text-primary">download</span>
                                    Download Spec Sheet
                                </button>
                            </motion.div>
                        </div>
                    </div>
                    {/* Bottom tickers */}
                    <div className="absolute bottom-0 w-full border-t border-white/10 bg-black/40 backdrop-blur-md py-4">
                        <div className="max-w-7xl mx-auto px-4 flex justify-between text-xs font-mono text-gray-400 uppercase tracking-widest">
                            <span>System Status: Optimal</span>
                            <span>Latency: 12ms</span>
                            <span>Active Sensors: 14,203</span>
                        </div>
                    </div>
                </header>

                {/* 2. Problem-Solution Section */}
                <section className="py-20 bg-background-light dark:bg-background-dark">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch"
                        >
                            {/* Left: The Risk */}
                            <div className="bg-white dark:bg-stone-800 p-10 rounded-lg shadow-xl border-l-8 border-red-600 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-red-600/10 rounded-full blur-2xl"></div>
                                <h2 className="text-red-600 dark:text-red-500 font-bold text-sm tracking-widest uppercase mb-4">The Risk</h2>
                                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Unpredictable Instability</h3>
                                <div className="space-y-8">
                                    <div>
                                        <div className="flex justify-between items-end mb-2">
                                            <span className="text-slate-600 dark:text-slate-300 font-medium">Annual Mining Fatalities (Global)</span>
                                            <span className="text-2xl font-bold text-slate-900 dark:text-white">15,000+</span>
                                        </div>
                                        <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full">
                                            <div className="bg-red-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded border border-slate-100 dark:border-slate-700">
                                            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">$4.2M</div>
                                            <div className="text-sm text-slate-500">Avg. Shutdown Cost / Day</div>
                                        </div>
                                        <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded border border-slate-100 dark:border-slate-700">
                                            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">45%</div>
                                            <div className="text-sm text-slate-500">Caused by Slope Failure</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Right: The Solution */}
                            <div className="bg-surface-dark p-10 rounded-lg shadow-xl border-l-8 border-primary relative overflow-hidden text-white">
                                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
                                <h2 className="text-primary font-bold text-sm tracking-widest uppercase mb-4">The Solution</h2>
                                <h3 className="text-3xl font-bold text-white mb-6">AI-Driven Prevention</h3>
                                <div className="space-y-6">
                                    <p className="text-slate-300 mb-8">
                                        Our proprietary algorithm processes LiDAR and seismic data in real-time to predict failures up to 48 hours before they occur.
                                    </p>
                                    {/* Simple Chart */}
                                    <div className="relative pt-6">
                                        <div className="flex items-end gap-8 h-32 pl-4 border-l border-white/20 border-b pb-4">
                                            <div className="w-1/2 flex flex-col justify-end gap-2 group">
                                                <div className="text-center text-xs text-slate-400">Reactive (Legacy)</div>
                                                <div className="w-full bg-slate-600/50 h-[80%] rounded-t relative group-hover:bg-slate-600 transition-colors">
                                                    <div className="absolute top-2 w-full text-center text-xs font-bold">HIGH RISK</div>
                                                </div>
                                            </div>
                                            <div className="w-1/2 flex flex-col justify-end gap-2 group">
                                                <div className="text-center text-xs text-primary font-bold">Predictive AI</div>
                                                <div className="w-full bg-primary h-[20%] rounded-t relative group-hover:bg-primary-dark transition-colors">
                                                    <div className="absolute -top-6 w-full text-center text-xs font-bold text-primary">SAFE</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="absolute bottom-1 right-0 text-xs text-slate-500">Incident Frequency Comparison</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* 3. Core Capabilities */}
                <section className="py-20 bg-grid-pattern border-t border-slate-200 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">System Architecture</h2>
                            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Industrial-Grade Capabilities</h3>
                        </motion.div>
                        <HoverEffect items={features} />
                    </div>
                </section>

                {/* 4. Stats Bar */}
                <section className="bg-surface-dark py-12 border-y border-white/10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
                            <div className="p-4">
                                <div className="text-4xl lg:text-5xl font-extrabold text-white mb-2"><AnimatedCounter value={99.7} />%</div>
                                <div className="text-primary font-medium uppercase tracking-wider text-sm">System Uptime</div>
                            </div>
                            <div className="p-4">
                                <div className="text-4xl lg:text-5xl font-extrabold text-white mb-2">&lt;<AnimatedCounter value={3} />s</div>
                                <div className="text-primary font-medium uppercase tracking-wider text-sm">Alert Delivery Speed</div>
                            </div>
                            <div className="p-4">
                                <div className="text-4xl lg:text-5xl font-extrabold text-white mb-2"><AnimatedCounter value={500} />+</div>
                                <div className="text-primary font-medium uppercase tracking-wider text-sm">Mines Protected</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5. Technical Credibility */}
                <section className="py-20 bg-background-light dark:bg-background-dark">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Technical Specifications</h2>
                            <p className="text-slate-600 dark:text-slate-400 max-w-2xl">Engineered for extreme environments with sub-millimeter precision.</p>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                            {/* Specs Table */}
                            <div className="bg-white dark:bg-stone-800 rounded-lg shadow overflow-hidden border border-slate-200 dark:border-slate-700">
                                <div className="bg-slate-100 dark:bg-stone-900/50 px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                                    <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                        <span className="material-icons text-primary text-sm">settings_input_component</span>
                                        Sensor Performance
                                    </h3>
                                </div>
                                <div className="divide-y divide-slate-200 dark:divide-slate-700">
                                    <div className="grid grid-cols-2 px-6 py-4 hover:bg-slate-50 dark:hover:bg-stone-700/50 transition-colors">
                                        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">LiDAR Resolution</span>
                                        <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">±2cm @ 500m</span>
                                    </div>
                                    <div className="grid grid-cols-2 px-6 py-4 hover:bg-slate-50 dark:hover:bg-stone-700/50 transition-colors">
                                        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Accelerometer Sensitivity</span>
                                        <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">0.001g</span>
                                    </div>
                                    <div className="grid grid-cols-2 px-6 py-4 hover:bg-slate-50 dark:hover:bg-stone-700/50 transition-colors">
                                        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Operating Temp</span>
                                        <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">-40°C to +85°C</span>
                                    </div>
                                    <div className="grid grid-cols-2 px-6 py-4 hover:bg-slate-50 dark:hover:bg-stone-700/50 transition-colors">
                                        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Ingress Protection</span>
                                        <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">IP68 Certified</span>
                                    </div>
                                </div>
                            </div>
                            {/* ML Metrics */}
                            <div className="bg-white dark:bg-stone-800 rounded-lg shadow overflow-hidden border border-slate-200 dark:border-slate-700">
                                <div className="bg-slate-100 dark:bg-stone-900/50 px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                                    <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                        <span className="material-icons text-primary text-sm">memory</span>
                                        AI Model Performance (XGBoost)
                                    </h3>
                                </div>
                                <div className="p-6">
                                    <div className="mb-6">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">True Positive Rate (Sensitivity)</span>
                                            <span className="text-sm font-bold text-primary">94.7%</span>
                                        </div>
                                        <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                                            <div className="bg-primary h-full" style={{ width: '94.7%' }}></div>
                                        </div>
                                    </div>
                                    <div className="mb-6">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">False Alarm Rate</span>
                                            <span className="text-sm font-bold text-green-500">0.2%</span>
                                        </div>
                                        <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                                            <div className="bg-green-500 h-full" style={{ width: '0.2%' }}></div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-700">
                                        <div>
                                            <div className="text-xs text-slate-500 uppercase tracking-wide">Inference Time</div>
                                            <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">14ms</div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-slate-500 uppercase tracking-wide">Data Throughput</div>
                                            <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">4.5 GB/s</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 6. Deployment Timeline */}
                <section className="py-20 bg-slate-100 dark:bg-stone-900">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-16 text-center">Rapid Deployment Process</h2>
                        <div className="relative">
                            {/* Line */}
                            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-300 dark:bg-slate-700 -translate-y-1/2 z-0"></div>
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
                                {/* Step 1 */}
                                <div className="group">
                                    <div className="bg-background-light dark:bg-background-dark border-4 border-slate-300 dark:border-slate-600 group-hover:border-primary w-12 h-12 rounded-full flex items-center justify-center font-bold text-slate-500 group-hover:text-primary mx-auto mb-4 transition-colors">1</div>
                                    <div className="text-center">
                                        <h4 className="font-bold text-slate-900 dark:text-white mb-2">Site Assessment</h4>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Drone survey &amp; geotechnical analysis.</p>
                                    </div>
                                </div>
                                {/* Step 2 */}
                                <div className="group">
                                    <div className="bg-background-light dark:bg-background-dark border-4 border-slate-300 dark:border-slate-600 group-hover:border-primary w-12 h-12 rounded-full flex items-center justify-center font-bold text-slate-500 group-hover:text-primary mx-auto mb-4 transition-colors">2</div>
                                    <div className="text-center">
                                        <h4 className="font-bold text-slate-900 dark:text-white mb-2">Installation</h4>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Deploy sensor nodes &amp; edge servers.</p>
                                    </div>
                                </div>
                                {/* Step 3 */}
                                <div className="group">
                                    <div className="bg-background-light dark:bg-background-dark border-4 border-primary shadow-[0_0_15px_rgba(231,126,35,0.5)] w-12 h-12 rounded-full flex items-center justify-center font-bold text-primary mx-auto mb-4 bg-white dark:bg-stone-800">3</div>
                                    <div className="text-center">
                                        <h4 className="font-bold text-primary mb-2">Calibration</h4>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">AI baseline training (14 days).</p>
                                    </div>
                                </div>
                                {/* Step 4 */}
                                <div className="group">
                                    <div className="bg-background-light dark:bg-background-dark border-4 border-slate-300 dark:border-slate-600 group-hover:border-primary w-12 h-12 rounded-full flex items-center justify-center font-bold text-slate-500 group-hover:text-primary mx-auto mb-4 transition-colors">4</div>
                                    <div className="text-center">
                                        <h4 className="font-bold text-slate-900 dark:text-white mb-2">Go Live</h4>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Full system activation &amp; alerts.</p>
                                    </div>
                                </div>
                                {/* Step 5 */}
                                <div className="group">
                                    <div className="bg-background-light dark:bg-background-dark border-4 border-slate-300 dark:border-slate-600 group-hover:border-primary w-12 h-12 rounded-full flex items-center justify-center font-bold text-slate-500 group-hover:text-primary mx-auto mb-4 transition-colors">5</div>
                                    <div className="text-center">
                                        <h4 className="font-bold text-slate-900 dark:text-white mb-2">Optimization</h4>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Quarterly model refinement.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 7. Alert System Showcase */}
                <section className="py-20 bg-background-light dark:bg-background-dark overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">End-to-End Safety Workflow</h2>
                        </div>
                        <div className="bg-white dark:bg-stone-800 p-8 md:p-12 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative">
                                {/* Connectors for Desktop */}
                                <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-600 -z-0"></div>
                                {/* Step 1 */}
                                <div className="relative z-10 flex flex-col items-center bg-white dark:bg-stone-800 p-4 rounded-lg w-full md:w-48">
                                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                                        <span className="material-icons text-3xl">sensors</span>
                                    </div>
                                    <h4 className="font-bold text-slate-800 dark:text-white text-center">Field Sensors</h4>
                                    <p className="text-xs text-slate-500 text-center mt-2">Detect micro-fractures</p>
                                </div>
                                {/* Arrow */}
                                <span className="material-icons text-slate-300 rotate-90 md:rotate-0 relative z-10 bg-white dark:bg-stone-800 p-1">arrow_forward</span>
                                {/* Step 2 */}
                                <div className="relative z-10 flex flex-col items-center bg-white dark:bg-stone-800 p-4 rounded-lg w-full md:w-48">
                                    <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                                        <span className="material-icons text-3xl">router</span>
                                    </div>
                                    <h4 className="font-bold text-slate-800 dark:text-white text-center">Edge Compute</h4>
                                    <p className="text-xs text-slate-500 text-center mt-2">Local signal processing</p>
                                </div>
                                {/* Arrow */}
                                <span className="material-icons text-slate-300 rotate-90 md:rotate-0 relative z-10 bg-white dark:bg-stone-800 p-1">arrow_forward</span>
                                {/* Step 3 */}
                                <div className="relative z-10 flex flex-col items-center bg-white dark:bg-stone-800 p-4 rounded-lg w-full md:w-48 ring-2 ring-primary ring-offset-4 dark:ring-offset-stone-800 ring-offset-white">
                                    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mb-4 shadow-lg shadow-primary/40 animate-pulse">
                                        <span className="material-icons text-3xl">psychology</span>
                                    </div>
                                    <h4 className="font-bold text-slate-800 dark:text-white text-center">AI Analysis</h4>
                                    <p className="text-xs text-slate-500 text-center mt-2">Probability scoring</p>
                                </div>
                                {/* Arrow */}
                                <span className="material-icons text-slate-300 rotate-90 md:rotate-0 relative z-10 bg-white dark:bg-stone-800 p-1">arrow_forward</span>
                                {/* Step 4 */}
                                <div className="relative z-10 flex flex-col items-center bg-white dark:bg-stone-800 p-4 rounded-lg w-full md:w-48">
                                    <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                                        <span className="material-icons text-3xl">warning</span>
                                    </div>
                                    <h4 className="font-bold text-slate-800 dark:text-white text-center">Instant Alert</h4>
                                    <p className="text-xs text-slate-500 text-center mt-2">SMS, Siren, Radio</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 8. Integration & Case Study */}
                <section className="py-20 bg-grid-pattern border-t border-slate-200 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {/* Left: Integrations */}
                            <div className="lg:col-span-1">
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Seamless Integration</h3>
                                <p className="text-slate-600 dark:text-slate-400 mb-8">
                                    Our API connects directly with your existing infrastructure, ensuring no disruption to operations.
                                </p>
                                <ul className="space-y-4">
                                    <li className="flex items-center gap-3 p-3 bg-white dark:bg-stone-800 rounded shadow-sm">
                                        <span className="material-icons text-green-500">check_circle</span>
                                        <span className="font-medium dark:text-white">SCADA Systems</span>
                                    </li>
                                    <li className="flex items-center gap-3 p-3 bg-white dark:bg-stone-800 rounded shadow-sm">
                                        <span className="material-icons text-green-500">check_circle</span>
                                        <span className="font-medium dark:text-white">Enterprise ERP (SAP, Oracle)</span>
                                    </li>
                                    <li className="flex items-center gap-3 p-3 bg-white dark:bg-stone-800 rounded shadow-sm">
                                        <span className="material-icons text-green-500">check_circle</span>
                                        <span className="font-medium dark:text-white">LoRaWAN &amp; LTE Private Networks</span>
                                    </li>
                                    <li className="flex items-center gap-3 p-3 bg-white dark:bg-stone-800 rounded shadow-sm">
                                        <span className="material-icons text-green-500">check_circle</span>
                                        <span className="font-medium dark:text-white">Mine Dispatch Systems</span>
                                    </li>
                                </ul>
                            </div>
                            {/* Right: Case Study */}
                            <div className="lg:col-span-2 bg-stone-900 rounded-xl overflow-hidden shadow-2xl relative">
                                <div className="absolute inset-0 z-0">
                                    <img
                                        alt="Large copper mine pit viewed from high vantage point"
                                        className="w-full h-full object-cover opacity-40 grayscale"
                                        data-alt="Large copper mine pit viewed from high vantage point"
                                        data-location="Atacama Desert, Chile"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBOpLC3kZfL7ov3WqQvgqYAWg__xn7VX1wU-tnq9YUVThFfUVI_bmWXkFPZJTsWkyIfVeUGFQlu3WJkjISeq5HW2OUnLmxh_-O1IRoKsudSlhzsFQmMW2MRFLrDrgN1q9I7QDSoW6Bo813hK_m8eM0oqrxdYGluQeLoMxRoIany74x5ENHOYQOi1pvuPc72MaCOs9k4r-FKIa03gAiuNiStZ83vx-mSyLlsxXSjQsapWhSYeK8OYkom9rU-Y5mN8o2Acazm8Nibdx4"
                                    />
                                </div>
                                <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row gap-8 h-full">
                                    <div className="flex-1">
                                        <div className="inline-block px-2 py-1 bg-primary text-white text-xs font-bold rounded mb-4">CASE STUDY</div>
                                        <h3 className="text-3xl font-bold text-white mb-4">Atacama Copper Mine</h3>
                                        <p className="text-gray-300 leading-relaxed mb-6">
                                            Following a catastrophic slope failure in 2021, Atacama deployed our system across 4km of pit wall. In 2023, the system successfully predicted a massive instability event 36 hours in advance, allowing for the safe evacuation of 45 workers and $12M of equipment.
                                        </p>
                                        <a className="text-primary hover:text-white font-bold inline-flex items-center gap-1 transition-colors" href="#">
                                            Read Full Report <span className="material-icons text-sm">arrow_forward</span>
                                        </a>
                                    </div>
                                    <div className="w-full md:w-64 bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                                        <h4 className="text-white font-bold mb-4 border-b border-white/20 pb-2">Results</h4>
                                        <div className="space-y-4">
                                            <div>
                                                <div className="text-3xl font-bold text-white">0</div>
                                                <div className="text-xs text-gray-300 uppercase">Injuries Recorded</div>
                                            </div>
                                            <div>
                                                <div className="text-3xl font-bold text-white">$12M</div>
                                                <div className="text-xs text-gray-300 uppercase">Equipment Saved</div>
                                            </div>
                                            <div>
                                                <div className="text-3xl font-bold text-white">100%</div>
                                                <div className="text-xs text-gray-300 uppercase">Alert Accuracy</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 9. Hardware & ROI */}
                <section className="py-20 bg-background-light dark:bg-background-dark">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Rugged Hardware</h2>
                            <p className="text-slate-600 dark:text-slate-400">Built to withstand dust, vibration, and extreme heat.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                            {/* Hardware 1 */}
                            <div className="group relative overflow-hidden rounded-lg bg-white dark:bg-stone-800 shadow-lg border border-slate-200 dark:border-slate-700">
                                <div className="h-48 bg-slate-200 dark:bg-stone-700 relative overflow-hidden">
                                    <img
                                        alt="Close up of industrial sensor equipment"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        data-alt="Close up of industrial sensor equipment"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6YLon5XBUgZVX7W-CwO45A7pip4L6rfahBL2ZC-4WTX6MiaTFxNAPACXy13ThfsmjcIeJqa-rEasO1qqYwyWw_EyYruLDmeCAZIF4iKKFTauQBvsAqguF0bHSZ3ch5pHInVqztUq3S7ATlcsgu_RHi6mT15zy4PJNQTb2GBQ48cv69qPQGFVMfU2irrKpz4U0BhMWFLXhIYntdBHLeuwxoKnmyfMI7Xl5npf-B7zlu6EkYTUHr0Qr5EYolgJGgds2h2vWlbxTy1R6"
                                    />
                                </div>
                                <div className="p-6">
                                    <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">Seismic Node X1</h4>
                                    <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 mb-4">
                                        <li>• Battery Life: 5 Years</li>
                                        <li>• Range: 15km LoRa</li>
                                        <li>• Housing: Hardened Steel</li>
                                    </ul>
                                </div>
                            </div>
                            {/* Hardware 2 */}
                            <div className="group relative overflow-hidden rounded-lg bg-white dark:bg-stone-800 shadow-lg border border-slate-200 dark:border-slate-700">
                                <div className="h-48 bg-slate-200 dark:bg-stone-700 relative overflow-hidden">
                                    <img
                                        alt="Industrial heavy machinery with tech overlay"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        data-alt="Industrial heavy machinery with tech overlay"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCy_qhqPpUVXRGfO6qviWbf7FqE8zc6CxMsacwQk0pjKPy7W1iFztSg8aJvONnrl2FMgXKnbdw10bV2sG2mUHq-xnPAQIjuq4aIFqexuqIjOqNNc3iGBauOiDHo0_01DMPL_WkFuIK4THawCm7d5AyhgvnY_dIvRzcQ-l-GbTeqID9b3ZE7kTIjW-YXSrZuWCPA_qV-tbOgz8HorsZnsUGHBcWUfdNE0QLRH57V49f9pL8oh93UtKMDNCQg5AbOYTM3-2CfeYUvwYqm"
                                    />
                                </div>
                                <div className="p-6">
                                    <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">LiDAR Scanner Pro</h4>
                                    <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 mb-4">
                                        <li>• Scan Rate: 200Hz</li>
                                        <li>• Field of View: 360°</li>
                                        <li>• Solar Powered Option</li>
                                    </ul>
                                </div>
                            </div>
                            {/* Hardware 3 */}
                            <div className="group relative overflow-hidden rounded-lg bg-white dark:bg-stone-800 shadow-lg border border-slate-200 dark:border-slate-700">
                                <div className="h-48 bg-slate-200 dark:bg-stone-700 relative overflow-hidden">
                                    <img
                                        alt="Server rack with blinking lights"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        data-alt="Server rack with blinking lights"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqsD7dCk_X5c4F_JpD8dqvNLwbvYFhxvtXgTgGIQ2HJ8eDp_201Exdeg8c01dpcAYvO3Nt2WL61bXrXUSy_FBPOA2OXTE_nSjsBBQ1f1pBNrc0-w3L3Ajcv9PMLjuA_jVPOb3cq4do_y5f4sJjNcPXYwWOD7YhTWTNqJLn9VNG28t9G96gXFZ5EHUjHEYRkgpMZ2bEF_c7H49f7jH4VSNi-BL2Cxl3EcpR9A5PW9AWQy7jdmNjV3xXiMD7hvTbZH5aaI2OfeFCMeYW"
                                    />
                                </div>
                                <div className="p-6">
                                    <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">Edge AI Server</h4>
                                    <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 mb-4">
                                        <li>• GPU: NVIDIA A100</li>
                                        <li>• Enclosure: IP67</li>
                                        <li>• Redundant Power</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        {/* ROI Calculation */}
                        <div className="bg-surface-dark rounded-xl p-8 md:p-12 text-white">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                                <div>
                                    <h3 className="text-2xl font-bold mb-4">Return on Safety</h3>
                                    <p className="text-slate-300 mb-6">
                                        Implementing our system costs a fraction of a single day of unexpected downtime. See how the investment scales.
                                    </p>
                                    <button className="text-primary font-bold hover:text-white transition-colors">Request Detailed ROI Calculator &gt;</button>
                                </div>
                                <div>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-32 text-right text-sm text-slate-400">System Cost</div>
                                            <div className="flex-1 h-8 bg-white/10 rounded flex items-center px-3">
                                                <div className="bg-slate-500 h-4 rounded w-1/6"></div>
                                            </div>
                                            <div className="w-20 font-mono font-bold">$150k</div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="w-32 text-right text-sm text-slate-400">Avg. Accident Cost</div>
                                            <div className="flex-1 h-8 bg-white/10 rounded flex items-center px-3">
                                                <div className="bg-red-500 h-4 rounded w-4/6"></div>
                                            </div>
                                            <div className="w-20 font-mono font-bold">$2.5M</div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="w-32 text-right text-sm font-bold text-primary">Your Savings</div>
                                            <div className="flex-1 h-8 bg-white/10 rounded flex items-center px-3 border border-primary/50">
                                                <div className="bg-primary h-4 rounded w-full"></div>
                                            </div>
                                            <div className="w-20 font-mono font-bold text-primary">$2.35M</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 10. Footer CTA */}
                <footer className="bg-stone-950 text-white py-24 border-t border-white/10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
                            <div className="max-w-xl">
                                <h2 className="text-4xl font-extrabold mb-4">Ready to Protect Your Operation?</h2>
                                <p className="text-slate-400 text-lg">Schedule a site assessment today. Our engineers are ready to deploy worldwide.</p>
                            </div>
                            <div>
                                <a className="bg-primary hover:bg-primary-dark transition-colors text-white font-bold py-4 px-8 rounded shadow-lg shadow-primary/20 inline-flex items-center gap-2" href="#">
                                    Get Started
                                    <span className="material-icons">arrow_forward</span>
                                </a>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-12">
                            <div>
                                <h4 className="font-bold mb-4 text-primary">Product</h4>
                                <ul className="space-y-2 text-slate-400 text-sm">
                                    <li><a className="hover:text-white transition-colors" href="#">Sensors</a></li>
                                    <li><a className="hover:text-white transition-colors" href="#">Software</a></li>
                                    <li><a className="hover:text-white transition-colors" href="#">Mobile App</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold mb-4 text-primary">Company</h4>
                                <ul className="space-y-2 text-slate-400 text-sm">
                                    <li><a className="hover:text-white transition-colors" href="#">About Us</a></li>
                                    <li><a className="hover:text-white transition-colors" href="#">Careers</a></li>
                                    <li><a className="hover:text-white transition-colors" href="#">Contact</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold mb-4 text-primary">Resources</h4>
                                <ul className="space-y-2 text-slate-400 text-sm">
                                    <li><a className="hover:text-white transition-colors" href="#">Case Studies</a></li>
                                    <li><a className="hover:text-white transition-colors" href="#">White Papers</a></li>
                                    <li><a className="hover:text-white transition-colors" href="#">API Docs</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold mb-4 text-primary">Contact</h4>
                                <ul className="space-y-2 text-slate-400 text-sm">
                                    <li className="flex items-center gap-2"><span className="material-icons text-xs">email</span> info@rockfall.ai</li>
                                    <li className="flex items-center gap-2"><span className="material-icons text-xs">phone</span> +1 (555) 123-4567</li>
                                    <li className="flex items-center gap-2"><span className="material-icons text-xs">place</span> 88 Industrial Pkwy, NV</li>
                                </ul>
                            </div>
                        </div>
                        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
                            <p>© 2023 Rockfall AI Systems Inc. All rights reserved.</p>
                            <div className="flex gap-4 mt-4 md:mt-0">
                                <a className="hover:text-white" href="#">Privacy Policy</a>
                                <a className="hover:text-white" href="#">Terms of Service</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </PageTransition>
    );
};

export default LandingPage;
