function generateMockInsights(learner) {
  const eventCount = learner.learningHistory.length;
  const strengthsNotes = learner.strengths.length
    ? `The learner shows strength in ${learner.strengths.join(', ')}.`
    : 'Strengths will be identified after more learning activity.';

  const weaknessNotes = learner.weaknesses.length
    ? `Focus areas include ${learner.weaknesses.join(', ')}.`
    : 'Weaknesses will be identified after more learning activity.';

  const recentEvent = learner.learningHistory[eventCount - 1];
  const recommendation = recentEvent
    ? `After the latest activity, consider a short practice session on ${recentEvent.type} skills and connect it to ${learner.curiosityInterests.slice(0, 2).join(', ')}.`
    : 'Add a learning event to generate personalized recommendations.';

  return {
    learnerId: learner.learnerId,
    generatedAt: new Date().toISOString(),
    summary: `Learner profile for ${learner.name}. ${strengthsNotes} ${weaknessNotes}`,
    strengthsAnalysis: learner.strengths,
    weaknessDetection: learner.weaknesses,
    recommendations: [
      recommendation,
      'Review recent mistakes with a positive learning mindset.',
      'Use curiosity interests to make lessons more engaging.',
    ],
    nextAction: 'This mock response is ready for LLM-driven reasoning integration.',
  };
}

module.exports = {
  generateMockInsights,
};
