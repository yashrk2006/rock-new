import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log("AuthContext: Checking authentication...");
        // Check if user is logged in
        const checkAuth = async () => {
            try {
                // We need to include credentials to send cookies
                const res = await fetch('http://localhost:3001/api/auth/me', {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}` // Fallback if using token storage, but we use cookies
                    },
                    credentials: 'include' // Important for cookies
                });
                console.log("AuthContext: /api/auth/me response status:", res.status);
                if (res.ok) {
                    const data = await res.json();
                    console.log("AuthContext: User authenticated:", data.user);
                    setUser(data.user);
                } else {
                    console.log("AuthContext: User not authenticated");
                    setUser(null);
                }
            } catch (err) {
                console.error("AuthContext: Auth check failed", err);
                setUser(null);
            } finally {
                console.log("AuthContext: Loading set to false");
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    const login = async (username, password) => {
        const res = await fetch('http://localhost:3001/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
            credentials: 'include'
        });

        if (res.ok) {
            const data = await res.json();
            setUser(data.user);
            return { success: true };
        } else {
            const err = await res.json();
            return { success: false, error: err.error };
        }
    };

    const logout = async () => {
        await fetch('http://localhost:3001/api/auth/logout', { method: 'POST', credentials: 'include' });
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};
