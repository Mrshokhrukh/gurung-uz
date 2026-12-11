const express = require('express');
const { User } = require('../models/userModel');
const jwt = require('jsonwebtoken');
const checkUserAuth = require('../middlewares/authMiddleware');

const profileRouter = express.Router();


profileRouter.get('/', checkUserAuth, async (req, res) => {
  try {

    const user = req.user;
    res.send(user);
    
  } catch (err) {
    res.status(401).send(err.message)
  }
});

profileRouter.patch('/update', checkUserAuth, async (req, res) => {
  try {
    const user = req.user;
    const RUXSAT_ETILGAN_PROPERTILAR = ['firstName', 'lastName', 'about', 'skills', 'age', 'avatar', 'gender', 'phoneNumber']

    const isAllowed = Object.keys(req.body).every(key => RUXSAT_ETILGAN_PROPERTILAR.includes(key));
    if( !isAllowed ){
      throw new Error(`faqat 'firstName', 'lastName', 'about', 'skills', 'age', 'avatar', 'gender', 'phoneNumber' larni ozgaritish mumkin!`)
    }

    const updatedUser = user;

    Object.keys(req.body).forEach(key => updatedUser[key] = req.body[key])

   await updatedUser.save()
    
    res.json({ message: `${updatedUser.firstName} updated profile successfully !`, user: updatedUser })
    
  } catch (err) {
    res.status(401).send(err.message)
  }

})


module.exports = profileRouter

