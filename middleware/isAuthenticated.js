module.exports = {
    isAuthenticated: function(req, res, next) {
        if (req.isAuthenticated()) {
            return next();
        }
        req.flash('error_msg', '请先登录以访问该页面');
        res.redirect('/login');
    }
};