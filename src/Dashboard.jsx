import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageTransition from './components/PageTransition';
import AnimatedCounter from './components/AnimatedCounter';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useSocket } from './SocketContext';

export default function Dashboard() {
    const { socket } = useSocket();
    const [stats, setStats] = useState({
        risk_score: 30,
        active_sensors: 84,
        alerts_count: 3
    });
    const [alerts, setAlerts] = useState([
        { id: 1, severity: 'Critical', message: 'Minor slide detected', sector: 'Sector 4-B', time: '2 min ago' },
        { id: 2, severity: 'Warning', message: 'Vibration threshold', sector: 'Haul Road C', time: '15 min ago' },
        { id: 3, severity: 'Info', message: 'Sensor 12 Calibrated', sector: '', time: '1 hr ago' }
    ]);
    const [connectionStatus, setConnectionStatus] = useState('Connecting...');

    useEffect(() => {
        if (!socket) return;

        setConnectionStatus('Online');

        socket.on('stats_update', (newStats) => {
            setStats(prev => ({ ...prev, ...newStats }));
        });

        socket.on('alert_new', (newAlert) => {
            setAlerts(prev => [newAlert, ...prev].slice(0, 5));
        });

        socket.on('disconnect', () => {
            setConnectionStatus('Offline');
        });

        return () => {
            socket.off('stats_update');
            socket.off('alert_new');
            socket.off('disconnect');
        };
    }, [socket]);
    return (
        <PageTransition>
            <div className="bg-background-light dark:bg-background-dark font-display text-primary dark:text-gray-200 h-full overflow-hidden flex flex-col h-screen">
                {/* Top Navigation */}
                <header className="h-16 bg-primary dark:bg-slate-900 flex items-center justify-between px-4 shadow-md z-20 flex-shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            {/* Navigate back to Landing Page */}
                            <Link to="/" className="w-8 h-8 rounded bg-status-warning flex items-center justify-center text-white font-bold">
                                <span className="material-icons text-sm">landscape</span>
                            </Link>
                            <h1 className="text-white font-semibold text-lg tracking-tight">GeoSafe <span className="text-gray-400 font-light">Monitor AI</span></h1>
                        </div>
                    </div>
                    <div className="flex-1 max-w-xl mx-8">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="material-icons text-gray-400 text-sm">search</span>
                            </div>
                            <input className="block w-full pl-10 pr-3 py-1.5 border-none rounded bg-primary-light text-white placeholder-gray-400 focus:ring-1 focus:ring-status-warning sm:text-sm transition-colors" placeholder="Search sensors, sectors, or alerts..." type="text" />
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className={`flex items-center gap-2 px-3 py-1 rounded text-xs text-white ${connectionStatus === 'Online' ? 'bg-status-safe' : 'bg-status-critical'}`}>
                            <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                            <span>{connectionStatus}</span>
                        </div>
                        <button className="text-gray-300 hover:text-white relative">
                            <span className="material-icons">notifications</span>
                            {stats.alerts_count > 0 && (
                                <span className="absolute top-0 right-0 w-2 h-2 bg-status-critical rounded-full border-2 border-primary"></span>
                            )}
                        </button>
                        <div className="w-8 h-8 rounded bg-gray-600 overflow-hidden border border-gray-500">
                            <img alt="User Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrHRiKDj9nmI0mfjVat_w2JaYQR7b33sWN3wjiGTngG-KJyivb6VKf7WYj86oeXCJ32f-IAwjWk5zr0BnBZMGU7Ukeo2LwW1AJy9AKedGdw5SChdtFmXSiV0tskONEWXhd7JN0Qew1zJDWvZcubhFiudAp6gXg8PYhJ7vIRhhfA1jCvQqi__hehYibgpSD5bubaqlr8ne7NfUXtywQQu1Xvlzaow-V0pValejU2scivAlpL3Yric78DkwjrRySd6msMMEehEEmGOmk" />
                        </div>
                    </div>
                </header>
                <div className="flex flex-1 overflow-hidden">
                    {/* Sidebar Navigation */}
                    <nav className="w-20 lg:w-64 bg-primary dark:bg-slate-900 flex flex-col justify-between py-6 z-10 border-r border-primary-light flex-shrink-0 transition-all duration-300">
                        <div className="space-y-1 px-2">
                            <Link to="/dashboard" className="group flex items-center px-2 py-3 text-sm font-medium rounded-lg bg-primary-light text-white border-l-4 border-status-warning">
                                <span className="material-icons mr-3 text-status-warning">dashboard</span>
                                <span className="hidden lg:block">Dashboard</span>
                            </Link>
                            <Link to="/map" className="group flex items-center px-2 py-3 text-sm font-medium rounded-lg text-gray-300 hover:bg-primary-light hover:text-white transition-colors">
                                <span className="material-icons mr-3 text-gray-400 group-hover:text-white">map</span>
                                <span className="hidden lg:block">Mine Overview</span>
                            </Link>
                            <Link to="/sensors" className="group flex items-center px-2 py-3 text-sm font-medium rounded-lg text-gray-300 hover:bg-primary-light hover:text-white transition-colors">
                                <span className="material-icons mr-3 text-gray-400 group-hover:text-white">sensors</span>
                                <span className="hidden lg:block">Sensors</span>
                            </Link>
                            <Link to="/analytics" className="group flex items-center px-2 py-3 text-sm font-medium rounded-lg text-gray-300 hover:bg-primary-light hover:text-white transition-colors">
                                <span className="material-icons mr-3 text-gray-400 group-hover:text-white">analytics</span>
                                <span className="hidden lg:block">Analytics</span>
                            </Link>
                            <Link to="/alerts" className="group flex items-center px-2 py-3 text-sm font-medium rounded-lg text-gray-300 hover:bg-primary-light hover:text-white transition-colors">
                                <span className="material-icons mr-3 text-gray-400 group-hover:text-white">warning</span>
                                <span className="hidden lg:block">Alerts</span>
                                {stats.alerts_count > 0 && (
                                    <span className="hidden lg:flex ml-auto bg-status-critical text-white py-0.5 px-2 rounded text-xs font-bold">{stats.alerts_count}</span>
                                )}
                            </Link>
                            <Link to="/predictions" className="group flex items-center px-2 py-3 text-sm font-medium rounded-lg text-gray-300 hover:bg-primary-light hover:text-white transition-colors">
                                <span className="material-icons mr-3 text-gray-400 group-hover:text-white">psychology</span>
                                <span className="hidden lg:block">AI Predictions</span>
                            </Link>
                        </div>
                        <div className="px-4 hidden lg:block">
                            <div className="bg-primary-light rounded p-3">
                                <p className="text-xs text-gray-400 uppercase font-semibold mb-2">Device Status</p>
                                <div className="flex items-center justify-between text-white text-sm mb-1">
                                    <span>LiDAR</span>
                                    <span className="text-status-safe">Online</span>
                                </div>
                                <div className="flex items-center justify-between text-white text-sm">
                                    <span>Seismic</span>
                                    <span className="text-status-warning">Calibrating</span>
                                </div>
                            </div>
                        </div>
                    </nav>
                    {/* Main Content */}
                    <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-6">
                        {/* Risk Banner */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="w-full bg-status-warning/10 border-l-4 border-status-warning rounded-r shadow-sm mb-6 p-4 flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3">
                                <span className="material-icons text-status-warning text-3xl">warning_amber</span>
                                <div>
                                    <h2 className="text-status-warning font-bold text-lg leading-tight">CURRENT RISK LEVEL: {stats.risk_score > 50 ? 'HIGH' : stats.risk_score > 20 ? 'MODERATE' : 'LOW'}</h2>
                                    <p className="text-primary/70 dark:text-gray-300 text-sm">Risk Score: {stats.risk_score}%. Proceed with caution.</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="px-4 py-2 bg-white dark:bg-primary text-primary dark:text-white border border-gray-200 dark:border-gray-600 rounded text-sm font-medium shadow-sm hover:bg-gray-50 dark:hover:bg-primary-light transition-colors">View Details</button>
                                <button className="px-4 py-2 bg-status-warning text-white rounded text-sm font-medium shadow-sm hover:bg-orange-600 transition-colors">Acknowledge</button>
                            </div>
                        </motion.div>
                        {/* Dashboard Grid */}
                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                            {/* Column 1: Status & Info (3 cols) */}
                            <div className="xl:col-span-3 space-y-6">
                                {/* Weather Widget */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 0.1 }}
                                    className="bg-white dark:bg-primary rounded-lg shadow-sm p-5 border border-gray-100 dark:border-gray-700"
                                >
                                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Site Conditions</h3>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2">
                                            <span className="material-icons text-yellow-500 text-4xl">wb_sunny</span>
                                            <div>
                                                <span className="text-3xl font-bold text-primary dark:text-white">24°C</span>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">Clear Sky</p>
                                            </div>
                                        </div>
                                        <div className="text-right text-sm text-gray-500 dark:text-gray-400">
                                            <p>Wind: <span className="font-medium text-primary dark:text-white">12 km/h NW</span></p>
                                            <p>Hum: <span className="font-medium text-primary dark:text-white">45%</span></p>
                                        </div>
                                    </div>
                                    <div className="h-1 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 w-3/4"></div>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-2 text-center">Visibility: 10km (Good)</p>
                                </motion.div>
                                {/* System Health */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    className="bg-white dark:bg-primary rounded-lg shadow-sm p-5 border border-gray-100 dark:border-gray-700"
                                >
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">System Health</h3>
                                        <span className="text-status-safe text-xs font-bold bg-status-safe/10 px-2 py-0.5 rounded">98% Uptime</span>
                                    </div>
                                    <ul className="space-y-4">
                                        <li className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <span className="w-2 h-2 rounded-full bg-status-safe"></span>
                                                <span className="text-sm font-medium text-primary dark:text-white">Sensors Online</span>
                                            </div>
                                            <span className="text-sm font-bold font-mono">
                                                <AnimatedCounter from={0} to={stats.active_sensors} />/85
                                            </span>
                                        </li>
                                        <li className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <span className="w-2 h-2 rounded-full bg-status-safe"></span>
                                                <span className="text-sm font-medium text-primary dark:text-white">Data Latency</span>
                                            </div>
                                            <span className="text-sm font-bold font-mono text-status-safe">
                                                <AnimatedCounter from={0} to={24} />ms
                                            </span>
                                        </li>
                                        <li className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <span className="w-2 h-2 rounded-full bg-status-warning"></span>
                                                <span className="text-sm font-medium text-primary dark:text-white">Storage</span>
                                            </div>
                                            <span className="text-sm font-bold font-mono text-status-warning">
                                                <AnimatedCounter from={0} to={82} />%
                                            </span>
                                        </li>
                                    </ul>
                                </motion.div>
                                {/* Critical Alerts Widget */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 0.3 }}
                                    className="bg-white dark:bg-primary rounded-lg shadow-sm p-0 border border-gray-100 dark:border-gray-700 overflow-hidden"
                                >
                                    <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Alerts</h3>
                                        {stats.alerts_count > 0 && <span className="bg-status-critical text-white text-xs font-bold px-2 py-0.5 rounded">{stats.alerts_count} Active</span>}
                                    </div>
                                    <div className="divide-y divide-gray-100 dark:divide-gray-700 max-h-[300px] overflow-y-auto">
                                        {alerts.length === 0 ? (
                                            <div className="p-4 text-center text-gray-400 text-sm">No active alerts</div>
                                        ) : (
                                            alerts.map((alert, index) => (
                                                <div key={index} className={`p-4 border-l-4 ${alert.severity === 'Critical' ? 'border-status-critical bg-status-critical/5' : alert.severity === 'Warning' ? 'border-status-warning' : 'border-gray-300'} hover:bg-gray-50 dark:hover:bg-primary-light transition-colors cursor-pointer`}>
                                                    <div className="flex justify-between mb-1">
                                                        <span className={`${alert.severity === 'Critical' ? 'text-status-critical' : alert.severity === 'Warning' ? 'text-status-warning' : 'text-gray-500'} font-bold text-xs uppercase`}>{alert.severity}</span>
                                                        <span className="text-gray-400 text-xs">{alert.timestamp ? new Date(alert.timestamp).toLocaleTimeString() : 'Just now'}</span>
                                                    </div>
                                                    <p className="text-sm font-medium text-primary dark:text-white">{alert.message}</p>
                                                    {alert.sector && <p className="text-xs text-gray-500 dark:text-gray-400">{alert.sector}</p>}
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </motion.div>
                            </div>
                            {/* Column 2: Main Visualization (6 cols) */}
                            <div className="xl:col-span-6 flex flex-col gap-6">
                                {/* 3D Mine Visualization */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.6 }}
                                    className="bg-white dark:bg-primary rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col h-[500px]"
                                >
                                    <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-slate-800">
                                        <h3 className="text-sm font-semibold text-primary dark:text-white">Mine Site Topological View</h3>
                                        <div className="flex gap-2">
                                            <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-500"><span className="material-icons text-sm">layers</span></button>
                                            <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-500"><span className="material-icons text-sm">zoom_out_map</span></button>
                                        </div>
                                    </div>
                                    <div className="flex-1 relative bg-gray-900 overflow-hidden group">
                                        {/* Simulated 3D Map Image */}
                                        <img alt="Top-down abstract wireframe view of open pit mine terrain" className="w-full h-full object-cover opacity-60 mix-blend-overlay absolute inset-0 z-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8HBaz_flayfP3W5jmoHkQpzdkB6Hsk9_3QScvtqxu6sYZKE0AchuYK7le4tPnnUwHpfDUBb17ATDweMtIW8i-GV-0x-fF0vgeaB4jIHG0Z6p7Lzs5XNs8jAwgBM_Mf1oj3o_ZLmdoGyXDH9EJDpchwsBWLBXb6Vd1uGXzBYde_TN7_1CmntInO453_G5eWjFLtzZTnLHmyXx3ZLTaBXFZ9TO0YBMWmLH-jVfrClOyadVUwH_K74ZJCqfk7nEAg8PqW0VSp866_GQ1" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent z-10"></div>
                                        {/* UI Overlays on Map */}
                                        <div className="absolute top-1/3 left-1/4 animate-pulse">
                                            <div className="w-4 h-4 bg-status-critical rounded-full border-2 border-white shadow-[0_0_15px_rgba(231,76,60,0.8)]"></div>
                                            <div className="absolute top-0 left-6 bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded whitespace-nowrap border border-status-critical">
                                                Risk Detected
                                            </div>
                                        </div>
                                        <div className="absolute bottom-1/3 right-1/3">
                                            <div className="w-3 h-3 bg-status-safe rounded-full border border-white"></div>
                                        </div>
                                        <div className="absolute top-1/2 right-1/4">
                                            <div className="w-3 h-3 bg-status-warning rounded-full border border-white"></div>
                                        </div>
                                        {/* Grid Overlay */}
                                        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.1 }}></div>
                                    </div>
                                    <div className="p-3 bg-white dark:bg-primary border-t border-gray-100 dark:border-gray-700 flex justify-between items-center text-xs text-gray-500">
                                        <span>Sector 4 View</span>
                                        <span>Updated: Live</span>
                                    </div>
                                </motion.div>
                                {/* Live Sensor Feed Chart */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.4 }}
                                    className="bg-white dark:bg-primary rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 p-5 flex-1 min-h-[250px]"
                                >
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Live Sensor Data Stream</h3>
                                        <div className="flex gap-3 text-xs">
                                            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> LiDAR</div>
                                            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-status-critical"></span> Seismic</div>
                                            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Accel</div>
                                        </div>
                                    </div>
                                    <div className="relative h-40 w-full chart-grid rounded border border-dashed border-gray-200 dark:border-gray-700 flex items-end px-2 pb-2 overflow-hidden">
                                        {/* Simulated Chart Lines using SVG */}
                                        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                                            {/* Seismic (Red) - Spikey */}
                                            <motion.path
                                                initial={{ pathLength: 0 }}
                                                animate={{ pathLength: 1 }}
                                                transition={{ duration: 2, ease: "easeInOut" }}
                                                className="opacity-80" d="M0,80 Q20,80 30,75 T60,85 T90,70 T120,80 T150,40 T180,90 T210,80 T240,75 T270,85 T300,80 T330,82 T360,30 T390,90 T420,80 T450,85 T480,80 T510,75 L600,75" fill="none" stroke="#e74c3c" strokeWidth="2"
                                            />
                                            {/* LiDAR (Blue) - Smooth */}
                                            <motion.path
                                                initial={{ pathLength: 0 }}
                                                animate={{ pathLength: 1 }}
                                                transition={{ duration: 2, ease: "easeInOut", delay: 0.2 }}
                                                className="opacity-80" d="M0,50 C50,45 100,55 150,52 C200,49 250,51 300,50 C350,49 400,51 450,50 C500,49 550,51 600,50" fill="none" stroke="#3498db" strokeWidth="2"
                                            />
                                            {/* Accel (Purple) - Jittery */}
                                            <motion.path
                                                initial={{ pathLength: 0 }}
                                                animate={{ pathLength: 1 }}
                                                transition={{ duration: 2, ease: "easeInOut", delay: 0.4 }}
                                                className="opacity-60" d="M0,60 L20,62 L40,58 L60,61 L80,59 L100,60 L120,63 L140,57 L160,60 L180,61 L200,59 L220,60 L240,62 L260,58 L280,60 L300,61 L320,59 L340,60 L360,63 L380,57 L400,60 L600,60" fill="none" stroke="#9b59b6" strokeWidth="2"
                                            />
                                        </svg>
                                        {/* Labels X-Axis */}
                                        <div className="absolute bottom-0 w-full flex justify-between text-[10px] text-gray-400 font-mono px-2">
                                            <span>12:00</span>
                                            <span>12:05</span>
                                            <span>12:10</span>
                                            <span>12:15</span>
                                            <span>12:20</span>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                            {/* Column 3: AI & Stats (3 cols) */}
                            <div className="xl:col-span-3 space-y-6">
                                {/* Latest AI Prediction */}
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 0.1 }}
                                    className="bg-gradient-to-br from-primary to-primary-light dark:from-slate-800 dark:to-slate-900 rounded-lg shadow-lg p-6 text-white border border-primary-light"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-xs font-semibold text-gray-300 uppercase tracking-wider">AI Risk Probability</h3>
                                        <span className="material-icons text-status-warning opacity-80">trending_up</span>
                                    </div>
                                    <div className="flex items-baseline gap-2 mb-2">
                                        <span className="text-5xl font-bold tracking-tight">
                                            <AnimatedCounter from={0} to={34.2} duration={2} decimals={1} />%
                                        </span>
                                        <span className="text-sm text-status-warning font-medium">+2.4%</span>
                                    </div>
                                    <p className="text-sm text-gray-300 mb-6">Probability of rockfall event in next 4 hours based on micro-seismic patterns.</p>
                                    <div className="space-y-3">
                                        <div>
                                            <div className="flex justify-between text-xs text-gray-400 mb-1">
                                                <span>Confidence Score</span>
                                                <span>92%</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: "92%" }}
                                                    transition={{ duration: 1.5, delay: 0.5 }}
                                                    className="h-full bg-status-safe"
                                                ></motion.div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-xs text-gray-400 mb-1">
                                                <span>Model Latency</span>
                                                <span>12ms</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: "15%" }}
                                                    transition={{ duration: 1.5, delay: 0.7 }}
                                                    className="h-full bg-blue-400"
                                                ></motion.div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                                {/* Quick Stats Grid */}
                                <div className="grid grid-cols-2 gap-4">
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        className="bg-white dark:bg-primary p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700"
                                    >
                                        <div className="text-gray-400 text-xs uppercase font-medium mb-2">Total Alerts</div>
                                        <div className="text-2xl font-bold text-primary dark:text-white">
                                            <AnimatedCounter from={0} to={12} />
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1">Today</div>
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        className="bg-white dark:bg-primary p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700"
                                    >
                                        <div className="text-gray-400 text-xs uppercase font-medium mb-2">Active Sensors</div>
                                        <div className="text-2xl font-bold text-primary dark:text-white">
                                            <AnimatedCounter from={0} to={84} />
                                        </div>
                                        <div className="text-xs text-status-critical mt-1">-1 Offline</div>
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        className="bg-white dark:bg-primary p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700"
                                    >
                                        <div className="text-gray-400 text-xs uppercase font-medium mb-2">Battery Avg</div>
                                        <div className="text-2xl font-bold text-primary dark:text-white">
                                            <AnimatedCounter from={0} to={78} />%
                                        </div>
                                        <div className="text-xs text-status-safe mt-1">Optimal</div>
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        className="bg-white dark:bg-primary p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700"
                                    >
                                        <div className="text-gray-400 text-xs uppercase font-medium mb-2">Personnel</div>
                                        <div className="text-2xl font-bold text-primary dark:text-white">
                                            <AnimatedCounter from={0} to={42} />
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1">On Site</div>
                                    </motion.div>
                                </div>
                                {/* AI Model Status List */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.5 }}
                                    className="bg-white dark:bg-primary rounded-lg shadow-sm p-5 border border-gray-100 dark:border-gray-700"
                                >
                                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Model Infrastructure</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-blue-600 dark:text-blue-400">
                                                <span className="material-icons text-sm">memory</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-primary dark:text-white">GeoPredict v2.4</p>
                                                <p className="text-xs text-gray-500">Inference Running • GPU: 45%</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded text-green-600 dark:text-green-400">
                                                <span className="material-icons text-sm">cloud_sync</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-primary dark:text-white">Data Pipeline</p>
                                                <p className="text-xs text-gray-500">Synced 12s ago • No Errors</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded text-purple-600 dark:text-purple-400">
                                                <span className="material-icons text-sm">storage</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-primary dark:text-white">Historical DB</p>
                                                <p className="text-xs text-gray-500">Archiving active • 4.2TB</p>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="w-full mt-5 py-2 text-xs font-medium text-primary border border-gray-200 rounded hover:bg-gray-50 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-primary-light transition-colors">
                                        View Model Logs
                                    </button>
                                </motion.div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </PageTransition>
    );
}
