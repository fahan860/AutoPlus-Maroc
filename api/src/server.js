require('dotenv').config();
const express = require('express');
const { pool } = require('./db');
const { migrate, messageErreur } = require('./db/migrate');
const garagesRouter = require('./routes/garages');
const usersRouter = require('./routes/users');
const vehiclesRouter = require('./routes/vehicles');
const interventionsRouter = require('./routes/interventions');
const reviewsRouter = require('./routes/reviews');
const adminRouter = require('./routes/admin');
const agentRouter = require('./routes/agent');

const app = express();
app.use(express.json());

// Test end-to-end minimal : API up + connexion DB vivante
app.get('/health', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT NOW() AS now');
    res.json({ status: 'ok', db_time: rows[0].now });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

app.use('/garages', garagesRouter);
app.use('/users', usersRouter);
app.use('/vehicles', vehiclesRouter);
app.use('/interventions', interventionsRouter);
app.use('/reviews', reviewsRouter);
app.use('/admin', adminRouter);
app.use('/agent', agentRouter);

const port = process.env.PORT || 3000;

// Migrations automatiques avant d'ouvrir le port (MIGRATE_ON_START=false pour les desactiver).
// Si une migration echoue, l'API ne demarre pas : mieux vaut un conteneur en erreur qu'une
// API qui tourne sur un schema incomplet.
async function start() {
  if (process.env.MIGRATE_ON_START !== 'false') {
    await migrate(pool);
  }
  app.listen(port, () => {
    console.log(`AutoPlus API listening on port ${port}`);
  });
}

start().catch((err) => {
  console.error(`[migrate] ERREUR, demarrage annule : ${messageErreur(err)}`);
  process.exit(1);
});
