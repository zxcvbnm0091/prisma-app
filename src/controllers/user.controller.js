const prisma = require('../utils/prisma');

const getUsers = async (req, res, next) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, name: true, createdAt: true },
    });
    res.json(users);
  } catch (err) { next(err); }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
      select: { id: true, email: true, name: true, posts: true, createdAt: true },
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) { next(err); }
};

const updateUser = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (id !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    const { name, email } = req.body;
    const user = await prisma.user.update({
      where: { id },
      data: { name, email },
      select: { id: true, email: true, name: true },
    });
    res.json(user);
  } catch (err) { next(err); }
};

const deleteUser = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (id !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    await prisma.user.delete({ where: { id } });
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { getUsers, getUserById, updateUser, deleteUser };
