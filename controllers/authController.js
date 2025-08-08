const bcrypt = require('bcryptjs');
const passport = require('passport');
const { User } = require('../models');

exports.showRegisterForm = (req, res) => {
    res.render('register');
};

exports.registerUser = async (req, res) => {
    const { username, email, password, password2 } = req.body;
    let errors = [];

    if (password !== password2) errors.push({ msg: '两次输入的密码不匹配' });
    if (password.length < 6) errors.push({ msg: '密码长度至少为6位' });

    if (errors.length > 0) {
        res.render('register', { errors, username, email });
    } else {
        const user = await User.findOne({ where: { email: email } });
        if (user) {
            errors.push({ msg: '该邮箱已被注册' });
            res.render('register', { errors, username, email });
        } else {
            await User.create({ username, email, password });
            req.flash('success_msg', '你已成功注册，现在可以登录了');
            res.redirect('/login');
        }
    }
};

exports.showLoginForm = (req, res) => {
    res.render('login');
};

exports.loginUser = (req, res, next) => {
    passport.authenticate('local', {
        successRedirect: '/',
        failureRedirect: '/login',
        failureFlash: true
    })(req, res, next);
};

exports.logoutUser = (req, res, next) => {
    req.logout(function(err) {
        if (err) { return next(err); }
        req.flash('success_msg', '你已成功登出');
        res.redirect('/login');
    });
};