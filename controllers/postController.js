const Post = require('../models/postModel');

const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPostByTitle = async (req, res) => {
  try {
    const post = await Post.findOne({ titulo: req.params.title }); // <-- CAMBIO
    if (post) {
      res.json(post);
    } else {
      res.status(404).json({ error: 'Post no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createPost = async (req, res) => {
  try {
    if (!req.body.titulo || !req.body.contenido) {
      return res.status(400).json({ error: 'Título y contenido son requeridos' });
    }
    const newPost = new Post({
      titulo: req.body.titulo,
      contenido: req.body.contenido
    });
    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const updatedPost = await Post.findOneAndUpdate(
      { titulo: req.params.title }, // <-- CAMBIO
      req.body,
      { new: true }
    );
    if (updatedPost) {
      res.json(updatedPost);
    } else {
      res.status(404).json({ error: 'Post no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const deletedPost = await Post.findOneAndDelete({ titulo: req.params.title }); // <-- CAMBIO
    if (deletedPost) {
      res.json({ message: 'Post eliminado correctamente' });
    } else {
      res.status(404).json({ error: 'Post no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllPosts,
  getPostByTitle,
  createPost,
  updatePost,
  deletePost
};