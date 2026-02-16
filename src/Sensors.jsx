import React, { useState, useEffect } from 'react';
import { useSocket } from './SocketContext';
import { Link } from 'react-router-dom';
import PageTransition from './components/PageTransition';

export default function Sensors() {
    const { socket } = useSocket();
    const [sensors, setSensors] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [connectionStatus, setConnectionStatus] = useState('Connecting...');

    useEffect(() => {
        fetch('http://localhost:3001/api/sensors')
            .then(res => res.json())
            .then(data => {
                // Initialize with some default reading structure if missing
                const initialized = data.data.map(s => ({
                    ...s,
                    last_reading: null,
                    unit: '',
                    last_update: s.last_update || new Date().toISOString()
                }));
                setSensors(initialized);
            })
            .catch(err => console.error("Failed to fetch sensors:", err));
    }, []);

    useEffect(() => {
        if (!socket) return;
        setConnectionStatus('Online');

        socket.on('sensor_update', (update) => {
            setSensors(prev => prev.map(s =>
                s.id === update.id ? {
                    ...s,
                    last_reading: update.value,
                    unit: update.unit,
                    last_update: update.timestamp
                } : s
            ));
        });

        socket.on('disconnect', () => setConnectionStatus('Offline'));

        return () => {
            socket.off('sensor_update');
            socket.off('disconnect');
        };
    }, [socket]);

    const filteredSensors = sensors.filter(s =>
        s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.sector.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const onlineCount = sensors.filter(s => s.status === 'Online').length;
    const avgBattery = sensors.length ? Math.round(sensors.reduce((acc, s) => acc + (s.battery_level || 0), 0) / sensors.length) : 0;

    return (
        <PageTransition>
            <div className="bg-background-light dark:bg-background-dark font-display text-primary dark:text-gray-200 h-screen overflow-hidden flex flex-col">
                {/* Top Navigation */}
                <header className="h-16 bg-primary dark:bg-slate-900 flex items-center justify-between px-4 shadow-md z-20 flex-shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <Link to="/" className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded bg-status-warning flex items-center justify-center text-white font-bold">
                                    <span className="material-icons text-sm">landscape</span>
                                </div>
                                <h1 className="text-white font-semibold text-lg tracking-tight">GeoSafe <span className="text-gray-400 font-light">Monitor AI</span></h1>
                            </Link>
                        </div>
                    </div>
                    <div className="flex-1 max-w-xl mx-8">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="material-icons text-gray-400 text-sm">search</span>
                            </div>
                            <input
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="block w-full pl-10 pr-3 py-1.5 border-none rounded bg-primary-light text-white placeholder-gray-400 focus:ring-1 focus:ring-status-warning sm:text-sm transition-colors"
                                placeholder="Search sensors (ID, Type, Sector)..."
                                type="text"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className={`flex items-center gap-2 px-3 py-1 rounded text-xs text-white ${connectionStatus === 'Online' ? 'bg-status-safe' : 'bg-status-critical'}`}>
                            <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                            <span>{connectionStatus}</span>
                        </div>
                        <button className="text-gray-300 hover:text-white relative">
                            <span className="material-icons">notifications</span>
                            <span className="absolute top-0 right-0 w-2 h-2 bg-status-critical rounded-full border-2 border-primary"></span>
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
                            <Link to="/dashboard" className="group flex items-center px-2 py-3 text-sm font-medium rounded-lg text-gray-300 hover:bg-primary-light hover:text-white transition-colors">
                                <span className="material-icons mr-3 text-gray-400 group-hover:text-white">dashboard</span>
                                <span className="hidden lg:block">Dashboard</span>
                            </Link>
                            <Link to="/map" className="group flex items-center px-2 py-3 text-sm font-medium rounded-lg text-gray-300 hover:bg-primary-light hover:text-white transition-colors">
                                <span className="material-icons mr-3 text-gray-400 group-hover:text-white">map</span>
                                <span className="hidden lg:block">Mine Overview</span>
                            </Link>
                            <Link to="/sensors" className="group flex items-center px-2 py-3 text-sm font-medium rounded-lg bg-primary-light text-white border-l-4 border-status-warning">
                                <span className="material-icons mr-3 text-status-warning">sensors</span>
                                <span className="hidden lg:block">Sensors</span>
                            </Link>
                            <Link to="/analytics" className="group flex items-center px-2 py-3 text-sm font-medium rounded-lg text-gray-300 hover:bg-primary-light hover:text-white transition-colors">
                                <span className="material-icons mr-3 text-gray-400 group-hover:text-white">analytics</span>
                                <span className="hidden lg:block">Analytics</span>
                            </Link>
                            <Link to="/alerts" className="group flex items-center px-2 py-3 text-sm font-medium rounded-lg text-gray-300 hover:bg-primary-light hover:text-white transition-colors">
                                <span className="material-icons mr-3 text-gray-400 group-hover:text-white">warning</span>
                                <span className="hidden lg:block">Alerts</span>
                                <span className="hidden lg:flex ml-auto bg-status-critical text-white py-0.5 px-2 rounded text-xs font-bold">3</span>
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
                        {/* Stats Row */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                            <div className="bg-white dark:bg-primary p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Total Sensors</p>
                                    <h3 className="text-2xl font-bold text-primary dark:text-white">{sensors.length}</h3>
                                </div>
                                <span className="material-icons text-blue-500 text-3xl">sensors</span>
                            </div>
                            <div className="bg-white dark:bg-primary p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Online</p>
                                    <h3 className="text-2xl font-bold text-status-safe">{onlineCount}</h3>
                                </div>
                                <span className="material-icons text-status-safe text-3xl">check_circle</span>
                            </div>
                            <div className="bg-white dark:bg-primary p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Offline</p>
                                    <h3 className="text-2xl font-bold text-status-critical">{sensors.length - onlineCount}</h3>
                                </div>
                                <span className="material-icons text-status-critical text-3xl">error</span>
                            </div>
                            <div className="bg-white dark:bg-primary p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Avg Battery</p>
                                    <h3 className="text-2xl font-bold text-status-warning">{avgBattery}%</h3>
                                </div>
                                <span className="material-icons text-status-warning text-3xl">battery_charging_full</span>
                            </div>
                        </div>

                        {/* Sensors List */}
                        <div className="bg-white dark:bg-primary rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-slate-800">
                                <h2 className="text-lg font-semibold text-primary dark:text-white">Sensor Network Status</h2>
                                <button className="text-sm text-primary dark:text-blue-400 font-medium hover:underline">Download Report</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-gray-500 dark:text-gray-300">
                                    <thead className="bg-gray-100 dark:bg-slate-900 text-xs uppercase text-gray-700 dark:text-gray-400">
                                        <tr>
                                            <th className="px-6 py-3">Sensor ID</th>
                                            <th className="px-6 py-3">Type</th>
                                            <th className="px-6 py-3">Sector</th>
                                            <th className="px-6 py-3">Status</th>
                                            <th className="px-6 py-3">Last Reading</th>
                                            <th className="px-6 py-3">Battery</th>
                                            <th className="px-6 py-3">Last Update</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                        {filteredSensors.length > 0 ? (
                                            filteredSensors.map((sensor) => (
                                                <tr key={sensor.id} className="hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
                                                    <td className="px-6 py-4 font-medium text-primary dark:text-white">{sensor.id}</td>
                                                    <td className="px-6 py-4">{sensor.type}</td>
                                                    <td className="px-6 py-4">{sensor.sector}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${sensor.status === 'Online' ? 'bg-status-safe/10 text-status-safe' : 'bg-status-critical/10 text-status-critical'
                                                            }`}>
                                                            {sensor.status === 'Online' && <span className="w-1.5 h-1.5 rounded-full bg-status-safe mr-1.5 animate-pulse"></span>}
                                                            {sensor.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 font-mono text-primary dark:text-white">
                                                        {sensor.last_reading ? (
                                                            <span className="font-bold animate-pulse-fast transition-all duration-300">
                                                                {sensor.last_reading} <span className="text-xs text-gray-400 font-normal">{sensor.unit}</span>
                                                            </span>
                                                        ) : (
                                                            <span className="text-gray-400 italic">--</span>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                                                <div
                                                                    className={`h-full ${sensor.battery_level > 50 ? 'bg-status-safe' : sensor.battery_level > 20 ? 'bg-status-warning' : 'bg-status-critical'}`}
                                                                    style={{ width: `${sensor.battery_level}%` }}
                                                                ></div>
                                                            </div>
                                                            <span className="text-xs">{sensor.battery_level}%</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-xs text-gray-400">
                                                        {sensor.last_update ? new Date(sensor.last_update).toLocaleTimeString() : 'Never'}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="7" className="px-6 py-8 text-center text-gray-400 italic">
                                                    No sensors found matching your search.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </PageTransition>
    );
}
