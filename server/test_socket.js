const io = require('socket.io-client');

const socket = io('http://localhost:3001');

console.log('Attempting to connect to server...');

socket.on('connect', () => {
    console.log('Successfully connected to server!');
});

socket.on('stats_update', (data) => {
    console.log('Received stats_update:', data);
    socket.disconnect();
});

socket.on('connect_error', (err) => {
    console.error('Connection Error:', err.message);
    process.exit(1);
});

// Timeout if no data received
setTimeout(() => {
    console.log('Timeout waiting for stats_update');
    socket.disconnect();
    process.exit(0);
}, 10000);
