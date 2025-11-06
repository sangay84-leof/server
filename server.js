require('dotenv').config();
const express = require("express"); // import express beacuse we are using express to create a server at backend
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const xss = require('xss-clean');
const mongoSanitize = require('express-mongo-sanitize');
const cookieParser = require('cookie-parser');
const app = express(); // What ever data is coming from the client, we are going to send it to the server and then it is stored in the app variable
const router = require("./router/auth-router");
const connectDB = require("./utils/db");
const { connect } = require("mongoose");

// Security & hardening
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(helmet());

// CORS
const allowedOrigins = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',').map(s => s.trim()) : ["http://localhost:3000", "http://localhost:5173"];
app.use(cors({
    origin: function (origin, callback) {
        if (!origin) return callback(null, true);
        if (allowedOrigins.indexOf(origin) !== -1) {
            return callback(null, true);
        }
        return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

// Rate limiting on API routes
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api', apiLimiter);

// Body parsers and sanitizers
app.use(express.json({ limit: '10kb' })); // middleware 
app.use(xss());
app.use(mongoSanitize());
app.use(cookieParser());

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.use("/api/auth", router);

const PORT = process.env.PORT || 3000; // What is PORT? It is a variable that stores the port number

connectDB().then(() => {
    app.listen(PORT, () => { // What is listen? It is a function that listens to a port
        console.log(`Server is running on port ${PORT}`); // What is console.log? It is a function that logs a message to the console
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// Centralized error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';
    res.status(status).json({ message });
});


