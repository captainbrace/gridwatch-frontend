const bcrypt = require('bcrypt');

async function resetPassword() {
    const newPassword = 'password123';

    const hash = await bcrypt.hash(newPassword, 12);

    console.log('New hash:', hash);
    console.log('Hash length:', hash.length);
}

resetPassword();