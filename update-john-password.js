const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

async function updatePassword() {
  try {
    // Generate hash
    const hash = await bcrypt.hash('user123', 10);
    console.log('Generated hash:', hash);
    
    // Connect to database
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'aura_db'
    });
    
    // Update password
    const [result] = await connection.execute(
      'UPDATE users SET password = ? WHERE username = ?',
      [hash, 'john_doe']
    );
    
    console.log('✅ Password updated for john_doe!', result);
    
    // Verify
    const [users] = await connection.execute(
      'SELECT username, email, LEFT(password, 30) as pwd FROM users WHERE username = ?',
      ['john_doe']
    );
    
    console.log('Verified:', users[0]);
    
    await connection.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

updatePassword();
