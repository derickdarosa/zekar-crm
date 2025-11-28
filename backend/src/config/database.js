require('dotenv').config();

module.exports = {
  client: 'sqlite3',
  connection: {
    filename: process.env.DB_PATH || './src/database/crm.db'
  },
  useNullAsDefault: true,
  pool: {
    afterCreate: (conn, cb) => {
      conn.run('PRAGMA foreign_keys = ON', cb);
    }
  }
};
