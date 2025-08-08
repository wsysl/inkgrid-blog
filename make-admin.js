const { User } = require('./models');

const userEmail = process.argv[2]; // 从命令行获取第三个参数（用户的邮箱）

if (!userEmail) {
    console.error('❌ 请提供一个用户的邮箱作为参数！');
    console.log('用法: node make-admin.js <user_email>');
    process.exit(1);
}

async function makeAdmin() {
    try {
        const user = await User.findOne({ where: { email: userEmail } });

        if (!user) {
            console.error(`❌ 找不到邮箱为 ${userEmail} 的用户。`);
            process.exit(1);
        }

        await user.update({ isAdmin: true });

        console.log(`✅ 成功！用户 ${user.username} (${user.email}) 现在是管理员了。`);
        process.exit(0);
    } catch (err) {
        console.error('处理过程中发生错误:', err);
        process.exit(1);
    }
}

makeAdmin();