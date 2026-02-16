const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db, initDatabase } = require('./database');
const { startSimulation } = require('./simulate');
const { authenticateToken, JWT_SECRET } = require('./middleware/auth');

const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true // Important for cookies
}));
app.use(express.json());
app.use(cookieParser());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true
    }
});

// Initialize DB
initDatabase();

// Start Simulation
startSimulation(io);

// Auth Routes
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    console.log(`Login attempt for username: ${username}`);

    db.get("SELECT * FROM users WHERE username = ?", [username], (err, user) => {
        if (err) {
            console.error("Login DB Error:", err);
            return res.status(500).json({ error: err.message });
        }

        // Auto-Registration Logic
        if (!user) {
            console.log("User not found. Auto-registering new user...");
            const salt = bcrypt.genSaltSync(10);
            const hash = bcrypt.hashSync(password, salt);

            db.run("INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)", [username, hash, 'user'], function (err) {
                if (err) {
                    console.error("Registration Error:", err);
                    return res.status(500).json({ error: "Failed to register user" });
                }

                const newUserId = this.lastID;
                console.log(`New user registered with ID: ${newUserId}`);

                // Generate token for new user
                const token = jwt.sign({ id: newUserId, username: username, role: 'user' }, JWT_SECRET, { expiresIn: '1h' });

                res.cookie('token', token, {
                    httpOnly: true,
                    secure: false,
                    sameSite: 'lax'
                });

                res.json({
                    message: "Registered and logged in successfully",
                    user: { id: newUserId, username: username, role: 'user' },
                    isNewUser: true
                });
            });
        } else {
            console.log("User found, verifying password...");
            try {
                // Debug: Log hash length to ensure it's a valid bcrypt hash
                console.log("Stored hash length:", user.password_hash.length);

                const validPassword = bcrypt.compareSync(password, user.password_hash);
                if (!validPassword) {
                    console.log("Password mismatch");
                    return res.status(401).json({ error: "Invalid credentials. Username taken." });
                }

                console.log("Password verified. Generating token...");
                const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '1h' });

                res.cookie('token', token, {
                    httpOnly: true,
                    secure: false, // Set to true in production with HTTPS
                    sameSite: 'lax'
                });

                console.log("Login successful, token sent.");
                res.json({ message: "Logged in successfully", user: { id: user.id, username: user.username, role: user.role } });
            } catch (bcryptError) {
                console.error("Bcrypt error:", bcryptError);
                res.status(500).json({ error: "Internal auth error" });
            }
        }
    });
});

app.post('/api/auth/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ message: "Logged out successfully" });
});

app.get('/api/auth/me', authenticateToken, (req, res) => {
    res.json({ user: req.user });
});

// Navigation Route (Backend-driven)
app.post('/api/navigation/next', authenticateToken, (req, res) => {
    const { currentPath } = req.body;
    let nextPath = '/dashboard';

    const flow = {
        '/': '/dashboard',
        '/dashboard': '/map',
        '/map': '/sensors',
        '/sensors': '/analytics',
        '/analytics': '/alerts',
        '/alerts': '/predictions',
        '/predictions': '/antigravity',
        '/antigravity': '/dashboard'
    };

    if (flow[currentPath]) {
        nextPath = flow[currentPath];
    }

    // Example Authorization Check: Only admin can go to anti-gravity?
    // For now we just route everyone.

    res.json({ nextPath });
});

// API Routes
app.get('/api/sensors', (req, res) => {
    db.all("SELECT * FROM sensors", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ data: rows });
    });
});

app.get('/api/alerts', (req, res) => {
    db.all("SELECT * FROM alerts ORDER BY timestamp DESC LIMIT 50", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ data: rows });
    });
});

app.get('/api/predictions', (req, res) => {
    db.all("SELECT * FROM predictions ORDER BY timestamp DESC LIMIT 10", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ data: rows });
    });
});

app.get('/api/stats', (req, res) => {
    // Aggregated query for dashboard
    db.get("SELECT count(*) as count FROM sensors WHERE status='Online'", (err, row) => {
        const online = row ? row.count : 0;
        res.json({
            active_sensors: online,
            total_sensors: 85,
            system_status: 'Operational'
        });
    });
});

io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

const PORT = 3001;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
