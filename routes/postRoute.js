const express = require('express');
const router = express.Router();
const {
  getAllPosts,
  getPostByTitle,
  createPost,
  updatePost,
  deletePost
} = require('../controllers/postController');

// GET todos los posts
router.get('/', getAllPosts);

// GET un post específico por título
router.get('/:title', getPostByTitle);

// POST crear un nuevo post
router.post('/', createPost);

// PUT actualizar un post existente por título
router.put('/:title', updatePost);

// DELETE eliminar un post por título
router.delete('/:title', deletePost);

module.exports = router;