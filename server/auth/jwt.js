
import dotenv from 'dotenv';
dotenv.config();

const jwt = require('jsonwebtoken');

// BROKEN PART 1: Hardcoded secret & no expiry
const SECRET = process.env.SECRET || 'default-secret-key';

const signToken = (payload) => {
  // BROKEN PART 1: expiresIn not set
  return jwt.sign(payload, SECRET,{expiresIn:'1h'});
};

const verifyToken = (token) => {
  return jwt.verify(token, SECRET);
};

module.exports = { signToken, verifyToken, SECRET };
