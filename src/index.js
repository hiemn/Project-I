require('dotenv').config();
const app = require('./app');
const db = require('./config/db');

const port = process.env.PORT || 3000;

// Connect to Database
db.connect().then(() => {
    // Start server after DB connection
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Promise Rejection:', err);
    process.exit(1);
});