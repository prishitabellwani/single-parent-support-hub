require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const db = require('./db');
const authRoutes = require('./routes/auth');
const contentRoutes = require('./routes/content');
const adminRoutes = require('./routes/admin');

const app = express();

app.use(helmet());

app.use(cors({
  origin: (origin, callback) => {
    if (
      !origin ||
      /^http:\/\/localhost:\d+$/.test(origin)
    ) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

app.use(express.json({ limit: '20kb' }));

// Backend and database health check
app.get('/api/health', async (req, res) => {
  try {
    await db.query('SELECT 1');

    res.json({
      status: 'ok',
      database: 'connected'
    });
  } catch (error) {
    res.status(503).json({
      status: 'error',
      database: 'unavailable'
    });
  }
});

// Authentication
app.use('/api/auth', authRoutes);

// Existing public and logged-in features
app.use('/api', contentRoutes);

// Admin dashboard and management
app.use('/api/admin', adminRoutes);

// AI assistant
app.post('/api/assistant/chat', async (req, res) => {
  try {
    const message = String(req.body.message || '').trim();

    if (!message || message.length > 1200) {
      return res.status(400).json({
        message: 'Please enter a question under 1200 characters.'
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        message: 'AI provider is not configured.'
      });
    }

    const response = await fetch(
      'https://api.openai.com/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
          temperature: 0.4,
          max_tokens: 350,
          messages: [
            {
              role: 'system',
              content:
                'You are Ekta, a careful support-navigation assistant for a single-parent support hub in India. Be warm, concise, practical and non-judgmental. Help users find general starting points for legal aid, government schemes, childcare, employment and community support. Do not claim to verify providers or guarantee eligibility. Do not provide legal, medical or financial advice. Encourage checking official sources and qualified professionals.'
            },
            {
              role: 'user',
              content: message
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || 'AI request failed');
    }

    res.json({
      reply: data.choices?.[0]?.message?.content ||
        'Please try again.'
    });

  } catch (error) {
    console.error('Assistant error:', error.message);

    res.status(502).json({
      message: 'The AI assistant is temporarily unavailable.'
    });
  }
});

// Unknown API route
app.use((req, res) => {
  res.status(404).json({
    message: 'API endpoint not found.'
  });
});

const port = Number(process.env.PORT || 5000);

app.listen(port, () => {
  console.log(`Ekta API listening on port ${port}`);
});