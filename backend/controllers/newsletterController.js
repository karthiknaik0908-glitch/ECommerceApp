const Newsletter = require('../models/Newsletter');

exports.subscribe = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required',
      });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address',
      });
    }

    const existing = await Newsletter.findOne({ email: email.toLowerCase() });
    if (existing) {
      if (existing.isActive) {
        return res.status(400).json({
          success: false,
          message: 'This email is already subscribed',
        });
      } else {
        existing.isActive = true;
        await existing.save();
        return res.status(200).json({
          success: true,
          message: 'Welcome back! Your subscription has been reactivated.',
        });
      }
    }

    await Newsletter.create({ email: email.toLowerCase() });

    return res.status(201).json({
      success: true,
      message: 'Thank you for subscribing!',
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'This email is already subscribed',
      });
    }
    console.error('Newsletter subscribe error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to subscribe. Please try again.',
    });
  }
};

exports.getSubscribers = async (req, res) => {
  try {
    const subscribers = await Newsletter.find({ isActive: true })
      .sort({ createdAt: -1 })
      .select('email createdAt');

    return res.json({
      success: true,
      data: { subscribers },
    });
  } catch (err) {
    console.error('Newsletter get subscribers error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch subscribers',
    });
  }
};