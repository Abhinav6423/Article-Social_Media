const Post = require('../models/PostModels');


const createPost = async (req, res) => {
    const { title, content, coverPhoto } = req.body;

    try {
        const newPost = await Post.create({
            title,
            content,
            coverPhoto,
            author: req.user._id   // ✅ The key fix
        });

        res.status(201).json({
            status: true,
            message: 'Post created successfully',
            // post: newPost
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
}


const allPosts = async (req, res) => {
    try {
        const posts = await Post.find().populate('author', 'username');
        res.status(200).json({
            status: true,
            message: 'Posts fetched successfully',
            posts: posts
        })
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        })
    }
}

const getPost = async (req, res) => {

    const { id } = req.params;

    try {
        const post = await Post.findById(id).populate('author', 'username');
        res.status(200).json({
            status: true,
            message: 'Post fetched successfully',
            post: post
        })
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        })
    }
}

const myBlogsList = async (req, res) => {
    try {
        const posts = await Post.find({ author: req.user._id }).populate('author', 'username');

        res.status(200).json({
            status: true,
            message: 'Posts fetched successfully',
            posts: posts
        })
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        })
    }
}

const deletePost = async (req, res) => {
    const { id } = req.params

    const post = await Post.findByIdAndDelete(id);

    res.status(200).json({
        status: true,
        message: 'Post deleted successfully',
        post: post
    })
}

const updatePost = async (req, res) => {
    const { id } = req.params;
    const { title, content, coverPhoto } = req.body;

    const post = await Post.findByIdAndUpdate(id, { title, content, coverPhoto }, { new: true });

    res.status(200).json({
        status: true,
        message: 'Post updated successfully',
        post: post
    })
}

module.exports = {
    createPost,
    allPosts,
    getPost,
    myBlogsList,
    deletePost,
    updatePost
}