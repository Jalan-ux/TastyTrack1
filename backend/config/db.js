const mysql = require('mysql2');

const dbConfig = {
  host: 'localhost', 
  user: 'root', 
  password: 'Mysql13$',
  database: 'TastyTrack',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

module.exports = {
  pool: pool.promise(),
  dbConfig,
  databaseName: dbConfig.database
}; 