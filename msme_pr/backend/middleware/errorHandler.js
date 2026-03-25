const response = require('../utils/response');

exports.errorHandler = (err, req, res, next) => {
    console.error('Error Stack:', err.stack);

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    return response.error(res, message, statusCode, process.env.NODE_ENV === 'development' ? err.stack : null);
};

exports.notFound = (req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
};
