const { db } = require('./database');

function startSimulation(io) {
    console.log("Starting Simulation Engine...");

    // Update individual sensor readings every 2 seconds
    setInterval(() => {
        db.all("SELECT id, type, sector FROM sensors WHERE status='Online' ORDER BY RANDOM() LIMIT 5", (err, sensors) => {
            if (err) return;

            sensors.forEach(sensor => {
                let value = 0;
                let unit = '';

                // Simulate realistic values based on type
                switch (sensor.type) {
                    case 'LiDAR':
                        value = (Math.random() * 5).toFixed(2); // movement in mm
                        unit = 'mm';
                        break;
                    case 'Seismic':
                        value = (Math.random() * 2).toFixed(2); // magnitude
                        unit = 'Rch';
                        break;
                    case 'Inclinometer':
                        value = (Math.random() * 1).toFixed(3); // degrees tilt
                        unit = 'deg';
                        break;
                    case 'Accelerometer':
                        value = (Math.random() * 0.5).toFixed(3); // g-force
                        unit = 'g';
                        break;
                }

                // Insert reading
                db.run(`INSERT INTO readings (sensor_id, value, unit) VALUES (?, ?, ?)`, [sensor.id, value, unit]);

                // Emit live update
                io.emit('sensor_update', {
                    id: sensor.id,
                    value: value,
                    unit: unit,
                    timestamp: new Date()
                });
            });
        });
    }, 2000);

    // Generate Global Stats / Risk Updates every 5 seconds
    setInterval(() => {
        const riskScore = (20 + Math.random() * 15).toFixed(1); // Fluctuate between 20-35%

        io.emit('stats_update', {
            risk_score: riskScore,
            active_sensors: 84 + (Math.random() > 0.9 ? -1 : 0), // Occasional flicker
            alerts_count: Math.floor(Math.random() * 5)
        });
    }, 5000);

    // Random Alerts every 30-60 seconds
    setInterval(() => {
        if (Math.random() > 0.7) {
            const sectors = ['Sector A-1', 'Sector A-2', 'North Slope'];
            const types = ['Rockfall Risk', 'Sensor Offline', 'High Vibration'];
            const severities = ['Info', 'Warning', 'Critical'];

            const alert = {
                id: `AL-${Date.now().toString().slice(-6)}`,
                severity: severities[Math.floor(Math.random() * severities.length)],
                message: types[Math.floor(Math.random() * types.length)],
                sector: sectors[Math.floor(Math.random() * sectors.length)],
                status: 'Active',
                timestamp: new Date()
            };

            db.run(`INSERT INTO alerts (id, severity, message, sector, status, timestamp) VALUES (?, ?, ?, ?, ?, ?)`,
                [alert.id, alert.severity, alert.message, alert.sector, alert.status, alert.timestamp],
                (err) => {
                    if (!err) {
                        io.emit('alert_new', alert);
                    }
                }
            );
        }
    }, 30000);
}

module.exports = { startSimulation };
