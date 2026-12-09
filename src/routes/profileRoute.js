const express = require('express');
const { User } = require('../models/userModel');
const jwt = require('jsonwebtoken');

const profileRouter = express.Router();


profileRouter.get('/profile', async (req, res) => {

  try {
    const token = req.cookies.token;
    
    if(!token){
      throw new Error('unauthorized')
    }

    const decodedToken = await jwt.verify(token, 'gurung-social-application@2026')

    const { id } = decodedToken;

    const user = await User.findOne({ _id: id });
    if (!user) {
      throw new Error('token is not valid')
    }

    res.send(user);

  } catch (err) {
    res.status(401).send(err.message)
  }
});

profileRouter.post('/updateProfile', async (req, res) => {
  
})


module.exports = profileRouter