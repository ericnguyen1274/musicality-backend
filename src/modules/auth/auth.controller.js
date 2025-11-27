const authService = require('./auth.service');
const { success, error } = require('../../utils/response');
const { makeTempPassword, hashPassword } = require('../../utils/password');
const { sendSignupSms, sendWelcomeEmail } = require('../../utils/mailer');
const { getDB } = require('../../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../../models/user');

class AuthController {
  async authform(req, res) {
    try {
      const { mode, name, email, phone, password, confirmpwd } = req.body;
      if (mode === 'signup') {
        if (password !== confirmpwd) {
          return error(res, 'Passwords do not match', 400);
        }
        const data = await authService.register(name, email, phone, password);
        return success(res, data, 'Signup success');
      } else if (mode === 'login') {
        const data = await authService.login(email, password, 'email');
        return success(res, data, 'Login success');
      } else {
        return error(res, 'Invalid mode', 400);
      }
    } catch (err) {
      return error(res, err.message, 400); // Invalid credentials is 400
    }
  }

  async login(req, res) {
    try {
      console.log('[LOGIN] request body keys:', Object.keys(req.body || {}));
      const { email, password, phone } = req.body || {};

      if (!password || (!(email || phone))) {
        console.log('[LOGIN] missing fields');
        return res.status(400).json({ success: false, message: 'Email/phone and password required' });
      }

      let user;
      if (email) {
        user = await User.findByEmail(email.toLowerCase());
      } else {
        user = await User.findByPhone(phone);
      }

      if (!user) {
        console.log('[LOGIN] user not found for:', email || phone);
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }

      console.log('[LOGIN] found user id=', user.id, 'email=', user.email);

      const match = await bcrypt.compare(password, user.password);
      console.log('[LOGIN] password match:', !!match);

      if (!match) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }

      if (user.isVerified === false) {
        console.log('[LOGIN] email not verified:', user.email);
        return res.status(403).json({ success: false, message: 'Please verify your email before logging in' });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET || 'dev_jwt_secret',
        { expiresIn: '7d' }
      );

      console.log('[LOGIN] success for:', user.email);
      return res.json({
        success: true,
        message: 'Login successful',
        data: { user: { id: user.id, email: user.email, name: user.name }, token }
      });
    } catch (err) {
      console.error('[LOGIN] error:', err && err.message ? err.message : err);
      return res.status(500).json({ success: false, message: 'Server error' });
    }
  }

  async loginPhone(req, res) {
    try {
      const { phone, password } = req.body;
      const data = await authService.loginPhone(phone, password);
      return success(res, data, 'User logged in via phone');
    } catch (err) {
      return error(res, err.message);
    }
  }

  async signup(req, res) {
    try {
      const { email, phone, name } = req.body;
      // 1. kiểm tra email tồn tại...
      // 2. tạo temp password + hash
      const tempPassword = makeTempPassword();
      const passwordHash = await hashPassword(tempPassword);

      // 3. lưu user vào DB (users table) với verified = false
      const db = getDB();
      const user = await db.query(
        'INSERT INTO users (name, email, phone, password, "isVerified") VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [name, email, phone, passwordHash, false]
      );

      // 4. Tạo verify token (nên dùng JWT/UUID, lưu vào db hoặc gửi kèm)
      const verifyToken = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '24h' });
      const verifyUrl = `${process.env.BACKEND_BASE_URL}/verify?token=${verifyToken}`;

      // 5. gửi email
      await sendWelcomeEmail({ to: email, tempPassword, verifyUrl });

      // 6. gửi SMS (nếu phone)
      if (phone) {
        await sendSignupSms({
          toPhone: phone,
          message: `Welcome to Musicality! We've created your account. Check email for details.`
        });
      }

      res.status(201).json({ message: 'Signup successful. Check email to verify.' });
    } catch (err) {
      return error(res, err.message);
    }
  }

}

module.exports = new AuthController();
