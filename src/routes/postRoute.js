const express = require('express');
const checkUserAuth = require('../middlewares/authMiddleware');
const { Post } = require('../models/postModel');

const postRouter = express.Router();

postRouter.post('/', checkUserAuth, async (req, res) => {
  try {
    const currentUser = req.user;
    const { content, image } = req.body;

    if (!content) {
      return res.status(400).send('content majburiy!');
    }

    const post = new Post({
      userId: currentUser._id,
      content,
      image: image || null,
    });

    await post.save();

    res.status(201).json({
      message: 'post muvaffaqiyatli yaratildi!',
      post,
    });
  } catch (error) {
    res.status(401).send(error.message);
  }
});

// barcha postlarni olish (feed)
postRouter.get('/feed', checkUserAuth, async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('userId', ['firstName', 'lastName', 'avatar'])
      .sort({ createdAt: -1 });

    res.json({
      message: 'barcha postlar',
      postsCount: posts.length,
      posts,
    });
  } catch (error) {
    res.status(401).send(error.message);
  }
});

// faqat o'z postlarini olish
postRouter.get('/my', checkUserAuth, async (req, res) => {
  try {
    const currentUser = req.user;

    const posts = await Post.find({ userId: currentUser._id })
      .populate('userId', ['firstName', 'lastName', 'avatar'])
      .sort({ createdAt: -1 });

    res.json({
      message: `${currentUser.firstName}ning postlari`,
      postsCount: posts.length,
      posts,
    });
  } catch (error) {
    res.status(401).send(error.message);
  }
});

// bitta postni olish
postRouter.get('/:postId', checkUserAuth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId).populate('userId', [
      'firstName',
      'lastName',
      'avatar',
    ]);

    if (!post) {
      return res.status(404).send('post topilmadi!');
    }

    res.json({ post });
  } catch (error) {
    res.status(401).send(error.message);
  }
});

// postni yangilash (faqat o'z posti)
postRouter.patch('/:postId', checkUserAuth, async (req, res) => {
  try {
    const currentUser = req.user;
    const RUXSAT_ETILGAN_PROPERTILAR = ['content', 'image'];

    const isAllowed = Object.keys(req.body).every((key) =>
      RUXSAT_ETILGAN_PROPERTILAR.includes(key),
    );
    if (!isAllowed) {
      throw new Error(`faqat 'content' va 'image' ni ozgartirish mumkin!`);
    }

    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).send('post topilmadi!');
    }

    if (post.userId.toString() !== currentUser._id.toString()) {
      return res.status(403).send('bu post sizniki emas!');
    }

    Object.keys(req.body).forEach((key) => (post[key] = req.body[key]));
    await post.save();

    res.json({
      message: 'post muvaffaqiyatli yangilandi!',
      post,
    });
  } catch (error) {
    res.status(401).send(error.message);
  }
});

// postni o'chirish (faqat o'z posti)
postRouter.delete('/:postId', checkUserAuth, async (req, res) => {
  try {
    const currentUser = req.user;

    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).send('post topilmadi!');
    }

    if (post.userId.toString() !== currentUser._id.toString()) {
      return res.status(403).send('bu post sizniki emas!');
    }

    await post.deleteOne();

    res.json({ message: 'post muvaffaqiyatli ochirildi!' });
  } catch (error) {
    res.status(401).send(error.message);
  }
});

// postni like/unlike qilish
postRouter.post('/:postId/like', checkUserAuth, async (req, res) => {
  try {
    const currentUser = req.user;

    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).send('post topilmadi!');
    }

    const alreadyLiked = post.likes.some(
      (id) => id.toString() === currentUser._id.toString(),
    );

    if (alreadyLiked) {
      post.likes = post.likes.filter(
        (id) => id.toString() !== currentUser._id.toString(),
      );
      await post.save();
      return res.json({ message: 'like olib tashlandi!', likesCount: post.likes.length });
    }

    post.likes.push(currentUser._id);
    await post.save();

    res.json({ message: 'post like qilindi!', likesCount: post.likes.length });
  } catch (error) {
    res.status(401).send(error.message);
  }
});

module.exports = postRouter;
