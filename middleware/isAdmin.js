module.exports = {
    isAdmin: function(req, res, next) {
        // 检查用户是否已登录，并且isAdmin字段为true
        if (req.isAuthenticated() && req.user.isAdmin) {
            return next(); // 如果是管理员，继续执行
        }
        // 如果不是管理员，闪现一条错误信息并重定向到主页
        req.flash('error_msg', '你没有权限访问该页面');
        res.redirect('/');
    }
};