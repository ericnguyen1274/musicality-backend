require('dotenv').config();
const { sendSignupNotification } = require('./mailer');

(async () => {
  try {
    const res = await sendSignupNotification(process.env.TEST_TO_EMAIL || 'itsxuannguyenn@gmail.com', 'Xuan Nguyen');
    console.log('sendSignupNotification result:', res);
  } catch (err) {
    console.error('mail test failed:', err && err.message ? err.message : err);
  }
})();