# URL Shortener

A modern URL shortening service built with Express.js, MongoDB, and EJS templating engine.

## Features

- Shorten long URLs to compact, shareable links
- MongoDB database integration for persistent storage
- Clean and responsive web interface
- RESTful API endpoints
- Real-time URL validation

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Template Engine**: EJS
- **Frontend**: HTML, CSS, JavaScript
- **Package Manager**: npm

## Installation

1. Clone the repository:
```bash
git clone https://github.com/abrajput22/URL_Shortener.git
cd URL_Shortener
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Enter a long URL in the input field
3. Click "Shorten URL" to generate a short link
4. Copy and share the shortened URL

## API Endpoints

- `POST /shorten` - Create a new shortened URL
- `GET /:shortCode` - Redirect to the original URL
- `GET /` - Main page with URL shortening form

## Project Structure

```
URL_Shortener/
├── config/          # Database configuration
├── controller/      # Route controllers
├── models/          # MongoDB models
├── routes/          # Express routes
├── views/           # EJS templates
├── public/          # Static assets
├── data/            # Data files
├── url_server.js    # Main server file
├── env.js           # Environment configuration
└── package.json     # Project dependencies
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

## Author

[abrajput22](https://github.com/abrajput22) 