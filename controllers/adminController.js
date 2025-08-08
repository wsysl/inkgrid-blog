const { User, Post } = require('../models');

exports.showDashboard = (req, res) => {
    res.render('admin-dashboard');
};

exports.showUsers = async (req, res) => {
    try {
        const users = await User.findAll({ order: [['createdAt', 'DESC']] });
        res.render('admin-users', { users });
    } catch (err) {
        console.error(err);
        req.flash('error_msg', '获取用户列表失败');
        res.redirect('/admin');
    }
};

exports.showPosts = async (req, res) => {
    try {
        const posts = await Post.findAll({
            include: { model: User, as: 'author', attributes: ['username'] },
            order: [['createdAt', 'DESC']]
        });
        res.render('admin-posts', { posts });
    } catch (err) {
        console.error(err);
        req.flash('error_msg', '获取文章列表失败');
        res.redirect('/admin');
    }
};