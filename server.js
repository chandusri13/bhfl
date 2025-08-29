import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { processData } from './utils/dataProcessor.js';
import { validateInput } from './utils/validator.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    is_success: false,
    error: 'Too many requests, please try again later'
  }
});
app.use(limiter);

// Body parser middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'BFHL REST API is running',
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// GET endpoint for /bfhl (as per some API standards)
app.get('/bfhl', (req, res) => {
  res.json({
    operation_code: 1
  });
});

// Main POST endpoint
app.post('/bfhl', async (req, res) => {
  try {
    // Validate input
    const validation = validateInput(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        is_success: false,
        error: validation.error
      });
    }

    // Process the data
    const result = processData(req.body.data);
    
    res.status(200).json(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).json({
      is_success: false,
      error: 'Internal server error'
    });
  }
});

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    is_success: false,
    error: 'Endpoint not found'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API endpoint: http://localhost:${PORT}/bfhl`);
});

export default app;