const express = require("express");
const app = express();
const path = require('path');

// Middlewares
app.use(express.json()); // Parses application/json
app.use(express.urlencoded({ extended: true })); // Parses application/x-www-form-urlencoded
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Import Routes following MVC paradigm
const webRoutes = require('./routes/web');
const apiRoutes = require('./routes/api');

// Mount router groups
app.use('/', webRoutes);         // Serving EJS web views
app.use('/api', apiRoutes);     // Serving CRUD REST API operations

// Global error handling middleware (SOLID fallback)
app.use((err, req, res, next) => {
    console.error("Unhandled Server Error:", err.stack);
    res.status(500).json({ success: false, error: "Something went wrong on the server." });
});

// Start listening
const PORT = process.env.PORT || 3000;
app.listen(PORT, function () {
    console.log(`Server is running on port ${PORT}`);
});