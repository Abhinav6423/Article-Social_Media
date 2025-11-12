const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middlewares/Authmiddleware');
const { createPost, allPosts, getPost, myBlogsList, updatePost, deletePost } = require('../controllers/Postcontroller')



router.post('/create', verifyToken, createPost)

router.get('/allposts', verifyToken, allPosts)

router.get('/myblogs', verifyToken, myBlogsList)

router.get('/:id', verifyToken, getPost)
router.put('/:id', verifyToken, updatePost)
router.delete('/:id', verifyToken, deletePost)



module.exports = router;