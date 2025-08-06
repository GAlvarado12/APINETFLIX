module.exports = {
  HOST: 'ep-old-queen-aeji73r2-pooler.c-2.us-east-2.aws.neon.tech',
  USER: 'neondb_owner',
  PASSWORD: 'npg_XGB1yP6wCxgE',
  DB: 'neondb',
  DIALECT: 'postgres',
   pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};
