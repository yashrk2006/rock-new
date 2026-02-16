import React, { useState, useEffect } from 'react';
import { useSocket } from './SocketContext';
import { Link } from 'react-router-dom';
import PageTransition from './components/PageTransition';

export default function Alerts() {
    const { socket } = useSocket();
    const [alerts, setAlerts] = useState([]);
    const [sensorsMap, setSensorsMap] = useState({});
    const [filterSeverity, setFilterSeverity] = useState('All Severities');
    const [filterLocation, setFilterLocation] = useState('All Locations');
    const [filterStatus, setFilterStatus] = useState('Status: Active');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        // Fetch Sensors for Sector Context
        fetch('http://localhost:3001/api/sensors')
            .then(res => res.json())
            .then(data => {
                const map = {};
                data.data.forEach(s => map[s.id] = s.sector);
                setSensorsMap(map);
            });

        // Fetch Initial Alerts
        fetch('http://localhost:3001/api/alerts')
            .then(res => res.json())
            .then(data => setAlerts(data.data));
    }, []);

    useEffect(() => {
        if (!socket) return;
        socket.on('alert_new', (newAlert) => {
            setAlerts(prev => [newAlert, ...prev]);
        });
        return () => socket.off('alert_new');
    }, [socket]);

    const filteredAlerts = alerts.filter(alert => {
        const matchesSeverity = filterSeverity === 'All Severities' || alert.severity === filterSeverity;
        const matchesStatus = filterStatus.startsWith('Status: ')
            ? (filterStatus === 'Status: Active' ? alert.status !== 'Resolved' : alert.status === filterStatus.replace('Status: ', ''))
            : true;
        const matchesSearch = alert.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            alert.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
            alert.message.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSeverity && matchesStatus && matchesSearch;
    });

    const stats = {
        critical: alerts.filter(a => a.severity === 'Critical' && a.status !== 'Resolved').length,
        warning: alerts.filter(a => a.severity === 'Warning' && a.status !== 'Resolved').length,
        totalActive: alerts.filter(a => a.status !== 'Resolved').length,
        resolved: alerts.filter(a => a.status === 'Resolved').length
    };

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
                                <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">{stats.critical}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-alert-critical/10 flex items-center justify-center text-alert-critical">
                                <span className="material-icons">warning</span>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#1f2329] p-4 rounded shadow-sm border-l-4 border-alert-warning flex justify-between items-center">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Warnings</p>
                                <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">{stats.warning}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-alert-warning/10 flex items-center justify-center text-alert-warning">
                                <span className="material-icons">error_outline</span>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#1f2329] p-4 rounded shadow-sm border-l-4 border-primary flex justify-between items-center">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Total Active</p>
                                <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">{stats.totalActive}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary dark:text-white">
                                <span className="material-icons">list_alt</span>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#1f2329] p-4 rounded shadow-sm border-l-4 border-alert-success flex justify-between items-center">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Resolved</p>
                                <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">{stats.resolved}</p>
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
                            <input
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-9 pr-4 py-1.5 text-sm bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded focus:ring-1 focus:ring-primary focus:border-primary text-slate-700 dark:text-slate-200 shadow-sm"
                                placeholder="Search alerts ID, type..."
                                type="text"
                            />
                        </div>
                    </section>

                    {/* Alerts Container */}
                    <div className="flex flex-col gap-4">
                        {filteredAlerts.length === 0 ? (
                            <div className="p-8 text-center text-slate-400 italic">No alerts found matching current filters.</div>
                        ) : (
                            filteredAlerts.map(alert => (
                                <div key={alert.id} className={`bg-white dark:bg-[#1f2329] rounded shadow-sm border-l-4 ${alert.severity === 'Critical' ? 'border-alert-critical' :
                                    alert.severity === 'Warning' ? 'border-alert-warning' : 'border-primary'
                                    } p-4 flex flex-col md:flex-row items-center justify-between gap-4 hover:shadow-md transition-shadow cursor-pointer group`}>
                                    <div className="flex items-center gap-4 w-full md:w-auto">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${alert.severity === 'Critical' ? 'bg-alert-critical/10 text-alert-critical' :
                                            alert.severity === 'Warning' ? 'bg-alert-warning/10 text-alert-warning' : 'bg-primary/10 text-primary'
                                            }`}>
                                            <span className="material-icons text-sm">
                                                {alert.severity === 'Critical' ? 'warning' : 'error_outline'}
                                            </span>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-800 dark:text-white text-sm">{alert.type}</h4>
                                            <p className="text-xs text-slate-500">
                                                ID: #{alert.id} • {sensorsMap[alert.sensor_id] || alert.sensor_id} • {new Date(alert.timestamp).toLocaleTimeString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                        <span className={`px-2 py-1 text-xs font-bold rounded uppercase ${alert.severity === 'Critical' ? 'bg-red-50 dark:bg-red-900/20 text-alert-critical' :
                                            alert.severity === 'Warning' ? 'bg-orange-50 dark:bg-orange-900/20 text-alert-warning' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                                            }`}>
                                            {alert.severity}
                                        </span>
                                        <div className="flex items-center gap-2 text-slate-400">
                                            <span className="text-xs">{alert.status}</span>
                                            <span className="material-icons group-hover:text-primary transition-colors">expand_more</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </main>
            </div>
        </PageTransition>
    );
}
