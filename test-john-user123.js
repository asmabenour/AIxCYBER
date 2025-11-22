const axios = require('axios');

async function testJohnLogin() {
  try {
    console.log('🧪 Testing john_doe login with user123...\n');
    
    const response = await axios.post('http://localhost:5003/api/auth/login', {
      username: 'john_doe',
      password: 'user123'
    });
    
    console.log('✅ Response received:');
    console.log(JSON.stringify(response.data, null, 2));
    console.log('\n📧 Email shown in frontend:', response.data.email);
    console.log('📧 Check the backend terminal for email sending logs!');
    console.log('📧 Check bennour.asma@esprit.tn for the 2FA code email');
    
  } catch (error) {
    if (error.response) {
      console.log('❌ Error Response:');
      console.log(JSON.stringify(error.response.data, null, 2));
    } else {
      console.log('❌ Error:', error.message);
    }
  }
}

testJohnLogin();
