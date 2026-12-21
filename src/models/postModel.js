const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const postScheme = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'user',
      required: true,
    },
    content: {
      type: String,
      required: true,
      minLength: 1,
      maxLength: 1000,
      trim: true,
    },
    image: {
      type: String,
      default: null,
    },
    likes: {
      type: [Schema.Types.ObjectId],
      ref: 'user',
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

const Post = mongoose.model('post', postScheme);

module.exports = { Post };
