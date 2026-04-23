const mongoose = require('mongoose');

async function connect() {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/da1_caycanh';
        await mongoose.connect(mongoURI);
        console.log('Connect to MongoDB successfully!');
    } catch (error) {
        console.log('Connect to MongoDB failure!');
        console.error('Error:', error.message);
        process.exit(1);
    }
}

module.exports = { connect };