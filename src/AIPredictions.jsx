import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PageTransition from './components/PageTransition';

export default function AIPredictions() {
    const location = useLocation();
    const [model, setModel] = useState('xgboost');
    const [confidence, setConfidence] = useState(85);

    // Determine active tab based on URL path
    const apiTab = location.pathname === '/analytics' ? 'analytics' : 'prediction';

    return (
        <PageTransition>
            <div className="bg-background-light dark:bg-background-dark font-display text-primary dark:text-gray-200 h-screen overflow-hidden flex flex-col">
                {/* Top Navigation */}
                <nav className="h-16 bg-primary text-white flex items-center justify-between px-6 shadow-md shrink-0 z-20">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="p-2 bg-white/10 rounded-lg">
                                <span className="material-icons text-xl">landscape</span>
                            </div>
                            <div>
                                <h1 className="font-bold text-lg leading-tight">RockShield AI</h1>
                                <p className="text-xs text-gray-300">Geotechnical Monitoring System v4.2</p>
                            </div>
                        </Link>
                    </div>
                    <div className="flex items-center gap-6">
                        <nav className="flex space-x-1 text-sm font-medium mr-4">
                            <Link className="px-3 py-1.5 text-slate-300 hover:text-white hover:bg-white/5 rounded transition-colors" to="/dashboard">Dashboard</Link>
                            <Link className="px-3 py-1.5 text-slate-300 hover:text-white hover:bg-white/5 rounded transition-colors" to="/map">Map</Link>
                            <Link className="px-3 py-1.5 text-slate-300 hover:text-white hover:bg-white/5 rounded transition-colors" to="/sensors">Sensors</Link>
                            <Link className={`px-3 py-1.5 rounded transition-colors ${location.pathname === '/analytics' ? 'bg-white/10 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'}`} to="/analytics">Analytics</Link>
                            <Link className={`px-3 py-1.5 rounded transition-colors ${location.pathname === '/predictions' ? 'bg-white/10 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'}`} to="/predictions">AI Predictions</Link>
                            <Link className="px-3 py-1.5 text-slate-300 hover:text-white hover:bg-white/5 rounded transition-colors" to="/alerts">Alerts</Link>
                        </nav>
                        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-black/20 rounded text-sm">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                            <span>System Operational</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="relative p-1 hover:bg-white/10 rounded-full transition-colors">
                                <span className="material-icons">notifications</span>
                                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-gray-300 overflow-hidden border border-gray-400">
                                    <img alt="Engineer Profile Photo" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp7897bbAlvZ08b2eBavTajdHDsjzpbcjkgKc7ufXr1vTGxGzInygZE0-l6JHAOA-9jh9u6SBFEprN8kky3E7i4JzTRJdFPklB0Uq2-G5H7mqXZ9xZNPUfaxgNv1kfUOd4SgBNtXFiQMfw01e2B1mHWoNuuu0xl2kyvrxGQV_N70mn3dXKEyESQdWj0ht6gVLXOcq5JtoRAjGcVHEky65XV9mq9NYu2vDw2Rx1yyMENjtmVQAgDY0obmr7bitsO6LzeszETqCYbWzQ" />
                                </div>
                                <span className="text-sm font-medium hidden sm:block">Eng. D. Silva</span>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Main Content Area */}
                <main className="flex-1 flex overflow-hidden">
                    {/* Left Panel: Configuration */}
                    <aside className="w-full max-w-md bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col shadow-lg z-10 overflow-y-auto">
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                            <h2 className="text-xl font-bold text-primary dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary/70 dark:text-gray-400">tune</span>
                                Run Prediction
                            </h2>
                            <p className="text-sm text-gray-500 mt-1">Configure model parameters for Sector B</p>
                        </div>
                        <div className="p-6 space-y-8 flex-1">
                            {/* Data Source */}
                            <div className="space-y-3">
                                <label className="block text-sm font-semibold uppercase tracking-wider text-gray-500">Data Window</label>
                                <div className="relative">
                                    <select className="w-full pl-4 pr-10 py-3 bg-background-light dark:bg-background-dark border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary font-medium text-primary dark:text-white appearance-none">
                                        <option>Last 24 Hours</option>
                                        <option defaultValue>Last 48 Hours</option>
                                        <option>Last 7 Days</option>
                                        <option>Custom Range...</option>
                                    </select>
                                    <span className="material-icons absolute right-3 top-3 text-gray-500 pointer-events-none">expand_more</span>
                                </div>
                                <p className="text-xs text-gray-500 flex items-center gap-1">
                                    <span className="material-icons text-xs">info</span>
                                    Includes seismic, rainfall, and inclinometer data.
                                </p>
                            </div>
                            {/* Model Selection */}
                            <div className="space-y-3">
                                <label className="block text-sm font-semibold uppercase tracking-wider text-gray-500">Prediction Model</label>
                                <div className="grid grid-cols-1 gap-3">
                                    <label className={`relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${model === 'xgboost' ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}>
                                        <input
                                            type="radio"
                                            name="model"
                                            className="h-4 w-4 text-primary border-gray-300 focus:ring-primary"
                                            checked={model === 'xgboost'}
                                            onChange={() => setModel('xgboost')}
                                        />
                                        <div className="ml-3 block">
                                            <span className="block text-sm font-bold text-primary dark:text-white">XGBoost Classifier</span>
                                            <span className="block text-xs text-gray-500">Optimized for gradient boosting</span>
                                        </div>
                                        <span className="absolute top-4 right-4 text-xs font-bold bg-primary text-white px-2 py-0.5 rounded">REC</span>
                                    </label>
                                    <label className={`relative flex items-center p-4 border rounded-lg cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700/50 ${model === 'randomforest' ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-gray-700'}`}>
                                        <input
                                            type="radio"
                                            name="model"
                                            className="h-4 w-4 text-primary border-gray-300 focus:ring-primary"
                                            checked={model === 'randomforest'}
                                            onChange={() => setModel('randomforest')}
                                        />
                                        <div className="ml-3 block">
                                            <span className="block text-sm font-bold text-gray-700 dark:text-gray-200">Random Forest</span>
                                            <span className="block text-xs text-gray-500">Ensemble learning method</span>
                                        </div>
                                    </label>
                                </div>
                            </div>
                            {/* Confidence Threshold */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <label className="block text-sm font-semibold uppercase tracking-wider text-gray-500">Confidence Threshold</label>
                                    <span className="text-lg font-bold text-primary dark:text-white bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">{confidence}%</span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={confidence}
                                    onChange={(e) => setConfidence(e.target.value)}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-slider accent-primary"
                                />
                                <div className="flex justify-between text-xs text-gray-400 font-medium">
                                    <span>Sensitive (50%)</span>
                                    <span>Balanced (75%)</span>
                                    <span>Strict (90%)</span>
                                </div>
                            </div>
                        </div>
                        {/* Action Area */}
                        <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                            <button className="w-full bg-[#f39c12] hover:bg-[#e67e22] text-white text-lg font-bold py-4 px-6 rounded-lg shadow-lg hover:shadow-xl transform active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                                <span className="material-icons">play_arrow</span>
                                RUN PREDICTION
                            </button>
                            <div className="mt-3 text-center">
                                <span className="text-xs text-gray-500">Est. processing time: ~12 seconds</span>
                            </div>
                        </div>
                    </aside>

                    {/* Right Panel: Results Dashboard */}
                    <section className="flex-1 bg-background-light dark:bg-background-dark p-6 overflow-y-auto">
                        <div className="max-w-6xl mx-auto space-y-6">
                            {/* Dashboard Header */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-primary dark:text-white">
                                        {apiTab === 'analytics' ? 'Historical Data Analytics' : 'Analysis Results'}
                                        <span className="text-gray-400 font-normal ml-2 text-lg">#PK-902</span>
                                    </h2>
                                    <p className="text-sm text-gray-500">Generated: Just now • Sector B-5 • {model === 'xgboost' ? 'XGBoost' : 'Random Forest'} Model</p>
                                </div>
                                <div className="flex gap-2">
                                    <button className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 flex items-center gap-2 shadow-sm">
                                        <span className="material-icons text-sm">file_download</span> Export Report
                                    </button>
                                    <button className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 flex items-center gap-2 shadow-sm">
                                        <span className="material-icons text-sm">share</span> Share
                                    </button>
                                </div>
                            </div>

                            {/* Analytics View Content */}
                            {apiTab === 'analytics' && (
                                <div className="space-y-6 animate-fade-in">
                                    {/* Analytics-specific Graphs */}
                                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                                        <h3 className="text-sm font-bold text-primary dark:text-white uppercase tracking-wide mb-4">Historical Sensor Correlations</h3>
                                        <div className="h-64 w-full flex items-end justify-between gap-1 px-4 relative">
                                            {/* Simulated Bar/Heatmap Chart */}
                                            {[...Array(24)].map((_, i) => (
                                                <div key={i} className="w-full bg-blue-100 dark:bg-blue-900/30 rounded-t hover:bg-blue-200 transition-colors relative group">
                                                    <div
                                                        className="absolute bottom-0 w-full bg-blue-500 dark:bg-blue-400 rounded-t"
                                                        style={{ height: `${30 + Math.random() * 50}%` }}
                                                    ></div>
                                                    {/* Tooltip */}
                                                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-10">
                                                        Day {i + 1}: {Math.floor(Math.random() * 100)} events
                                                    </div>
                                                </div>
                                            ))}
                                            <div className="absolute bottom-0 w-full h-px bg-gray-200 dark:bg-gray-600"></div>
                                        </div>
                                        <div className="flex justify-between mt-2 text-xs text-gray-400">
                                            <span>30 Days Ago</span>
                                            <span>Today</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                                            <h3 className="text-sm font-bold text-primary dark:text-white uppercase tracking-wide mb-4">Risk Distribution</h3>
                                            <div className="flex items-center justify-center h-48">
                                                <div className="relative w-32 h-32 rounded-full border-[16px] border-green-500 dark:border-green-400" style={{ borderRightColor: '#f39c12', borderBottomColor: '#f39c12', transform: 'rotate(45deg)' }}>
                                                    <div className="absolute inset-0 flex items-center justify-center -rotate-45">
                                                        <div className="text-center">
                                                            <span className="block text-2xl font-bold text-primary dark:text-white">Total</span>
                                                            <span className="text-xs text-gray-500">142 Events</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex justify-center gap-4 mt-4 text-xs font-medium">
                                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Low (65%)</span>
                                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> Med (35%)</span>
                                            </div>
                                        </div>

                                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                                            <h3 className="text-sm font-bold text-primary dark:text-white uppercase tracking-wide mb-4">Anomaly Detection Log</h3>
                                            <div className="space-y-3 overflow-y-auto h-48 pr-2 custom-scrollbar">
                                                {[1, 2, 3, 4, 5].map((item) => (
                                                    <div key={item} className="p-3 bg-red-50 dark:bg-red-900/10 rounded border border-red-100 dark:border-red-900/30 flex justify-between items-center">
                                                        <div>
                                                            <p className="text-xs font-bold text-red-800 dark:text-red-300">Seismic Spike Detected</p>
                                                            <p className="text-[10px] text-red-600 dark:text-red-400">Sector B • {item * 2} days ago</p>
                                                        </div>
                                                        <span className="text-xs font-mono text-red-700 dark:text-red-300">9.{item} Rch</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Prediction View Content */}
                            {apiTab === 'prediction' && (
                                <>
                                    {/* Top KPI Row */}
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                        {/* Main Risk Gauge Card */}
                                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col items-center justify-center relative overflow-hidden">
                                            <h3 className="absolute top-4 left-4 text-sm font-bold text-gray-500 uppercase tracking-wide">Risk Score</h3>
                                            {/* Semi-circle Gauge Implementation */}
                                            <div className="relative w-48 h-24 mt-8 mb-4">
                                                {/* Background Arc */}
                                                <div className="w-48 h-48 rounded-full border-[20px] border-gray-100 dark:border-gray-700 absolute top-0 left-0" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)' }}></div>
                                                {/* Active Arc */}
                                                <div className="w-48 h-48 rounded-full border-[20px] border-[#f1c40f] absolute top-0 left-0" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)', transform: 'rotate(34deg)' }}></div>
                                                {/* Inner Content */}
                                                <div className="absolute bottom-0 w-full text-center">
                                                    <span className="text-4xl font-extrabold text-primary dark:text-white block">34.2%</span>
                                                </div>
                                            </div>
                                            <div className="text-center mt-2">
                                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 font-bold text-sm">
                                                    <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                                                    MODERATE RISK
                                                </div>
                                                <p className="text-xs text-gray-400 mt-2">Threshold for Alert: 45.0%</p>
                                            </div>
                                        </div>

                                        {/* Metric Card 1 */}
                                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col justify-between">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide">Est. Time to Failure</h3>
                                                    <div className="mt-4 flex items-baseline gap-2">
                                                        <span className="text-3xl font-extrabold text-primary dark:text-white">48-72</span>
                                                        <span className="text-lg font-medium text-gray-500">Hours</span>
                                                    </div>
                                                </div>
                                                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary dark:text-blue-400">
                                                    <span className="material-icons">timer</span>
                                                </div>
                                            </div>
                                            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                                                <div className="flex items-center text-sm text-gray-500">
                                                    <span className="material-icons text-sm mr-1">update</span> Updated from sensors 5m ago
                                                </div>
                                            </div>
                                        </div>

                                        {/* Metric Card 2 */}
                                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col justify-between">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide">Impact Zone</h3>
                                                    <div className="mt-4">
                                                        <span className="text-3xl font-extrabold text-primary dark:text-white">Sector B-5</span>
                                                    </div>
                                                </div>
                                                <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-600 dark:text-red-400">
                                                    <span className="material-icons">warning_amber</span>
                                                </div>
                                            </div>
                                            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                                                <div className="flex items-center gap-2">
                                                    <div className="h-10 w-16 bg-gray-200 rounded overflow-hidden relative">
                                                        <img alt="Map thumbnail" className="w-full h-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW23H0qs2OTTChsjXB9aobI0KQGsG8xtQ4jguLdyA0TufgzAVOh4QCubO1Q3883-ukSsY4ofWm0JX4OidcONlNenYtLyZtBg0MjjTZz-9sqU3KD2U_TkCZoW7jKDgMGCx_ScWXtLSAvwFuch3TRHFhBTo7XCCTvHAK_mv6yP_oJSLaW6UvdMsFSur4EfQBujhY_sYRtTqye1zO2_j_XPOs3kv9L6Qbl44JAay0pg8xg1hGlHaWDcYI8m7NxM6-4lwAy6rMbPE-QCmG" />
                                                    </div>
                                                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">View on Map</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Charts Row */}
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-96">
                                        {/* Feature Importance (Bar Chart) */}
                                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 lg:col-span-1 flex flex-col">
                                            <h3 className="text-sm font-bold text-primary dark:text-white uppercase tracking-wide mb-6">Key Risk Drivers</h3>
                                            <div className="flex-1 flex flex-col justify-center space-y-5">
                                                {/* Bar 1 */}
                                                <div className="group">
                                                    <div className="flex justify-between text-sm mb-1">
                                                        <span className="font-medium text-gray-700 dark:text-gray-300">Accelerometer</span>
                                                        <span className="font-bold text-primary dark:text-white">35%</span>
                                                    </div>
                                                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5">
                                                        <div className="bg-primary h-2.5 rounded-full" style={{ width: '35%' }}></div>
                                                    </div>
                                                </div>
                                                {/* Bar 2 */}
                                                <div className="group">
                                                    <div className="flex justify-between text-sm mb-1">
                                                        <span className="font-medium text-gray-700 dark:text-gray-300">Rainfall (mm)</span>
                                                        <span className="font-bold text-primary dark:text-white">20%</span>
                                                    </div>
                                                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5">
                                                        <div className="bg-primary/70 h-2.5 rounded-full" style={{ width: '20%' }}></div>
                                                    </div>
                                                </div>
                                                {/* Bar 3 */}
                                                <div className="group">
                                                    <div className="flex justify-between text-sm mb-1">
                                                        <span className="font-medium text-gray-700 dark:text-gray-300">Seismic Event</span>
                                                        <span className="font-bold text-primary dark:text-white">15%</span>
                                                    </div>
                                                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5">
                                                        <div className="bg-primary/50 h-2.5 rounded-full" style={{ width: '15%' }}></div>
                                                    </div>
                                                </div>
                                                {/* Bar 4 */}
                                                <div className="group">
                                                    <div className="flex justify-between text-sm mb-1">
                                                        <span className="font-medium text-gray-700 dark:text-gray-300">Inclinometer</span>
                                                        <span className="font-bold text-primary dark:text-white">12%</span>
                                                    </div>
                                                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5">
                                                        <div className="bg-primary/30 h-2.5 rounded-full" style={{ width: '12%' }}></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Time Series (Line Chart Simulation) */}
                                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 lg:col-span-2 flex flex-col relative">
                                            <div className="flex justify-between items-center mb-4">
                                                <h3 className="text-sm font-bold text-primary dark:text-white uppercase tracking-wide">Predictive Stability Trend</h3>
                                                <div className="flex gap-2">
                                                    <span className="flex items-center text-xs text-gray-500"><span className="w-2 h-2 rounded-full bg-blue-500 mr-1"></span> Risk Score</span>
                                                    <span className="flex items-center text-xs text-gray-500"><span className="w-2 h-2 rounded-full bg-blue-100 mr-1"></span> Confidence Interval</span>
                                                </div>
                                            </div>
                                            <div className="flex-1 w-full relative chart-grid border-l border-b border-gray-200 dark:border-gray-700">
                                                {/* This SVG simulates a line chart with a confidence interval area */}
                                                <svg className="absolute inset-0 w-full h-full p-2" preserveAspectRatio="none" viewBox="0 0 400 200">
                                                    {/* Confidence Interval (Shaded Area) */}
                                                    <path d="M0,150 Q100,140 200,100 T400,60 L400,100 Q300,140 200,160 T0,180 Z" fill="rgba(43, 61, 79, 0.1)" stroke="none"></path>
                                                    {/* Main Line */}
                                                    <path d="M0,165 Q100,150 200,130 T400,80" fill="none" stroke="#2b3d4f" strokeLinecap="round" strokeWidth="3"></path>
                                                    {/* Threshold Line */}
                                                    <line stroke="#e74c3c" strokeDasharray="5,5" strokeWidth="1" x1="0" x2="400" y1="50" y2="50"></line>
                                                    <text fill="#e74c3c" fontFamily="Inter" fontSize="10" x="380" y="45">CRITICAL</text>
                                                    {/* Current Point Marker */}
                                                    <circle cx="200" cy="130" fill="#f39c12" r="4" stroke="white" strokeWidth="2"></circle>
                                                    {/* Projected Point Marker */}
                                                    <circle cx="400" cy="80" fill="#2b3d4f" r="4" stroke="white" strokeWidth="2"></circle>
                                                </svg>
                                                {/* Axis Labels */}
                                                <div className="absolute bottom-[-20px] left-0 w-full flex justify-between text-xs text-gray-400 font-medium">
                                                    <span>Now - 48h</span>
                                                    <span>Now</span>
                                                    <span>Now + 48h</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Footer / Status Strip */}
                            <div className="bg-primary/5 border border-primary/10 rounded-lg p-3 flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                                <div className="flex items-center gap-4">
                                    <span className="flex items-center gap-1"><span className="material-icons text-xs">storage</span> DB Latency: 24ms</span>
                                    <span className="flex items-center gap-1"><span className="material-icons text-xs">cloud_queue</span> Cloud Sync: Active</span>
                                </div>
                                <div>
                                    Prediction Engine ID: <span className="font-mono">eng_v4.2.1_build882</span>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </PageTransition>
    );
}
