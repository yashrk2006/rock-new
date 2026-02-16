import React from 'react';
import { Link } from 'react-router-dom';
import PageTransition from './components/PageTransition';

export default function MineMap() {
    return (
        <PageTransition>
            <div className="bg-background-light dark:bg-background-dark font-display h-screen flex flex-col overflow-hidden text-slate-800 dark:text-slate-200">
                {/* Global Navigation Bar */}
                <header className="h-14 bg-primary text-white flex items-center justify-between px-4 shadow-md z-30 shrink-0">
                    <div className="flex items-center space-x-4">
                        <Link to="/" className="flex items-center gap-2">
                            <span className="material-icons text-status-orange">warning_amber</span>
                            <span className="font-bold tracking-tight text-lg">GeoSafe AI</span>
                        </Link>
                        <div className="h-5 w-px bg-white/20 mx-2"></div>
                        <nav className="flex space-x-1 text-sm font-medium">
                            <Link className="px-3 py-1.5 bg-white/10 rounded text-white" to="/map">Overview</Link>
                            <Link className="px-3 py-1.5 text-slate-300 hover:text-white hover:bg-white/5 rounded transition-colors" to="/sensors">Sensors</Link>
                            <Link className="px-3 py-1.5 text-slate-300 hover:text-white hover:bg-white/5 rounded transition-colors" to="/predictions">Analytics</Link>
                            <Link className="px-3 py-1.5 text-slate-300 hover:text-white hover:bg-white/5 rounded transition-colors" to="/alerts">Reports</Link>
                            <Link className="px-3 py-1.5 text-slate-300 hover:text-white hover:bg-white/5 rounded transition-colors" to="/settings">Settings</Link>
                        </nav>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="hidden md:flex items-center space-x-2 bg-red-500/20 px-3 py-1 rounded border border-red-500/30">
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                            <span className="text-xs font-semibold text-red-100">3 Active Alerts</span>
                        </div>
                        <button className="relative p-1 text-slate-300 hover:text-white transition-colors">
                            <span className="material-icons">notifications</span>
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-primary"></span>
                        </button>
                        <div className="flex items-center gap-2 pl-4 border-l border-white/10">
                            <img alt="User Avatar" className="w-8 h-8 rounded bg-primary-light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVXeeUX6Ppeh9WmTKKcuj8H7mk_A47EBx7JdFtubS9u3auwN_EfNj06Z0noLshi0VocX9RYBJCjzNpGm6f4tvZHhKO7tA_L1kQuaJkb1p69JwTlNmb8xTBeKnEFn9kpCpXt-W8ycbdILSmlME7YSkoGa2oaWlXkk6yY3BXjKgkf3dfjtTpQJfrNpz9h50LaBjNqeI33d5tVnGYoTqp4kRo0kOcBnj0nJinNIT0mHhHpoV4FpliE6dLkafRdnPkB744y3-ZoHShUtQe" />
                            <div className="text-xs hidden md:block">
                                <div className="font-medium text-white">J. Doe</div>
                                <div className="text-slate-400">Lead Engineer</div>
                            </div>
                        </div>
                    </div>
                </header>
                {/* Main Content Area */}
                <div className="flex flex-1 overflow-hidden relative">
                    {/* Left Panel: Controls */}
                    <aside className="w-72 bg-primary/95 backdrop-blur-sm border-r border-primary-light/30 flex flex-col z-20 shadow-xl shrink-0 text-white">
                        {/* Mine Selector */}
                        <div className="p-4 border-b border-white/10">
                            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 block">Site Selection</label>
                            <div className="relative">
                                <select className="w-full bg-primary-dark border border-white/10 text-white text-sm rounded py-2 pl-3 pr-8 focus:ring-1 focus:ring-status-orange focus:border-status-orange appearance-none cursor-pointer hover:bg-primary-light transition-colors">
                                    <option>North Pit Alpha</option>
                                    <option>South Pit Extension</option>
                                    <option>East Waste Dump</option>
                                </select>
                                <span className="material-icons absolute right-2 top-2 text-slate-400 pointer-events-none text-lg">expand_more</span>
                            </div>
                            <div className="mt-2 flex justify-between text-xs text-slate-400">
                                <span>Last updated: 10:42 AM</span>
                                <span className="text-green-400">Online</span>
                            </div>
                        </div>
                        {/* Layer Controls */}
                        <div className="p-4 flex-1 overflow-y-auto">
                            <div className="mb-6">
                                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <span className="material-icons text-sm">layers</span> Map Layers
                                </h3>
                                <div className="space-y-2">
                                    <label className="flex items-center space-x-3 cursor-pointer group">
                                        <input defaultChecked className="form-checkbox h-4 w-4 text-primary bg-primary-dark border-white/30 rounded focus:ring-0 focus:ring-offset-0 transition duration-150 ease-in-out" type="checkbox" />
                                        <span className="text-sm text-slate-200 group-hover:text-white">Active Sensors</span>
                                    </label>
                                    <label className="flex items-center space-x-3 cursor-pointer group">
                                        <input defaultChecked className="form-checkbox h-4 w-4 text-primary bg-primary-dark border-white/30 rounded focus:ring-0 focus:ring-offset-0 transition duration-150 ease-in-out" type="checkbox" />
                                        <span className="text-sm text-slate-200 group-hover:text-white">Risk Zones (Polygons)</span>
                                    </label>
                                    <label className="flex items-center space-x-3 cursor-pointer group">
                                        <input defaultChecked className="form-checkbox h-4 w-4 text-primary bg-primary-dark border-white/30 rounded focus:ring-0 focus:ring-offset-0 transition duration-150 ease-in-out" type="checkbox" />
                                        <span className="text-sm text-slate-200 group-hover:text-white">Site Boundaries</span>
                                    </label>
                                    <label className="flex items-center space-x-3 cursor-pointer group">
                                        <input className="form-checkbox h-4 w-4 text-primary bg-primary-dark border-white/30 rounded focus:ring-0 focus:ring-offset-0 transition duration-150 ease-in-out" type="checkbox" />
                                        <span className="text-sm text-slate-200 group-hover:text-white">Heatmap Overlay</span>
                                    </label>
                                </div>
                            </div>
                            {/* Sensor Filters */}
                            <div className="mb-6">
                                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <span className="material-icons text-sm">filter_alt</span> Sensor Filter
                                </h3>
                                <div className="bg-primary-dark/50 rounded p-2 space-y-2 border border-white/5">
                                    <div className="flex items-center justify-between text-sm py-1 border-b border-white/5 pb-2">
                                        <span className="text-slate-300">Total Sensors</span>
                                        <span className="font-mono text-white font-bold">142</span>
                                    </div>
                                    <div className="space-y-1">
                                        <button className="w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-white/5 text-xs transition-colors group">
                                            <div className="flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                                                <span className="text-slate-300 group-hover:text-white">LIDAR</span>
                                            </div>
                                            <span className="bg-blue-400/20 text-blue-300 px-1.5 rounded text-[10px]">24</span>
                                        </button>
                                        <button className="w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-white/5 text-xs transition-colors group">
                                            <div className="flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                                                <span className="text-slate-300 group-hover:text-white">Radar</span>
                                            </div>
                                            <span className="bg-purple-400/20 text-purple-300 px-1.5 rounded text-[10px]">18</span>
                                        </button>
                                        <button className="w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-white/5 text-xs transition-colors group">
                                            <div className="flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-teal-400"></span>
                                                <span className="text-slate-300 group-hover:text-white">Geophone</span>
                                            </div>
                                            <span className="bg-teal-400/20 text-teal-300 px-1.5 rounded text-[10px]">100</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            {/* Status Legend */}
                            <div className="mb-4">
                                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Status Legend</h3>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-sm bg-status-green shadow-sm shadow-green-500/50"></span>
                                        <span className="text-slate-300">Normal</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-sm bg-status-orange shadow-sm shadow-orange-500/50"></span>
                                        <span className="text-slate-300">Warning</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-sm bg-status-red shadow-sm shadow-red-500/50"></span>
                                        <span className="text-slate-300">Critical</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-sm bg-slate-500"></span>
                                        <span className="text-slate-300">Offline</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Footer Logo */}
                        <div className="p-4 border-t border-white/10 text-xs text-slate-500 text-center">
                            v2.4.1 © 2023 GeoSafe Systems
                        </div>
                    </aside>
                    {/* Map Canvas Area */}
                    <main className="flex-1 relative bg-slate-200 overflow-hidden">
                        {/* Simulated Map */}
                        <div className="absolute inset-0 z-0">
                            {/* Map Background Image */}
                            <div className="w-full h-full relative overflow-hidden bg-slate-100">
                                {/* Using a topographic map like image or generic map texture */}
                                <img className="w-full h-full object-cover opacity-80 mix-blend-multiply grayscale-[20%]" alt="Topographic satellite view of open pit mine terrain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7K9vylnXzULsMcSQC4Hi1EhtyMMKyVvbOWPHMtD0zUv-YEF28pY91NduS1e5FedDRpn0DWsW1MdmTcnBKo85qgrCPHCApROEgQ_h1T76aHto7N-Uk4ZM33hTjACK1AoEL6GXIZhDwJChreYpiqwctAU6UMKCpQABgi_tcRQp_6J4C-cLyF2YtD98veq-6YDnw5sqjzVZqjXVFOQ1OFc-kiAAsWaudAMIMHDxqe4wp2LaMigFfqOn9DHtmSrLd3w5i0W0C3V1_hwGr" />
                                {/* Topo Lines Overlay CSS generated */}
                                <div className="absolute inset-0 topo-lines pointer-events-none" style={{
                                    background: 'repeating-radial-gradient(circle at 0 0, transparent 0, #d1d5db 1px, transparent 2px, transparent 20px)',
                                    opacity: 0.3
                                }}></div>
                                {/* Risk Zones (Polygons) */}
                                <svg className="absolute top-1/4 left-1/3 w-96 h-96 pointer-events-none opacity-60" viewBox="0 0 100 100">
                                    <path d="M10,50 Q30,10 50,50 T90,50" fill="rgba(239, 68, 68, 0.2)" stroke="#EF4444" strokeDasharray="2,1" strokeWidth="0.5"></path>
                                    <path d="M20,60 L40,30 L70,40 L60,80 Z" fill="rgba(239, 68, 68, 0.3)" stroke="#EF4444" strokeWidth="0.5"></path>
                                </svg>
                                {/* Pins */}
                                {/* Green Pins */}
                                <div className="absolute top-[30%] left-[25%] flex flex-col items-center group cursor-pointer">
                                    <div className="w-3 h-3 rounded-full bg-status-green border-2 border-white shadow-lg"></div>
                                </div>
                                <div className="absolute top-[35%] left-[28%] flex flex-col items-center group cursor-pointer">
                                    <div className="w-3 h-3 rounded-full bg-status-green border-2 border-white shadow-lg"></div>
                                </div>
                                <div className="absolute top-[60%] left-[70%] flex flex-col items-center group cursor-pointer">
                                    <div className="w-3 h-3 rounded-full bg-status-green border-2 border-white shadow-lg"></div>
                                </div>
                                {/* Orange Pins */}
                                <div className="absolute top-[45%] left-[60%] flex flex-col items-center group cursor-pointer">
                                    <div className="w-3 h-3 rounded-full bg-status-orange border-2 border-white shadow-lg animate-pulse"></div>
                                </div>
                                {/* Red Pin (Active) */}
                                <div className="absolute top-[42%] left-[45%] flex flex-col items-center group cursor-pointer z-10">
                                    <div className="w-4 h-4 rounded-full bg-status-red border-2 border-white shadow-xl animate-bounce"></div>
                                    <div className="w-2 h-2 bg-black/20 rounded-full blur-[1px] mt-1"></div>
                                </div>
                            </div>
                        </div>
                        {/* Map Controls (Top Right) */}
                        <div className="absolute top-4 right-4 flex flex-col space-y-2 z-10">
                            <button className="w-10 h-10 bg-white dark:bg-primary rounded shadow-md flex items-center justify-center text-slate-600 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-primary-light transition-colors border border-slate-200 dark:border-primary-light">
                                <span className="material-icons">add</span>
                            </button>
                            <button className="w-10 h-10 bg-white dark:bg-primary rounded shadow-md flex items-center justify-center text-slate-600 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-primary-light transition-colors border border-slate-200 dark:border-primary-light">
                                <span className="material-icons">remove</span>
                            </button>
                            <button className="w-10 h-10 bg-white dark:bg-primary rounded shadow-md flex items-center justify-center text-slate-600 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-primary-light transition-colors border border-slate-200 dark:border-primary-light mt-2">
                                <span className="material-icons">my_location</span>
                            </button>
                            <button className="w-10 h-10 bg-white dark:bg-primary rounded shadow-md flex items-center justify-center text-slate-600 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-primary-light transition-colors border border-slate-200 dark:border-primary-light mt-2" title="3D Tilt">
                                <span className="material-icons">3d_rotation</span>
                            </button>
                        </div>
                        {/* Sensor Popup (Floating Card) */}
                        <div className="absolute top-[22%] left-[48%] w-72 bg-white dark:bg-primary rounded-lg shadow-2xl border border-slate-200 dark:border-primary-light z-20 animate-fade-in-up">
                            <div className="flex justify-between items-start p-3 border-b border-slate-100 dark:border-primary-light/30">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-bold text-slate-800 dark:text-white">LIDAR-001</h4>
                                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 uppercase">Critical</span>
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Sector A-1 • Northern Slope</p>
                                </div>
                                <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                    <span className="material-icons text-lg">close</span>
                                </button>
                            </div>
                            <div className="p-4 space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 dark:text-slate-400">Displacement</span>
                                    <span className="font-mono font-bold text-red-600 dark:text-red-400">4.2 mm/hr <span className="material-icons text-xs align-middle">arrow_upward</span></span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 dark:text-slate-400">Velocity</span>
                                    <span className="font-mono font-medium text-slate-700 dark:text-slate-200">12.5 mm/day</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 dark:text-slate-400">Battery</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-500 w-[85%]"></div>
                                        </div>
                                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">85%</span>
                                    </div>
                                </div>
                                <div className="bg-red-50 dark:bg-red-900/10 p-2 rounded text-xs text-red-800 dark:text-red-200 border border-red-100 dark:border-red-900/30">
                                    <span className="font-bold">Alert:</span> Threshold exceeded at 10:35 AM. Immediate inspection required.
                                </div>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-primary-dark/30 rounded-b-lg border-t border-slate-100 dark:border-primary-light/30 flex justify-between">
                                <button className="text-xs font-medium text-primary dark:text-slate-300 hover:text-primary-light dark:hover:text-white flex items-center gap-1">
                                    <span className="material-icons text-sm">history</span> History
                                </button>
                                <button className="text-xs font-medium text-white bg-primary hover:bg-primary-light px-3 py-1.5 rounded shadow-sm transition-colors">
                                    View Full Log
                                </button>
                            </div>
                            {/* Triangle pointer */}
                            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white dark:bg-primary rotate-45 border-r border-b border-slate-200 dark:border-primary-light shadow-sm z-[-1] hidden md:block"></div>
                        </div>
                        {/* Bottom Data Panel (Expandable) */}
                        <div className="absolute bottom-4 left-4 right-4 bg-white dark:bg-primary rounded-lg shadow-[0_-4px_20px_rgba(0,0,0,0.1)] border border-slate-200 dark:border-primary-light z-20 flex flex-col max-h-[35vh]">
                            {/* Panel Header / Handle */}
                            <div className="h-10 flex items-center justify-between px-4 border-b border-slate-100 dark:border-primary-light/30 cursor-pointer bg-slate-50 dark:bg-primary-dark/20 rounded-t-lg">
                                <div className="flex items-center gap-3">
                                    <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">Sector Status Overview</h3>
                                    <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-600 text-[10px] font-bold text-slate-600 dark:text-slate-200">North Pit Alpha</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-slate-400">Showing 3 active sectors</span>
                                    <button className="text-slate-400 hover:text-primary dark:hover:text-white">
                                        <span className="material-icons">keyboard_arrow_down</span>
                                    </button>
                                </div>
                            </div>
                            {/* Table Content */}
                            <div className="overflow-auto flex-1">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-primary-dark/40 sticky top-0 z-10">
                                        <tr>
                                            <th className="px-4 py-3 font-medium">Sector ID</th>
                                            <th className="px-4 py-3 font-medium">Risk Level</th>
                                            <th className="px-4 py-3 font-medium">Active Sensors</th>
                                            <th className="px-4 py-3 font-medium">Max Displacement</th>
                                            <th className="px-4 py-3 font-medium">Last Alert</th>
                                            <th className="px-4 py-3 font-medium text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-primary-light/30">
                                        {/* Critical Row */}
                                        <tr className="bg-red-50/50 dark:bg-red-900/10 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                                            <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                                                A-1 (North Slope)
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-200">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 dark:bg-red-400"></span> High
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-600 dark:text-slate-300 font-mono">12 / 12</td>
                                            <td className="px-4 py-3 font-mono text-red-600 dark:text-red-400 font-bold">4.2 mm/hr</td>
                                            <td className="px-4 py-3 text-slate-500 dark:text-slate-400">2 min ago</td>
                                            <td className="px-4 py-3 text-right">
                                                <button className="text-primary dark:text-slate-300 hover:text-primary-light dark:hover:text-white font-medium text-xs border border-slate-300 dark:border-slate-600 px-2 py-1 rounded bg-white dark:bg-primary-dark hover:shadow-sm transition-all">
                                                    Inspect
                                                </button>
                                            </td>
                                        </tr>
                                        {/* Warning Row */}
                                        <tr className="bg-orange-50/30 dark:bg-orange-900/5 hover:bg-orange-50 dark:hover:bg-orange-900/10 transition-colors">
                                            <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                                                B-1 (East Waste)
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/60 dark:text-orange-200">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-orange-600 dark:bg-orange-400"></span> Medium
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-600 dark:text-slate-300 font-mono">8 / 10</td>
                                            <td className="px-4 py-3 font-mono text-orange-600 dark:text-orange-400">1.8 mm/hr</td>
                                            <td className="px-4 py-3 text-slate-500 dark:text-slate-400">4 hours ago</td>
                                            <td className="px-4 py-3 text-right">
                                                <button className="text-primary dark:text-slate-300 hover:text-primary-light dark:hover:text-white font-medium text-xs border border-slate-300 dark:border-slate-600 px-2 py-1 rounded bg-white dark:bg-primary-dark hover:shadow-sm transition-all">
                                                    Inspect
                                                </button>
                                            </td>
                                        </tr>
                                        {/* Normal Row */}
                                        <tr className="bg-white dark:bg-primary hover:bg-slate-50 dark:hover:bg-primary-light/10 transition-colors">
                                            <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                                                A-2 (Lower Bench)
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/60 dark:text-green-200">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-green-600 dark:bg-green-400"></span> Low
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-600 dark:text-slate-300 font-mono">24 / 24</td>
                                            <td className="px-4 py-3 font-mono text-slate-600 dark:text-slate-400">0.1 mm/hr</td>
                                            <td className="px-4 py-3 text-slate-500 dark:text-slate-400">None</td>
                                            <td className="px-4 py-3 text-right">
                                                <button className="text-primary dark:text-slate-300 hover:text-primary-light dark:hover:text-white font-medium text-xs border border-slate-300 dark:border-slate-600 px-2 py-1 rounded bg-white dark:bg-primary-dark hover:shadow-sm transition-all">
                                                    Inspect
                                                </button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        {/* Map Attribution (Subtle) */}
                        <div className="absolute bottom-1 right-1 text-[10px] text-slate-500 dark:text-slate-400 px-1 bg-white/50 dark:bg-black/50 rounded pointer-events-none z-10">
                            Map data © GeoSurvey 2023
                        </div>
                    </main>
                </div>
            </div>
        </PageTransition>
    );
}
