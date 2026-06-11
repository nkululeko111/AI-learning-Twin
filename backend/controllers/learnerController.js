const learnerService = require('../services/learnerService');

exports.createLearner = (req, res) => {
  const profile = req.body;
  if (!profile.name || !profile.age || !profile.grade) {
    return res.status(400).send({ error: 'name, age, and grade are required' });
  }

  const created = learnerService.createLearner(profile);
  res.status(201).send(created);
};

exports.getLearnerById = (req, res) => {
  const learner = learnerService.getLearnerById(req.params.id);
  if (!learner) {
    return res.status(404).send({ error: 'Learner not found' });
  }
  res.send(learner);
};

exports.addLearningEvent = (req, res) => {
  const event = req.body;
  if (!event.type || !event.detail) {
    return res.status(400).send({ error: 'event type and detail are required' });
  }

  const updated = learnerService.addLearningEvent(req.params.id, event);
  if (!updated) {
    return res.status(404).send({ error: 'Learner not found' });
  }
  res.status(201).send(updated);
};

exports.getInsights = (req, res) => {
  const insights = learnerService.getInsights(req.params.id);
  if (!insights) {
    return res.status(404).send({ error: 'Learner not found' });
  }
  res.send(insights);
};
