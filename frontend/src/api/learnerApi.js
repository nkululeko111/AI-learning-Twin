const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export async function createLearner(profile) {
  const response = await fetch(`${API_BASE}/learner`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profile),
  });
  return response.json();
}

export async function getLearnerById(id) {
  const response = await fetch(`${API_BASE}/learner/${id}`);
  return response.json();
}

export async function addLearningEvent(id, event) {
  const response = await fetch(`${API_BASE}/learner/${id}/event`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(event),
  });
  return response.json();
}

export async function getInsights(id) {
  const response = await fetch(`${API_BASE}/learner/${id}/insights`);
  return response.json();
}
