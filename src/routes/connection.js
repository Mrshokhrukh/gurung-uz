const express = require('express');
const checkUserAuth = require('../middlewares/authMiddleware');
const ConnectionModel = require('../models/connectionModel');
const connectionRouter = express.Router();

connectionRouter.post(
  '/request/:status/:toUserId',
  checkUserAuth,
  async (req, res) => {
    try {
      const fromUserId = req.user.id; // abduqodirID
      const toUserId = req.params.toUserId; // CristianoID
      const status = req.params.status;

      const ALLOWED_STATUS = [
        'followRequest',
        'cencellRequest',
        'acceptRequest',
        'rejectRequest',
      ];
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

      const request = await connectionRequest.save();
      res.send(request);
    } catch (error) {
      res.status(400).send(error.message);
    }
  },
);

module.exports = connectionRouter;
