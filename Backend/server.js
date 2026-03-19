const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Route files
const auth = require('./routes/auth');

// Mount routers
app.use('/api/auth', auth);

app.get('/', (req, res) => {
  res.send('ClaimShield API is running...');
});

const PORT = process.env.PORT || 5001;

const server = app.listen(
  PORT,
  console.log(`\x1b[34m🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}\x1b[0m`)
);

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});
