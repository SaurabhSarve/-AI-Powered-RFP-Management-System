require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./src/config/db');
const logger = require('./src/services/utils/logger');

const rfpRoutes = require('./src/routes/rfp.routes');
const vendorRoutes = require('./src/routes/vendor.routes');
const proposalRoutes = require('./src/routes/proposal.routes');
const emailRoutes = require('./src/routes/email.routes');

const PORT = process.env.PORT || 4000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || '*';

const app = express();

app.use(cors({ origin: FRONTEND_ORIGIN }));
app.use(bodyParser.json({ limit: '5mb' }));
app.use(bodyParser.urlencoded({ extended: false }));

// connect to DB
connectDB();

// routes
app.use('/api/rfps', rfpRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/proposals', proposalRoutes);
app.use('/api/email', emailRoutes);

// health
app.get('/api/health', (req, res) => res.json({ ok: true, env: process.env.NODE_ENV || 'dev' }));

// error handler
app.use((err, req, res, next) => {
  logger.error(err);
  res.status(500).json({ error: err.message || 'Server error' });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
