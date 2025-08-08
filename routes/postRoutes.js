const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { isAuthenticated } = require('../middleware/isAuthenticated');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: './public/uploads/',
    filename: function(req, file, cb){
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

router.get('/', postController.getAllPosts);

router.get('/posts/new', isAuthenticated, postController.showCreateForm);
router.post('/posts', isAuthenticated, upload.single('featuredImage'), postController.createPost);

router.get('/posts/:id', postController.getPostById);

module.exports = router;