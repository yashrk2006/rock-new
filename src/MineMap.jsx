import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSocket } from './SocketContext';
import PageTransition from './components/PageTransition';

export default function MineMap() {
    const { socket } = useSocket();
    const [sensors, setSensors] = useState([]);
    const [selectedSensor, setSelectedSensor] = useState(null);
    const [filterType, setFilterType] = useState('All');

    // Generate deterministic random coordinates based on ID
    const getCoordinates = (id) => {
        const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        // Map to roughly 20-80% range for x and y to stay within map view
        const x = (hash * 137) % 60 + 20;
        const y = (hash * 263) % 50 + 25;
        return { x, y };
    };

    useEffect(() => {
        fetch('http://localhost:3001/api/sensors')
            .then(res => res.json())
            .then(data => {
                const initialized = data.data.map(s => ({
                    ...s,
                    coords: getCoordinates(s.id),
                    last_reading: 0,
                    unit: '',
                    status: 'Online' // Default to Online initially
                }));
                setSensors(initialized);
            });
    }, []);

    useEffect(() => {
        if (!socket) return;
        socket.on('sensor_update', (update) => {
            setSensors(prev => prev.map(s =>
                s.id === update.id ? {
                    ...s,
                    last_reading: update.value,
                    unit: update.unit,
                    last_update: update.timestamp,
                    // Simulate status based on reading for demo purposes
                    status: update.value > 8 ? 'Critical' : (update.value > 5 ? 'Warning' : 'Online')
                } : s
            ));
        });
        return () => socket.off('sensor_update');
    }, [socket]);

    const filteredSensors = sensors.filter(s => filterType === 'All' || s.type === filterType);

    const getPinColor = (status) => {
        switch (status) {
            case 'Critical': return 'bg-status-red border-white shadow-red-500/50';
            case 'Warning': return 'bg-status-orange border-white shadow-orange-500/50';
            default: return 'bg-status-green border-white shadow-green-500/50';
        }
    };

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
                        </nav>
                    </div>
                </header>
                {/* Main Content Area */}
                <div className="flex flex-1 overflow-hidden relative">
                    {/* Left Panel: Controls */}
                    <aside className="w-72 bg-primary/95 backdrop-blur-sm border-r border-primary-light/30 flex flex-col z-20 shadow-xl shrink-0 text-white">
                        <div className="p-4 border-b border-white/10">
                            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 block">Quick Filter</label>
                            <select
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                                className="w-full bg-primary-dark border border-white/10 text-white text-sm rounded py-2 pl-3 pr-8"
                            >
                                <option value="All">All Sensors</option>
                                <option value="LiDAR">LiDAR</option>
                                <option value="Seismic">Seismic</option>
                                <option value="Inclinometer">Inclinometer</option>
                            </select>
                        </div>
                        {/* Stats */}
                        <div className="p-4">
                            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Live Stats</h3>
                            <div className="grid grid-cols-2 gap-2">
                                <div className="bg-white/5 p-2 rounded text-center">
                                    <div className="text-xl font-bold">{sensors.length}</div>
                                    <div className="text-[10px] text-slate-400">Total</div>
                                </div>
                                <div className="bg-red-500/20 p-2 rounded text-center">
                                    <div className="text-xl font-bold text-red-400">{sensors.filter(s => s.status === 'Critical').length}</div>
                                    <div className="text-[10px] text-red-300">Critical</div>
                                </div>
                            </div>
                        </div>
                    </aside>
                    {/* Map Canvas Area */}
                    <main className="flex-1 relative bg-slate-200 overflow-hidden">
                        <div className="absolute inset-0 z-0 bg-slate-100">
                            <img className="w-full h-full object-cover opacity-80 mix-blend-multiply grayscale-[20%]" alt="Topographic map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7K9vylnXzULsMcSQC4Hi1EhtyMMKyVvbOWPHMtD0zUv-YEF28pY91NduS1e5FedDRpn0DWsW1MdmTcnBKo85qgrCPHCApROEgQ_h1T76aHto7N-Uk4ZM33hTjACK1AoEL6GXIZhDwJChreYpiqwctAU6UMKCpQABgi_tcRQp_6J4C-cLyF2YtD98veq-6YDnw5sqjzVZqjXVFOQ1OFc-kiAAsWaudAMIMHDxqe4wp2LaMigFfqOn9DHtmSrLd3w5i0W0C3V1_hwGr" />
                            {/* Pins */}
                            {filteredSensors.map(sensor => (
                                <div
                                    key={sensor.id}
                                    className={`absolute flex flex-col items-center group cursor-pointer transition-transform hover:scale-125 z-10`}
                                    style={{ left: `${sensor.coords.x}%`, top: `${sensor.coords.y}%` }}
                                    onClick={() => setSelectedSensor(sensor)}
                                >
                                    <div className={`w-3 h-3 rounded-full border-2 shadow-lg ${getPinColor(sensor.status)} ${sensor.status === 'Critical' ? 'animate-bounce' : ''}`}></div>
                                    <div className="opacity-0 group-hover:opacity-100 absolute bottom-4 bg-black/80 text-white text-[10px] px-1 py-0.5 rounded whitespace-nowrap pointer-events-none transition-opacity">
                                        {sensor.id}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Sensor Popup */}
                        {selectedSensor && (
                            <div className="absolute top-[20%] right-4 w-72 bg-white dark:bg-primary rounded-lg shadow-2xl border border-slate-200 dark:border-primary-light z-30 animate-fade-in-up">
                                <div className="flex justify-between items-start p-3 border-b border-slate-100 dark:border-primary-light/30">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h4 className="font-bold text-slate-800 dark:text-white">{selectedSensor.id}</h4>
                                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${selectedSensor.status === 'Critical' ? 'bg-red-100 text-red-700' :
                                                selectedSensor.status === 'Warning' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                                                }`}>{selectedSensor.status}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{selectedSensor.sector} • {selectedSensor.type}</p>
                                    </div>
                                    <button onClick={() => setSelectedSensor(null)} className="text-slate-400 hover:text-slate-600">
                                        <span className="material-icons text-lg">close</span>
                                    </button>
                                </div>
                                <div className="p-4 space-y-3">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500 dark:text-slate-400">Last Reading</span>
                                        <span className="font-mono font-bold text-slate-700 dark:text-white">
                                            {selectedSensor.last_reading ? selectedSensor.last_reading.toFixed(2) : '--'} {selectedSensor.unit}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500 dark:text-slate-400">Updated</span>
                                        <span className="text-xs text-slate-500">{new Date(selectedSensor.last_update).toLocaleTimeString()}</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </PageTransition>
    );
}
