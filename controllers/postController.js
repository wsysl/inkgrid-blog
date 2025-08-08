const { Post, User } = require('../models');

exports.getAllPosts = async (req, res) => {
    try {
        const posts = await Post.findAll({
            include: { model: User, as: 'author', attributes: ['username'] },
            order: [['createdAt', 'DESC']]
        });
        res.render('home', { posts });
    } catch (err) {
        console.error(err);
    }
};

exports.getPostById = async (req, res) => {
    try {
        const post = await Post.findByPk(req.params.id, {
            include: { model: User, as: 'author', attributes: ['username'] }
        });
        if (post) {
            res.render('post-detail', { post });
        } else {
            res.status(404).send('文章未找到');
        }
    } catch (err) {
        console.error(err);
    }
};

exports.showCreateForm = (req, res) => {
    res.render('post-form');
};

exports.createPost = async (req, res) => {
    const { title, content } = req.body;
    const featuredImage = `/uploads/${req.file.filename}`;
    try {
        await Post.create({
            title,
            content,
            featuredImage,
            userId: req.user.id
        });
        req.flash('success_msg', '文章已成功发布！');
        res.redirect('/');
    } catch (err) {
        console.error(err);
    }
};