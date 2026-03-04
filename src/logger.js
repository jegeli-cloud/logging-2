const { createLogger, transports, format } = require('winston');

const logger = createLogger({
    
    //error > warn > info > http > verbose > debug > silly
    level: 'info',
    format: format.combine(
        format.timestamp(),
        format.json()
    ),

    //output destinations
    transports: [
        new transports.Console(),
        new transports.File({ filename: 'logs/error.log', level: 'error' }),
        new transports.File({ filename: 'logs/combined.log' })
    ]
});

module.exports = logger;