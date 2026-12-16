const mongoose = require('mongoose');
const { Schema, ObjectId } = mongoose;

const ConnectionRequestSchema = new Schema(
  {
    fromUserId: {
      type: ObjectId,
      required: true,
      ref: 'user',
    },
    toUserId: {
      type: ObjectId,
      required: true,
      ref: 'user',
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: ['followRequest', 'accepted', 'rejected'],
        message: '{VALUE} togri status emas!!',
      },
    },
  },
  {
    timestamps: true,
  },
);

// compount index
ConnectionRequestSchema.index({ fromUserId: 1, toUserId: 1 });

ConnectionRequestSchema.pre('save', async function () {
  const currentRequest = this;
  if (currentRequest.fromUserId.equals(currentRequest.toUserId)) {
    throw new Error('ozizga follow request yuborolmaysiz!');
  }
});

const ConnectionModel = mongoose.model('connection', ConnectionRequestSchema);
module.exports = ConnectionModel;
