const express = require('express');
const checkUserAuth = require('../middlewares/authMiddleware');
const ConnectionModel = require('../models/connectionModel');
const { User } = require('../models/userModel');
const connectionRouter = express.Router();

connectionRouter.post('/request/:status/:toUserId', checkUserAuth, async (req, res) => {
    try {
      const fromUserId = req.user.id;
      const toUserId = req.params.toUserId;
      const status = req.params.status;

      const ALLOWED_STATUS = ['followRequest'];

      if (!ALLOWED_STATUS.includes(status)) {
        throw new Error(status + ' statusi togri emas!!');
      }

      const connectionRequest = new ConnectionModel({
        fromUserId,
        toUserId,
        status,
      });

      const isConnectionSaved = await ConnectionModel.findOne({
        $or: [
          { fromUserId, toUserId },
          { fromUserId: toUserId, toUserId: fromUserId },
        ],
      });

      if (isConnectionSaved) {
        throw new Error('follow Request allaqachon bor!');
      }

      const senderUser = req.user;
      const recieverUser = await User.findOne({ _id: toUserId });

      if (!recieverUser) {
        throw new Error('qabul qiluvchi user topilmadi 404!');
      }

      const request = await connectionRequest.save();

      res.send({
        message: `${senderUser.firstName} ${recieverUser.firstName} ga ${status} yubordi`,
        request,
      });
      
    } catch (error) {
      res.status(400).send(error.message);
    }
  },
);

connectionRouter.post(
  '/recieve/:status/:connectionId',
  checkUserAuth,
  async (req, res) => {
    try {
      const currentUserId = req.user.id;
      const connectionId = req.params.connectionId;
      const status = req.params.status;

      const ALLOWED_STATUS = ['accepted', 'rejected'];
      if (!ALLOWED_STATUS.includes(status)) {
        throw new Error('status togri emas!');
      }
      
      const connectionRequest = await ConnectionModel.findOne({
        toUserId: currentUserId,
        _id: connectionId,
        status: 'followRequest',
      });

      if (!connectionRequest) {
        return res.status(401).send('follow request yoq!');
      }

      connectionRequest.status = status;
      
      await connectionRequest.save();
      
      res.json({
        message: `${req.user.firstName} followni ${status} qildi`,
        connectionRequest
      });

    } catch (error) {
      res.status(400).send(error.message);
    }
  },
);

module.exports = connectionRouter;
