'use strict';

const Sequelize = require('sequelize');
const db = {};

let sequelize;

// 检查是否处于生产环境 (Render会自动设置这个环境变量)
if (process.env.NODE_ENV === 'production' && process.env.DATABASE_URL) {
  // 生产环境：使用Render提供的DATABASE_URL连接到PostgreSQL
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    protocol: 'postgres',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false // Render的PostgreSQL数据库需要这个配置
      }
    }
  });
} else {
  // 开发环境：继续使用本地的SQLite文件
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false
  });
}

// 手动加载模型 (这部分保持不变)
const userModel = require('./user.js')(sequelize, Sequelize.DataTypes);
const postModel = require('./post.js')(sequelize, Sequelize.DataTypes);

db[userModel.name] = userModel;
db[postModel.name] = postModel;

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;