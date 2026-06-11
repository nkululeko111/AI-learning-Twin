const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const learnerRoutes = require('./routes/learners');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/learner', learnerRoutes);

app.get('/', (req, res) => {
  res.send({
    service: 'AI Learning Twin Backend',
    description: 'REST API foundation for learner profiles and AI insights',
  });
});

app.use((req, res) => {
  res.status(404).send({ error: 'Route not found' });
});

app.listen(port, () => {
  console.log(`AI Learning Twin backend running on http://localhost:${port}`);
});
