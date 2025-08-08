const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { isAdmin } = require('../middleware/isAdmin'); // 引入我们新的中间件

// 所有 /admin 下的路由都需要经过 isAdmin 中间件的验证
router.get('/admin', isAdmin, adminController.showDashboard);
router.get('/admin/users', isAdmin, adminController.showUsers);
router.get('/admin/posts', isAdmin, adminController.showPosts);

module.exports = router;