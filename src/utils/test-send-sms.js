const { sendSignupSMS } = require('./mailer');

(async () => {
  try {
    const r = await sendSignupSMS(process.env.TWILIO_TO_TEST || '+84XXXXXXXXX', 'Xuan');
    console.log('sendSignupSMS result:', r);
  } catch (e) {
    console.error('sms test failed:', e);
  }
})();