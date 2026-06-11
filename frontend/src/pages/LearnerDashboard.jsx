import { useEffect, useState } from 'react';
import { addLearningEvent, getInsights, getLearnerById } from '../api/learnerApi';
import LearningEventForm from '../components/LearningEventForm';

const SAMPLE_LEARNER_ID = 'sample-learner-001';

export default function LearnerDashboard() {
  const [learnerId, setLearnerId] = useState(SAMPLE_LEARNER_ID);
  const [learner, setLearner] = useState(null);
  const [insights, setInsights] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchLearner(SAMPLE_LEARNER_ID);
  }, []);

  const fetchLearner = async (id) => {
    setMessage('Loading learner profile...');
    const data = await getLearnerById(id);
    if (data?.error) {
      setMessage(data.error);
      setLearner(null);
      setInsights(null);
      return;
    }
    setLearner(data);
    setMessage('Learner profile loaded.');
    const insightsData = await getInsights(id);
    setInsights(insightsData);
  };

  const handleAddEvent = async (event) => {
    const updated = await addLearningEvent(learnerId, event);
    if (updated?.error) {
      setMessage(updated.error);
      return;
    }
    setLearner(updated);
    const insightsData = await getInsights(learnerId);
    setInsights(insightsData);
    setMessage('Learning event added and insights refreshed.');
  };

  return (
    <div className="panel">
      <h2>Learner Dashboard</h2>
      <p>View profile details, learning history, and mock AI insights.</p>

      <label>
        Learner ID
        <input value={learnerId} onChange={(e) => setLearnerId(e.target.value)} />
      </label>
      <button className="secondary" onClick={() => fetchLearner(learnerId)}>
        Load learner
      </button>

      <p className="message info">{message}</p>

      {learner && (
        <div className="grid-two">
          <section className="profile-card">
            <h3>{learner.name}</h3>
            <p>
              <strong>Age:</strong> {learner.age}
            </p>
            <p>
              <strong>Grade:</strong> {learner.grade}
            </p>
            <p>
              <strong>Strengths:</strong> {learner.strengths.join(', ') || 'Pending'}
            </p>
            <p>
              <strong>Weaknesses:</strong> {learner.weaknesses.join(', ') || 'Pending'}
            </p>
            <p>
              <strong>Interests:</strong> {learner.curiosityInterests.join(', ') || 'Pending'}
            </p>
            <h4>Learning History</h4>
            <ul>
              {learner.learningHistory.map((event) => (
                <li key={event.eventId}>
                  <strong>{event.type}</strong>: {event.detail}
                </li>
              ))}
            </ul>
          </section>

          <section className="insights-card">
            <h3>AI Learning Insights</h3>
            {insights ? (
              <>
                <p>{insights.summary}</p>
                <div>
                  <strong>Recommendations</strong>
                  <ol>
                    {insights.recommendations.map((recommendation, idx) => (
                      <li key={idx}>{recommendation}</li>
                    ))}
                  </ol>
                </div>
                <p className="muted">{insights.nextAction}</p>
              </>
            ) : (
              <p>No insights available yet.</p>
            )}
          </section>
        </div>
      )}

      {learner && <LearningEventForm onSubmit={handleAddEvent} />}
    </div>
  );
}
