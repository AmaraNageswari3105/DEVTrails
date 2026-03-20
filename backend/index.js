const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Mock Routes
app.get('/api/v1/status', (req, res) => {
  res.json({
    message: 'ShieldWage API Online',
    timestamp: new Date().toISOString(),
    weather_triggers: {
      rainfall: { threshold: 50, unit: 'mm', payout: 300 },
      temp: { threshold: 42, unit: 'C', payout: 250 },
      aqi: { threshold: 300, unit: 'AQI', payout: 200 }
    }
  });
});

app.get('/api/v1/coverage/:userId', (req, res) => {
    res.json({
        userId: req.params.userId,
        plan: 'STANDARD',
        active: true,
        protected_until: '2026-03-27T23:59:59Z',
        total_payouts: 1450
    });
});

app.listen(PORT, () => {
  console.log(`🛡️  ShieldWage Backend active on port ${PORT}`);
});
