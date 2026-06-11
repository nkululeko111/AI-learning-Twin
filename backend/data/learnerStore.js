const { v4: uuidv4 } = require('uuid');

const learners = {};

const sampleLearnerId = 'sample-learner-001';
learners[sampleLearnerId] = {
  learnerId: sampleLearnerId,
  name: 'Avery Kim',
  age: 11,
  grade: '6th grade',
  strengths: ['word problems', 'pattern recognition'],
  weaknesses: ['time management', 'creative writing'],
  curiosityInterests: ['space science', 'coding', 'storytelling'],
  learningHistory: [
    {
      eventId: uuidv4(),
      type: 'progress',
      detail: 'Completed a math challenge on fractions',
      timestamp: new Date().toISOString(),
    },
    {
      eventId: uuidv4(),
      type: 'mistake',
      detail: 'Missed a reading comprehension question',
      timestamp: new Date().toISOString(),
    },
  ],
};

function getLearnerById(id) {
  return learners[id] || null;
}

function saveLearner(profile) {
  learners[profile.learnerId] = profile;
  return profile;
}

function getAllLearners() {
  return Object.values(learners);
}

module.exports = {
  getLearnerById,
  saveLearner,
  getAllLearners,
};
