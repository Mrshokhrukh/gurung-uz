
const express = require('express');
const checkUserAuth = require('../middlewares/authMiddleware');
const ConnectionModel = require('../models/connectionModel');
const { Post } = require('../models/postModel');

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
    })
    
  } catch (error) {
    res.status(401).send(error.message);
  }
});

userRouter.get('/feed', checkUserAuth, async (req, res) => {
  try {
    const currentUser = req.user;

    const connections = await ConnectionModel.find({
      fromUserId: currentUser._id,
      status: 'accepted',
    });

    if (!connections.length) {
      return res.json({
        message: 'hech kimni follow qilmagansiz yoki hali accepted yoq',
        postsCount: 0,
        posts: [],
      });
    }

    const followingIds = connections.map((connection) => connection.toUserId);

    const posts = await Post.find({ userId: { $in: followingIds } })
      .populate('userId', ['firstName', 'lastName', 'avatar'])
      .sort({ createdAt: -1 });

    res.json({
      message: 'follow qilganlarning postlari',
      postsCount: posts.length,
      posts,
    });
  } catch (error) {
    res.status(401).send(error.message);
  }
});

module.exports = userRouter;

