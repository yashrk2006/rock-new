import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

export default function NavigationControls() {
    const navigate = useNavigate();
    const location = useLocation();
    const { isAuthenticated } = useAuth();

    const handleNext = async () => {
        try {
            const res = await fetch('http://localhost:3001/api/navigation/next', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ currentPath: location.pathname }),
                credentials: 'include'
            });
            if (res.ok) {
                const data = await res.json();
                if (data.nextPath && data.nextPath !== location.pathname) {
                    navigate(data.nextPath);
                }
            }
        } catch (err) {
            console.error("Nav error", err);
        }
    };

    const handleBack = () => {
        navigate(-1);
    };

    // Don't show on login or landing
    if (location.pathname === '/' || location.pathname === '/login') return null;

    return (
        <div className="fixed bottom-8 right-8 flex gap-2 z-50">
            <button
                onClick={handleBack}
                className="bg-gray-800/80 backdrop-blur text-white px-4 py-2 rounded-l-full shadow-lg hover:bg-gray-700 border border-gray-600 transition-all flex items-center gap-2"
            >
                <span className="material-icons text-sm">arrow_back</span> Back
            </button>
            <button
                onClick={handleNext}
                className="bg-blue-600/90 backdrop-blur text-white px-4 py-2 rounded-r-full shadow-lg hover:bg-blue-500 border border-blue-400 transition-all flex items-center gap-2"
            >
                Next <span className="material-icons text-sm">arrow_forward</span>
            </button>
        </div>
    );
}
