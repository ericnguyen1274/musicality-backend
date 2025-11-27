const { getDB } = require("../config/db");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

class User {
  static async findByEmail(email) {
    const db = getDB();
    const query = `SELECT * FROM users WHERE email = $1 LIMIT 1`;
    const result = await db.query(query, [email]);
    return result.rows[0] || null;
  }

  static async findByPhone(phone) {
    const db = getDB();
    const query = `SELECT * FROM users WHERE phone = $1 LIMIT 1`;
    const result = await db.query(query, [phone]);
    return result.rows[0] || null;
  }

  static async create(userData) {
    const db = getDB();

    const query = `
      INSERT INTO users (name, email, phone, password, "isVerified", "verificationToken", "verificationTokenExpires", "verificationMessageSid", "createdAt", "updatedAt")
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
      RETURNING *
    `;
    const values = [
      userData.name,
      userData.email,
      userData.phone || null,
      userData.password, // already hashed in service
      userData.isVerified || false,
      userData.verificationToken,
      userData.verificationTokenExpires,
      userData.verificationMessageSid || null,
    ];

    const result = await db.query(query, values);
    return result.rows[0];
  }

  static async authenticate(identifier, password, type = 'email') {
    let user;
    if (type === 'email') {
      user = await this.findByEmail(identifier);
    } else if (type === 'phone') {
      user = await this.findByPhone(identifier);
    }
    if (!user) {
      console.log('User not found for identifier:', identifier);
      return null;
    }

    console.log('User found:', user.email, 'isVerified:', user.isVerified);
    const match = await bcrypt.compare(password, user.password);
    console.log('Direct match:', match);
    if (match) return user;

    // Handle legacy double-hashed passwords
    console.log('Trying legacy double-hash check');
    const hashedOnce = await bcrypt.hash(password, 10);
    const matchLegacy = await bcrypt.compare(hashedOnce, user.password);
    console.log('Legacy match:', matchLegacy);
    return matchLegacy ? user : null;
  }

  static async verifyAccount(token) {
    const db = getDB();
    const query = `
      UPDATE users
      SET "isVerified" = true,
          "verificationToken" = null,
          "verificationTokenExpires" = null,
          "verificationMessageSid" = null,
          "updatedAt" = NOW()
      WHERE "verificationToken" = $1
      AND "verificationTokenExpires" > NOW()
      RETURNING *
    `;
    const result = await db.query(query, [token]);
    const user = result.rows[0];
    if (user && user.verificationMessageSid) {
      // Delete the SMS message from Twilio
      try {
        const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
        await twilio.messages(user.verificationMessageSid).remove();
        console.log('SMS message deleted from Twilio:', user.verificationMessageSid);
      } catch (error) {
        console.error('Failed to delete SMS message:', error);
      }
    }
    return user || null;
  }

  static generateVerificationToken() {
    return crypto.randomBytes(32).toString('hex');
  }

  static async updateVerificationMessageSid(userId, sid) {
    const db = getDB();
    const query = `
      UPDATE users
      SET "verificationMessageSid" = $1,
          "updatedAt" = NOW()
      WHERE id = $2
    `;
    await db.query(query, [sid, userId]);
  }

  static hidePassword(user) {
    if (!user) return null;
    // eslint-disable-next-line no-unused-vars
    const { password, ...rest } = user;
    return rest;
  }
}

module.exports = User;
