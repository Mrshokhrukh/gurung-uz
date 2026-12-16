
const jwt = require('jsonwebtoken');
const { User } = require('../models/userModel');

const checkUserAuth = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            throw new Error('unauthorized')
        }
        
        const decodedToken = await jwt.verify(token, 'gurung-social-application@2026')
        
        const { id } = decodedToken;

        const user = await User.findOne({ _id: id });
        if (!user) {
            throw new Error('token is not valid')
        }

        req.user = user;
        next();

    } catch (err) {
        res.status(401).send(err.message)
    }
}

module.exports = checkUserAuth