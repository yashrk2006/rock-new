import sqlite3 from 'sqlite3';
import path from 'path';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const verboseSqlite3 = sqlite3.verbose();

const dbPath = path.resolve(__dirname, 'rockfall.db');

const db = new verboseSqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Could not connect to database', err);
    } else {
        console.log('Connected to SQLite database');
    }
});

function initDatabase() {
    db.serialize(() => {
        // Sensors Table
        db.run(`CREATE TABLE IF NOT EXISTS sensors (
            id TEXT PRIMARY KEY,
            type TEXT,
            status TEXT,
            battery_level INTEGER,
            sector TEXT,
            last_update DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Readings Table
        db.run(`CREATE TABLE IF NOT EXISTS readings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            sensor_id TEXT,
            value REAL,
            unit TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(sensor_id) REFERENCES sensors(id)
        )`);

        // Alerts Table
        db.run(`CREATE TABLE IF NOT EXISTS alerts (
            id TEXT PRIMARY KEY,
            severity TEXT,
            message TEXT,
            sector TEXT,
            status TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Create predictions table
        db.run(`CREATE TABLE IF NOT EXISTS predictions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            risk_score REAL,
            confidence REAL,
            sector TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Create users table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            password_hash TEXT,
            role TEXT DEFAULT 'user',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, (err) => {
            if (err) return;
            // Seed default admin user if not exists
            db.get("SELECT id FROM users WHERE username = 'admin'", [], (err, row) => {
                if (!row) {
                    const salt = bcrypt.genSaltSync(10);
                    const hash = bcrypt.hashSync('admin123', salt);
                    db.run("INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)", ['admin', hash, 'admin']);
                    console.log("Seeded Admin User (admin/admin123).");
                }
            });

            // Seed user pds39937@gmail.com (Requested by User)
            db.get("SELECT id FROM users WHERE username = 'pds39937@gmail.com'", [], (err, row) => {
                if (!row) {
                    const salt = bcrypt.genSaltSync(10);
                    const hash = bcrypt.hashSync('admin123', salt); // Default password
                    db.run("INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)", ['pds39937@gmail.com', hash, 'user']);
                    console.log("Seeded User pds39937@gmail.com (pds39937@gmail.com/admin123).");
                }
            });
        });

        // Seed Data if empty
        db.get("SELECT count(*) as count FROM sensors", (err, row) => {
            if (row.count === 0) {
                console.log("Seeding Database...");
                const stmt = db.prepare("INSERT INTO sensors (id, type, status, battery_level, sector) VALUES (?, ?, 'Online', ?, ?)");
                // Create 85 sensors as mentioned in UI
                const sensorTypes = ['LiDAR', 'Seismic', 'Inclinometer', 'Accelerometer'];
                const sectors = ['Sector A-1', 'Sector A-2', 'Sector B-1', 'Sector B-2', 'North Slope', 'East Waste'];

                for (let i = 1; i <= 85; i++) {
                    const id = `SENS-${String(i).padStart(3, '0')}`;
                    const type = sensorTypes[Math.floor(Math.random() * sensorTypes.length)];
                    const sector = sectors[Math.floor(Math.random() * sectors.length)];
                    stmt.run(id, type, Math.floor(Math.random() * 20) + 80, sector);
                }
                stmt.finalize();
                console.log("Seeded Sensors.");
            }
        });
    });
}

export { db, initDatabase };
