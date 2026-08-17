const User = require('../models/user');
const jwt = require('jsonwebtoken');

// POST: /users/register
const register = async (req, res) => {
  try {
    const { email, name, password } = req.body;

    const existingUser = await User.findOne({ email }).exec();

    if (existingUser) {
      return res.status(409).json({
        message: 'User already exists'
      });
    }

    const user = new User({
      email,
      name,
      password
    });

    const savedUser = await user.save();

    return res.status(201).json({
      message: 'User registered successfully',
      user: {
        _id: savedUser._id,
        email: savedUser.email,
        name: savedUser.name
      }
    });
  } catch (err) {
    return res.status(400).json({
      message: err.message
    });
  }
};

// POST: /users/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).exec();

    if (!user || user.password !== password) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    const token = jwt.sign(
      {
        _id: user._id,
        email: user.email,
        name: user.name
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1h'
      }
    );

    return res.status(200).json({
      token,
      user: {
        _id: user._id,
        email: user.email,
        name: user.name
      }
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};

module.exports = {
  register,
  login
};