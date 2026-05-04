const express = require('express');
const depotsRouter = require('./routes/depots');
const vehiclesRouter = require('./routes/vehicles');
const notificationsRouter = require('./routes/notifications');

const app = express();
app.use(express.json());

app.use('/evaluation-service', depotsRouter);
app.use('/evaluation-service', vehiclesRouter);
app.use('/evaluation-service', notificationsRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = app;
