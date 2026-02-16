const jwt = require('jsonwebtoken');

const JWT_SECRET = 'your-secret-key-change-in-production'; // TODO: Move to .env

const authenticateToken = (req, res, next) => {
    // Check for token in cookies first, then authorization header
    const token = req.cookies?.token ||
        (req.headers['authorization'] && req.headers['authorization'].split(' ')[1]);

    if (!token) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }

    try {
        const verified = jwt.verify(token, JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        res.status(403).json({ error: 'Invalid token.' });
    }
};

const authorizeRole = (role) => {
    return (req, res, next) => {
        if (req.user && req.user.role === role) {
            next();
        } else {
            res.status(403).json({ error: 'Access denied. Insufficient permissions.' });
        }
    };
};

module.exports = { authenticateToken, authorizeRole, JWT_SECRET };
