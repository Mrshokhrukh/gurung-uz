const express = require('express');
const checkUserAuth = require('../middlewares/authMiddleware');
const ConnectionModel = require('../models/connectionModel');

const userRouter = express.Router();

userRouter.get('/me/connections', checkUserAuth, async (req, res) => {
  try {
    const currentUser = req.user;

    const connections = await ConnectionModel.find({
      $or: [
        { fromUserId: currentUser._id, status: 'accepted' },
        { toUserId: currentUser._id, status: 'accepted' },
      ],
    })
      .populate('fromUserId', ['firstName', 'lastName'])
      .populate('toUserId', ['firstName', 'lastName']);

    if (!connections) {
      return res.status(404).send('connection topilmadi 404!');
    }

    const data = connections.map((connection) => {
      if (connection.fromUserId.id === currentUser.id) {
        return connection.toUserId;
      }
      return connection.fromUserId;
    });

    res.json({
      message: 'Hamma connection requestlar',
      connectionsCount: data.length,
      connections: data,
    });
  } catch (error) {
    res.status(401).send(error.message);
  }
});

module.exports = userRouter;
