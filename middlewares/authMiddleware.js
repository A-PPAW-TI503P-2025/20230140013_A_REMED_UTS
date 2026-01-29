const authorize = (allowedRole) => {
    return (req, res, next) => {
        const userRole = req.headers['x-user-role'];

        if (!userRole) {
            return res.status(403).json({ 
                success: false, 
                message: "Header 'x-user-role' wajib disertakan!" 
            });
        }

        if (userRole !== allowedRole) {
            return res.status(403).json({ 
                success: false, 
                message: `Akses Ditolak. Halaman ini khusus ${allowedRole}.` 
            });
        }

        next();
    };
};

module.exports = authorize;