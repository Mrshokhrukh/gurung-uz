const express = require('express');
const bcrypt = require('bcrypt');
const { User } = require('../models/userModel');
const jwt = require('jsonwebtoken');

const authRouter = express.Router();

authRouter.post('/signup', async (req, res) => {
  try {
    const { firstName, lastName, email, phoneNumber, password, gender } = req.body;

    if (!firstName || !lastName || !email || !phoneNumber || !password || !gender) {
      throw new Error('majburiy qiymatlar firstName, lastName, email, phoneNumber, password, gender')
    }

    const checkIfUserExists = await User.findOne({ email: email });

    if (checkIfUserExists) {
      throw new Error('user allaqachon royxatdan otgan')
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = new User({ firstName, lastName, email, phoneNumber, password: hashPassword, gender });

    await user.save();

    res.send('user registered successfully')

  } catch (error) {
    res.status(400).send('ERROR ' + error.message)
  }
})

authRouter.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });
    if (!user) {
      res.status(404).send('user not found');
      return;
    }

    const isPasswordCorrect = await user.checkPassword(password);
    if(!isPasswordCorrect){
        throw new Error('xato parol')
    }
    
    const token = await user.getJsonWebToken();

    res.cookie('token', token);

    res.send(user)

  } catch (error) {
    res.status(400).send(error.message)
  }
})

authRouter.post('/logout', async (req, res) => { 
  
  res.cookie('token', null);
  res.send({ message: 'logout success' });
  
  
})

module.exports = authRouter