require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const passport = require('passport');
const flash = require('express-flash');
// ---> 添加这个检查 <---
if (!process.env.SESSION_SECRET) {
    console.error("❌ 致命错误: .env 文件中未定义 SESSION_SECRET。");
    console.error("请确保在项目根目录有一个 .env 文件，并且其中包含 SESSION_SECRET=your_secret_key");
    process.exit(1); // 立即退出程序
}
// ---> 检查结束 <---
console.log('1. 正在加载模块和路由...');
const db = require('./models');
const passportConfig = require('./config/passport');

const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');
const adminRoutes = require('./routes/adminRoutes'); // <-- 引入新路由
console.log('2. 模块和路由加载完毕。');

const app = express();

const SequelizeStore = require('connect-session-sequelize')(session.Store);
const sessionStore = new SequelizeStore({ db: db.sequelize });

console.log('3. 正在配置中间件...');
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: process.env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
}));
sessionStore.sync();

app.use(flash());
passportConfig(passport);
app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
    res.locals.user = req.user || null;
    // ---> 添加这些代码来处理 Flash 消息 <---
    res.locals.success_msg = req.flash('success_msg');
    res.locals.error_msg = req.flash('error_msg');
    res.locals.error = req.flash('error'); // 这是 Passport.js 登录失败时使用的
    // ---> 中间件代码结束 <---
    next();
});

app.set('view engine', 'ejs');
console.log('4. 中间件配置完毕。');

console.log('5. 正在注册路由...');
app.use('/', authRoutes);
app.use('/', postRoutes);
app.use('/', adminRoutes); // <-- 使用新路由
console.log('6. 路由注册完毕。');

const PORT = process.env.PORT || 3000;

console.log('7. 准备同步数据库...');
db.sequelize.sync()
    .then(() => {
        console.log('8. 数据库同步成功！准备启动服务器...');
        app.listen(PORT, () => {
            console.log(`\n\n✅✅✅ 服务器已成功启动，正在 http://localhost:${PORT} 上运行 ✅✅✅\n\n`);
        });
    })
    .catch(err => {
        console.error('❌❌❌ 无法同步数据库或启动服务器:', err);
    });