const mongoose = require('mongoose');
const { Schema, ObjectId } = mongoose;

const ConnectionRequestSchema = new Schema(
  {
    fromUserId: {
      type: ObjectId,
      required: true,
    },
    toUserId: {
      type: ObjectId,
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: [
          'followRequest',
          'cencellRequest',
          'acceptRequest',
          'rejectRequest',
        ],
        message: '{VALUE} togri status emas!!',
      },
    },
  },
  {
    timestamps: true,
  },
);

ConnectionRequestSchema.pre('save', async function () {
  const currentRequest = this;
  if (currentRequest.fromUserId.equals(currentRequest.toUserId)) {
    throw new Error('ozizga follow request yuborolmaysiz!');
  }
});

const ConnectionModel = mongoose.model('connection', ConnectionRequestSchema);
module.exports = ConnectionModel;
