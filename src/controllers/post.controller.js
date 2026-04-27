const prisma = require('../utils/prisma');

const getPosts = async (req, res, next) => {
  try {
    const posts = await prisma.post.findMany({
      where: { published: true },
      include: { author: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(posts);
  } catch (err) { next(err); }
};

const getPostById = async (req, res, next) => {
  try {
    const post = await prisma.post.findUnique({
      where: { id: Number(req.params.id) },
      include: { author: { select: { id: true, name: true, email: true } } },
    });
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) { next(err); }
};

const createPost = async (req, res, next) => {
  try {
    const { title, content, published } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });
    const post = await prisma.post.create({
      data: { title, content, published: published ?? false, authorId: req.user.id },
    });
    res.status(201).json(post);
  } catch (err) { next(err); }
};

const updatePost = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Post not found' });
    if (existing.authorId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    const { title, content, published } = req.body;
    const post = await prisma.post.update({ where: { id }, data: { title, content, published } });
    res.json(post);
  } catch (err) { next(err); }
};

const deletePost = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Post not found' });
    if (existing.authorId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    await prisma.post.delete({ where: { id } });
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { getPosts, getPostById, createPost, updatePost, deletePost };
