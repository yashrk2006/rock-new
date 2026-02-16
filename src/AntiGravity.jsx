import React from 'react';
import { Link } from 'react-router-dom';
import PageTransition from './components/PageTransition';

export default function AntiGravity() {
    return (
        <PageTransition>
            <div className="flex flex-col h-screen bg-background-light dark:bg-background-dark text-primary dark:text-white">
                <header className="h-16 bg-primary dark:bg-slate-900 flex items-center justify-between px-4 shadow-md z-20">
                    <div className="flex items-center gap-4">
                        <Link to="/dashboard" className="text-white hover:text-gray-300">
                            <span className="material-icons">arrow_back</span>
                        </Link>
                        <h1 className="text-white font-semibold text-lg">Anti-Gravity Feature</h1>
                    </div>
                </header>
                <div className="flex-1 flex items-center justify-center p-8">
                    <div className="max-w-4xl w-full bg-white dark:bg-primary rounded-lg shadow-xl p-8 border border-gray-100 dark:border-gray-700 text-center">
                        <span className="material-icons text-6xl text-purple-500 mb-4">rocket_launch</span>
                        <h2 className="text-3xl font-bold mb-4">Anti-Gravity Module Activated</h2>
                        <p className="text-gray-500 dark:text-gray-300 mb-8 max-w-lg mx-auto">
                            Welcome to the restricted Anti-Gravity zone. This feature uses advanced quantum processing to predict rockfall events before they happen by analyzing gravitational anomalies.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded border border-gray-200 dark:border-gray-600">
                                <h3 className="font-semibold mb-2">Gravity Well</h3>
                                <div className="text-2xl font-mono text-purple-500">Stable</div>
                            </div>
                            <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded border border-gray-200 dark:border-gray-600">
                                <h3 className="font-semibold mb-2">Temporal Shift</h3>
                                <div className="text-2xl font-mono text-blue-500">0.002ms</div>
                            </div>
                            <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded border border-gray-200 dark:border-gray-600">
                                <h3 className="font-semibold mb-2">Flux Capacity</h3>
                                <div className="text-2xl font-mono text-green-500">98%</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}
