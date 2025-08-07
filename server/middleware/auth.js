const auth = (req, res, next) => {
    // In a real app, you would verify the JWT token
    const token = req.header('x-auth-token');
    
    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }
    
    // For demo purposes, we'll just check if the token exists
    // In a real app, you would verify the token
    if (token === 'fake-jwt-token') {
        req.user = { id: 'admin-id', role: 'admin' };
        next();
    } else {
        res.status(401).json({ message: 'Token is not valid' });
    }
};

module.exports = auth;