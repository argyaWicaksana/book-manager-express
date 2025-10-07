const dotenv = require('dotenv');

dotenv.config();
const {
    DB_USERNAME,
    DB_PASSWORD,
    DB_NAME,
    DB_HOST,
    DB_PORT,
    DB_DIALECT,
    PORT,
    NODE_ENV
} = process.env;

const config = {
    port: parseInt(PORT) || 3000,
    nodeEnv: NODE_ENV || 'development',
    database: {
        username: DB_USERNAME,
        password: DB_PASSWORD,
        name: DB_NAME,
        host: DB_HOST,
        port: DB_PORT,
        dialect: DB_DIALECT,
    }
};

module.exports = config;