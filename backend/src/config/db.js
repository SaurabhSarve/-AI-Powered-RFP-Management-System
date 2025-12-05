const mongoose = require('mongoose');
const logger = require('../services/utils/logger');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai_rfp_demo';

module.exports = function connectDB() {
  mongoose.set('strictQuery', true);
  mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }).then(() => {
    logger.info('MongoDB connected');
  }).catch(err => {
    logger.error('MongoDB connection failed', err);
    process.exit(1);
  });
};
