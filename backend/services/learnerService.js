const { v4: uuidv4 } = require('uuid');
const learnerStore = require('../data/learnerStore');
const aiInsights = require('../utils/aiInsights');

function createLearner(payload) {
  const learnerProfile = {
    learnerId: uuidv4(),
    name: payload.name,
    age: payload.age,
    grade: payload.grade,
    strengths: payload.strengths || [],
    weaknesses: payload.weaknesses || [],
    curiosityInterests: payload.curiosityInterests || [],
    learningHistory: payload.learningHistory || [],
  };

  return learnerStore.saveLearner(learnerProfile);
}

function getLearnerById(id) {
  return learnerStore.getLearnerById(id);
}

function addLearningEvent(id, eventPayload) {
  const learner = learnerStore.getLearnerById(id);
  if (!learner) {
    return null;
  }

  const event = {
    eventId: uuidv4(),
    type: eventPayload.type,
    detail: eventPayload.detail,
    timestamp: new Date().toISOString(),
  };

  learner.learningHistory.push(event);
  learnerStore.saveLearner(learner);
  return learner;
}

function getInsights(id) {
  const learner = learnerStore.getLearnerById(id);
  if (!learner) {
    return null;
  }
  return aiInsights.generateMockInsights(learner);
}

module.exports = {
  createLearner,
  getLearnerById,
  addLearningEvent,
  getInsights,
};
