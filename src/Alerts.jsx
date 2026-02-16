import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageTransition from './components/PageTransition';

export default function Alerts() {
    const [filterSeverity, setFilterSeverity] = useState('All Severities');
    const [filterLocation, setFilterLocation] = useState('All Locations');
    const [filterStatus, setFilterStatus] = useState('Status: Active');

    return (
        <PageTransition>
            <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display min-h-screen flex flex-col antialiased">
                {/* Top Navigation / Header */}
                <header className="bg-white dark:bg-[#1f2329] border-b border-slate-200 dark:border-slate-800 h-16 flex items-center px-6 justify-between shrink-0 sticky top-0 z-50">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="bg-primary text-white p-2 rounded flex items-center gap-2">
                            <div className="bg-primary text-white p-2 rounded">
                                <span className="material-icons text-xl">landscape</span>
                            </div>
                        </Link>
                        <div>
                            <h1 className="font-bold text-lg text-primary dark:text-white leading-tight">GeoGuard AI</h1>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Rockfall Prediction System v2.4</p>
                        </div>
                    </div>
                    <nav className="hidden md:flex space-x-1 text-sm font-medium mr-4">
                        <Link className="px-3 py-1.5 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white rounded transition-colors" to="/dashboard">Dashboard</Link>
                        <Link className="px-3 py-1.5 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white rounded transition-colors" to="/map">Map</Link>
                        <Link className="px-3 py-1.5 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white rounded transition-colors" to="/sensors">Sensors</Link>
                        <Link className="px-3 py-1.5 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white rounded transition-colors" to="/predictions">Analytics</Link>
                        <Link className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded text-primary dark:text-white" to="/alerts">Alerts</Link>
                    </nav>
                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded text-sm font-medium">
                            <span className="w-2 h-2 rounded-full bg-alert-success animate-pulse"></span>
                            <span className="text-slate-600 dark:text-slate-300">System Operational</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="relative p-2 text-slate-500 hover:text-primary dark:hover:text-white transition-colors">
                                <span className="material-icons">notifications</span>
                                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-alert-critical rounded-full border-2 border-white dark:border-[#1f2329]"></span>
                            </button>
                            <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary dark:text-white font-bold text-sm">
                                OP
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Dashboard Layout */}
                <main className="flex-1 flex flex-col max-w-[1600px] w-full mx-auto p-4 md:p-6 gap-6">
                    {/* Status Bar */}
                    <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="bg-white dark:bg-[#1f2329] p-4 rounded shadow-sm border-l-4 border-alert-critical flex justify-between items-center">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Critical Alerts</p>
                                <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">3</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-alert-critical/10 flex items-center justify-center text-alert-critical">
                                <span className="material-icons">warning</span>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#1f2329] p-4 rounded shadow-sm border-l-4 border-alert-warning flex justify-between items-center">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Warnings</p>
                                <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">9</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-alert-warning/10 flex items-center justify-center text-alert-warning">
                                <span className="material-icons">error_outline</span>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#1f2329] p-4 rounded shadow-sm border-l-4 border-primary flex justify-between items-center">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Total Active</p>
                                <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">12</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary dark:text-white">
                                <span className="material-icons">list_alt</span>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#1f2329] p-4 rounded shadow-sm border-l-4 border-alert-success flex justify-between items-center">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Resolved (24h)</p>
                                <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">45</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-alert-success/10 flex items-center justify-center text-alert-success">
                                <span className="material-icons">check_circle</span>
                            </div>
                        </div>
                    </section>

                    {/* Filter Bar */}
                    <section className="flex flex-col md:flex-row justify-between items-center bg-white dark:bg-[#1f2329] p-3 rounded shadow-sm border border-slate-200 dark:border-slate-800 gap-4">
                        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                            <div className="relative group">
                                <span className="material-icons absolute left-2.5 top-2 text-slate-400 text-sm">filter_list</span>
                                <select
                                    className="pl-8 pr-8 py-1.5 text-sm bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded focus:ring-1 focus:ring-primary focus:border-primary cursor-pointer text-slate-700 dark:text-slate-200 shadow-sm"
                                    value={filterSeverity}
                                    onChange={(e) => setFilterSeverity(e.target.value)}
                                >
                                    <option>All Severities</option>
                                    <option>Critical</option>
                                    <option>Warning</option>
                                    <option>Info</option>
                                </select>
                            </div>
                            <div className="relative group">
                                <span className="material-icons absolute left-2.5 top-2 text-slate-400 text-sm">place</span>
                                <select
                                    className="pl-8 pr-8 py-1.5 text-sm bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded focus:ring-1 focus:ring-primary focus:border-primary cursor-pointer text-slate-700 dark:text-slate-200 shadow-sm"
                                    value={filterLocation}
                                    onChange={(e) => setFilterLocation(e.target.value)}
                                >
                                    <option>All Locations</option>
                                    <option>Sector A (North)</option>
                                    <option>Sector B (East)</option>
                                    <option>Processing Plant</option>
                                </select>
                            </div>
                            <div className="relative group">
                                <span className="material-icons absolute left-2.5 top-2 text-slate-400 text-sm">rule</span>
                                <select
                                    className="pl-8 pr-8 py-1.5 text-sm bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded focus:ring-1 focus:ring-primary focus:border-primary cursor-pointer text-slate-700 dark:text-slate-200 shadow-sm"
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
                                >
                                    <option>Status: Active</option>
                                    <option>Status: Acknowledged</option>
                                    <option>Status: Resolved</option>
                                </select>
                            </div>
                        </div>
                        <div className="relative w-full md:w-64">
                            <span className="material-icons absolute left-3 top-2 text-slate-400 text-sm">search</span>
                            <input className="w-full pl-9 pr-4 py-1.5 text-sm bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded focus:ring-1 focus:ring-primary focus:border-primary text-slate-700 dark:text-slate-200 shadow-sm" placeholder="Search alerts ID, type..." type="text" />
                        </div>
                    </section>

                    {/* Alerts Container */}
                    <div className="flex flex-col gap-4">
                        {/* EXPANDED CARD (Critical Alert) */}
                        <article className="bg-white dark:bg-[#1f2329] rounded-lg shadow-md border-l-4 border-alert-critical overflow-hidden ring-1 ring-slate-200 dark:ring-slate-800">
                            {/* Header of Expanded Card */}
                            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-red-50/30 dark:bg-red-900/10">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded bg-alert-critical text-white flex items-center justify-center shrink-0 shadow-sm">
                                        <span className="material-icons">campaign</span>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <h2 className="text-xl font-bold text-alert-critical">CRITICAL ALERT: Excessive Vibration</h2>
                                            <span className="bg-alert-critical text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded tracking-wider">Immediate Action</span>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                                            <span className="flex items-center gap-1"><span className="material-icons text-base">tag</span> ID: #AL-2023-894</span>
                                            <span className="flex items-center gap-1"><span className="material-icons text-base">place</span> Sector A-2 (North Face)</span>
                                            <span className="flex items-center gap-1"><span className="material-icons text-base">schedule</span> Today, 09:42 AM</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                        <span className="material-icons">open_in_new</span>
                                    </button>
                                    <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                        <span className="material-icons">more_vert</span>
                                    </button>
                                </div>
                            </div>
                            {/* Expanded Content Body */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8">
                                {/* Left Column: Data Visuals */}
                                <div className="lg:col-span-8 p-6 space-y-6">
                                    {/* Sensor Chart Area */}
                                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded border border-slate-200 dark:border-slate-700 p-4">
                                        <div className="flex justify-between items-center mb-4">
                                            <h3 className="font-semibold text-slate-700 dark:text-slate-200 text-sm flex items-center gap-2">
                                                <span className="material-icons text-base text-primary dark:text-slate-400">insights</span>
                                                Vibration Sensor Telemetry (Node S-45)
                                            </h3>
                                            <span className="text-xs font-mono text-alert-critical font-bold">Peak: 45mm/s (Limit: 15mm/s)</span>
                                        </div>
                                        {/* Simulated Chart */}
                                        <div className="h-48 w-full relative bg-white dark:bg-[#16191c] rounded border border-slate-100 dark:border-slate-800 overflow-hidden">
                                            {/* Grid Lines */}
                                            <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
                                                <div className="w-full h-px bg-slate-400"></div>
                                                <div className="w-full h-px bg-slate-400"></div>
                                                <div className="w-full h-px bg-slate-400"></div>
                                                <div className="w-full h-px bg-alert-critical border-b border-dashed border-alert-critical"></div> {/* Threshold */}
                                                <div className="w-full h-px bg-slate-400"></div>
                                            </div>
                                            {/* Waveform Bars (Simulated with CSS) */}
                                            <div className="absolute bottom-0 left-0 right-0 h-full flex items-end justify-between px-2 gap-0.5 opacity-80">
                                                <div className="bg-primary/30 w-1 h-[20%]"></div><div className="bg-primary/30 w-1 h-[25%]"></div><div className="bg-primary/30 w-1 h-[22%]"></div><div className="bg-primary/30 w-1 h-[18%]"></div>
                                                <div className="bg-primary/30 w-1 h-[20%]"></div><div className="bg-primary/40 w-1 h-[35%]"></div><div className="bg-primary/40 w-1 h-[40%]"></div><div className="bg-primary/40 w-1 h-[38%]"></div>
                                                <div className="bg-alert-warning w-1 h-[55%]"></div><div className="bg-alert-warning w-1 h-[65%]"></div><div className="bg-alert-critical w-1 h-[85%] animate-pulse"></div><div className="bg-alert-critical w-1 h-[95%] animate-pulse"></div>
                                                <div className="bg-alert-critical w-1 h-[90%] animate-pulse"></div><div className="bg-alert-critical w-1 h-[75%]"></div><div className="bg-alert-warning w-1 h-[60%]"></div><div className="bg-primary/40 w-1 h-[45%]"></div>
                                                <div className="bg-primary/30 w-1 h-[30%]"></div><div className="bg-primary/30 w-1 h-[25%]"></div><div className="bg-primary/30 w-1 h-[20%]"></div><div className="bg-primary/30 w-1 h-[22%]"></div>
                                                {/* Add more bars for visuals */}
                                                <div className="bg-primary/20 w-1 h-[15%] hidden sm:block"></div><div className="bg-primary/20 w-1 h-[18%] hidden sm:block"></div>
                                            </div>
                                            {/* Threshold Label */}
                                            <div className="absolute right-2 top-[35%] text-[10px] text-alert-critical font-bold bg-white dark:bg-[#16191c] px-1">Threshold Exceeded</div>
                                        </div>
                                    </div>
                                    {/* Mini Map & Context */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="bg-slate-50 dark:bg-slate-800/50 rounded border border-slate-200 dark:border-slate-700 p-4 h-48 relative overflow-hidden group">
                                            <h3 className="font-semibold text-slate-700 dark:text-slate-200 text-sm mb-2 z-10 relative">Location Context</h3>
                                            <div className="absolute inset-0 top-10 m-2 rounded bg-slate-200 dark:bg-slate-700 overflow-hidden">
                                                {/* Simulated Map */}
                                                <div className="w-full h-full relative" style={{ background: 'radial-gradient(circle at 50% 50%, #e2e8f0 0%, #cbd5e1 100%)' }}>
                                                    {/* Topographic lines simulation */}
                                                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-radial-gradient(#94a3b8 0, #94a3b8 1px, transparent 2px, transparent 10px)' }}></div>
                                                    {/* Alert Point */}
                                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                                                        <div className="w-4 h-4 bg-alert-critical rounded-full animate-ping absolute"></div>
                                                        <div className="w-4 h-4 bg-alert-critical rounded-full border-2 border-white dark:border-slate-800 z-10"></div>
                                                        <div className="mt-1 bg-white dark:bg-slate-900 text-[10px] px-1.5 py-0.5 rounded shadow text-slate-800 dark:text-white font-bold whitespace-nowrap z-20">Sector A-2</div>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Map Data Alt */}
                                            <div className="sr-only">Topographic map showing Sector A-2 with a pulsing red dot indicating the critical alert location</div>
                                        </div>
                                        <div className="bg-slate-50 dark:bg-slate-800/50 rounded border border-slate-200 dark:border-slate-700 p-4 flex flex-col justify-between">
                                            <div>
                                                <h3 className="font-semibold text-slate-700 dark:text-slate-200 text-sm mb-3">AI Prediction Analysis</h3>
                                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                                                    <span className="font-bold text-slate-800 dark:text-slate-200">Probability of Failure:</span>
                                                    <span className="text-alert-critical font-bold"> 87% (High)</span>
                                                </p>
                                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                                                    AI models detected rapid acceleration in ground movement consistent with precursor events for rockfall. Pattern matches "Type-C Slide" events from 2021 dataset.
                                                </p>
                                            </div>
                                            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded text-xs text-primary dark:text-blue-200">
                                                <strong>Note:</strong> Weather station reports heavy rainfall (12mm/h) in the area, increasing risk factor.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Right Column: Action Panel */}
                                <div className="lg:col-span-4 bg-slate-50 dark:bg-slate-800/30 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-700 p-6 flex flex-col h-full">
                                    <h3 className="font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                                        <span className="material-icons text-primary dark:text-slate-400">assignment_turned_in</span>
                                        Recommended Actions
                                    </h3>
                                    {/* Checklist */}
                                    <div className="space-y-3 mb-8 flex-1">
                                        <label className="flex items-start gap-3 p-3 bg-white dark:bg-[#1f2329] border border-slate-200 dark:border-slate-700 rounded cursor-pointer hover:border-primary transition-colors">
                                            <input className="mt-1 w-4 h-4 text-primary border-slate-300 rounded focus:ring-primary" type="checkbox" />
                                            <div>
                                                <span className="block text-sm font-medium text-slate-700 dark:text-slate-200">Evacuate Personnel</span>
                                                <span className="block text-xs text-slate-500">Zone A-2 and adjacent haul roads.</span>
                                            </div>
                                        </label>
                                        <label className="flex items-start gap-3 p-3 bg-white dark:bg-[#1f2329] border border-slate-200 dark:border-slate-700 rounded cursor-pointer hover:border-primary transition-colors">
                                            <input className="mt-1 w-4 h-4 text-primary border-slate-300 rounded focus:ring-primary" type="checkbox" />
                                            <div>
                                                <span className="block text-sm font-medium text-slate-700 dark:text-slate-200">Deploy Inspection Drone</span>
                                                <span className="block text-xs text-slate-500">Send Unit 4 for visual confirmation.</span>
                                            </div>
                                        </label>
                                        <label className="flex items-start gap-3 p-3 bg-white dark:bg-[#1f2329] border border-slate-200 dark:border-slate-700 rounded cursor-pointer hover:border-primary transition-colors">
                                            <input className="mt-1 w-4 h-4 text-primary border-slate-300 rounded focus:ring-primary" type="checkbox" />
                                            <div>
                                                <span className="block text-sm font-medium text-slate-700 dark:text-slate-200">Notify Shift Supervisor</span>
                                                <span className="block text-xs text-slate-500">Log automated call to Dispatch.</span>
                                            </div>
                                        </label>
                                        <label className="flex items-start gap-3 p-3 bg-white dark:bg-[#1f2329] border border-slate-200 dark:border-slate-700 rounded cursor-pointer hover:border-primary transition-colors opacity-60">
                                            <input className="mt-1 w-4 h-4 text-primary border-slate-300 rounded focus:ring-primary" disabled type="checkbox" />
                                            <div>
                                                <span className="block text-sm font-medium text-slate-700 dark:text-slate-200">Halt Haulage Trucks</span>
                                                <span className="block text-xs text-slate-500 text-alert-success font-semibold">Done (Auto-System)</span>
                                            </div>
                                        </label>
                                    </div>
                                    {/* Action Buttons */}
                                    <div className="space-y-3 mt-auto">
                                        <button className="w-full bg-primary hover:bg-primary-light text-white font-semibold py-3 px-4 rounded shadow-sm transition-all flex items-center justify-center gap-2">
                                            <span className="material-icons text-sm">check_circle</span>
                                            Acknowledge Alert
                                        </button>
                                        <div className="grid grid-cols-2 gap-3">
                                            <button className="bg-white dark:bg-[#1f2329] border-2 border-alert-critical text-alert-critical hover:bg-alert-critical hover:text-white font-semibold py-2 px-4 rounded transition-colors flex items-center justify-center gap-1">
                                                <span className="material-icons text-sm">notification_important</span>
                                                Escalate
                                            </button>
                                            <button className="bg-white dark:bg-[#1f2329] border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 font-medium py-2 px-4 rounded transition-colors flex items-center justify-center gap-1">
                                                <span className="material-icons text-sm">description</span>
                                                Report
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </article>
                        {/* Collapsed List Items */}
                        {/* Item 1 */}
                        <div className="bg-white dark:bg-[#1f2329] rounded shadow-sm border-l-4 border-alert-critical p-4 flex flex-col md:flex-row items-center justify-between gap-4 hover:shadow-md transition-shadow cursor-pointer group">
                            <div className="flex items-center gap-4 w-full md:w-auto">
                                <div className="w-8 h-8 rounded-full bg-alert-critical/10 flex items-center justify-center text-alert-critical shrink-0">
                                    <span className="material-icons text-sm">warning</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-800 dark:text-white text-sm">Slope Instability Detected</h4>
                                    <p className="text-xs text-slate-500">ID: #AL-2023-893 • Sector B-1 • 10:05 AM</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                <span className="px-2 py-1 bg-red-50 dark:bg-red-900/20 text-alert-critical text-xs font-bold rounded uppercase">Critical</span>
                                <div className="flex items-center gap-2 text-slate-400">
                                    <span className="text-xs">Unacknowledged</span>
                                    <span className="material-icons group-hover:text-primary transition-colors">expand_more</span>
                                </div>
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="bg-white dark:bg-[#1f2329] rounded shadow-sm border-l-4 border-alert-critical p-4 flex flex-col md:flex-row items-center justify-between gap-4 hover:shadow-md transition-shadow cursor-pointer group">
                            <div className="flex items-center gap-4 w-full md:w-auto">
                                <div className="w-8 h-8 rounded-full bg-alert-critical/10 flex items-center justify-center text-alert-critical shrink-0">
                                    <span className="material-icons text-sm">thermostat</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-800 dark:text-white text-sm">Geothermal Spike</h4>
                                    <p className="text-xs text-slate-500">ID: #AL-2023-892 • Deep Pit Zone • 09:15 AM</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                <span className="px-2 py-1 bg-red-50 dark:bg-red-900/20 text-alert-critical text-xs font-bold rounded uppercase">Critical</span>
                                <div className="flex items-center gap-2 text-slate-400">
                                    <span className="text-xs">Unacknowledged</span>
                                    <span className="material-icons group-hover:text-primary transition-colors">expand_more</span>
                                </div>
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="bg-white dark:bg-[#1f2329] rounded shadow-sm border-l-4 border-alert-warning p-4 flex flex-col md:flex-row items-center justify-between gap-4 hover:shadow-md transition-shadow cursor-pointer group opacity-90">
                            <div className="flex items-center gap-4 w-full md:w-auto">
                                <div className="w-8 h-8 rounded-full bg-alert-warning/10 flex items-center justify-center text-alert-warning shrink-0">
                                    <span className="material-icons text-sm">sensors</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-800 dark:text-white text-sm">Sensor Connectivity Loss</h4>
                                    <p className="text-xs text-slate-500">ID: #AL-2023-891 • Perimeter East • 08:30 AM</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                <span className="px-2 py-1 bg-orange-50 dark:bg-orange-900/20 text-alert-warning text-xs font-bold rounded uppercase">Warning</span>
                                <div className="flex items-center gap-2 text-slate-400">
                                    <span className="text-xs">Ticket Created</span>
                                    <span className="material-icons group-hover:text-primary transition-colors">expand_more</span>
                                </div>
                            </div>
                        </div>
                        {/* Item 4 */}
                        <div className="bg-white dark:bg-[#1f2329] rounded shadow-sm border-l-4 border-alert-warning p-4 flex flex-col md:flex-row items-center justify-between gap-4 hover:shadow-md transition-shadow cursor-pointer group opacity-90">
                            <div className="flex items-center gap-4 w-full md:w-auto">
                                <div className="w-8 h-8 rounded-full bg-alert-warning/10 flex items-center justify-center text-alert-warning shrink-0">
                                    <span className="material-icons text-sm">water</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-800 dark:text-white text-sm">Water Level Threshold</h4>
                                    <p className="text-xs text-slate-500">ID: #AL-2023-890 • Sump 4 • 08:12 AM</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                <span className="px-2 py-1 bg-orange-50 dark:bg-orange-900/20 text-alert-warning text-xs font-bold rounded uppercase">Warning</span>
                                <div className="flex items-center gap-2 text-slate-400">
                                    <span className="text-xs">Investigating</span>
                                    <span className="material-icons group-hover:text-primary transition-colors">expand_more</span>
                                </div>
                            </div>
                        </div>
                        {/* Item 5 */}
                        <div className="bg-white dark:bg-[#1f2329] rounded shadow-sm border-l-4 border-primary/40 p-4 flex flex-col md:flex-row items-center justify-between gap-4 hover:shadow-md transition-shadow cursor-pointer group opacity-80">
                            <div className="flex items-center gap-4 w-full md:w-auto">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary dark:text-white shrink-0">
                                    <span className="material-icons text-sm">update</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-800 dark:text-white text-sm">Scheduled Maintenance</h4>
                                    <p className="text-xs text-slate-500">ID: #INF-2023-889 • Sector A • 07:00 AM</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold rounded uppercase">Info</span>
                                <div className="flex items-center gap-2 text-slate-400">
                                    <span className="text-xs">Active</span>
                                    <span className="material-icons group-hover:text-primary transition-colors">expand_more</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </PageTransition>
    );
}
