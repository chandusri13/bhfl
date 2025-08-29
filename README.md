# BFHL REST API

A REST API built for the BFHL exam submission that processes arrays and returns categorized data.

## 🚀 Features

- **POST /bfhl**: Main endpoint that processes input arrays
- **GET /bfhl**: Returns operation code
- **GET /**: Health check endpoint
- Input validation and error handling
- Rate limiting for security
- CORS enabled
- Production-ready with proper middleware

## 📋 API Specification

### Endpoint: POST /bfhl

**Request Body:**
```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

## 🔧 Processing Logic

1. **Numbers**: Separated into odd and even arrays (returned as strings)
2. **Alphabets**: Converted to uppercase
3. **Special Characters**: Everything that's not a number or alphabet
4. **Sum**: Sum of all numeric values (returned as string)
5. **Concat String**: Alphabets in reverse order with alternating caps

## 🏃‍♂️ Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Start production server
npm start
```

## 🌐 Deployment

This API is configured for easy deployment on:
- **Vercel** (recommended - includes vercel.json)
- **Railway**
- **Render**
- **Heroku**

### Deploy to Vercel:
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

## 🧪 Testing

The API includes comprehensive tests that validate:
- All example cases from the specification
- Input validation
- Error handling
- Edge cases

Run tests with: `npm test`

## 📁 Project Structure

```
├── server.js              # Main server file
├── utils/
│   ├── dataProcessor.js   # Core processing logic
│   └── validator.js       # Input validation
├── middleware/
│   └── errorHandler.js    # Error handling middleware
├── test.js               # Test suite
├── vercel.json           # Vercel deployment config
└── README.md             # Documentation
```

## 🔒 Security Features

- Helmet.js for security headers
- CORS enabled
- Rate limiting (100 requests per 15 minutes)
- Input validation and sanitization
- Error handling without exposing internals

## 📝 Important Notes

- Replace user information in `utils/dataProcessor.js` with your actual details
- All numbers are returned as strings as per specification
- API handles edge cases and malformed input gracefully
- Follows REST API best practices