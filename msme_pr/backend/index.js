require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { router } = require('./routes/index');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const { initScheduler } = require('./utils/scheduler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', router);

// Error Handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// The user will start the server manually as per GEMINI.md
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
        initScheduler();
    });
}

module.exports = app; // Export for testing
