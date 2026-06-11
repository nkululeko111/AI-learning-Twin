import { useState } from 'react';
import { createLearner } from '../api/learnerApi';

export default function CreateLearner() {
  const [form, setForm] = useState({
    name: '',
    age: '',
    grade: '',
    strengths: '',
    weaknesses: '',
    curiosityInterests: '',
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    try {
      const profile = {
        name: form.name,
        age: Number(form.age),
        grade: form.grade,
        strengths: form.strengths.split(',').map((item) => item.trim()).filter(Boolean),
        weaknesses: form.weaknesses.split(',').map((item) => item.trim()).filter(Boolean),
        curiosityInterests: form.curiosityInterests.split(',').map((item) => item.trim()).filter(Boolean),
      };
      const created = await createLearner(profile);
      setResult(created);
      setForm({ name: '', age: '', grade: '', strengths: '', weaknesses: '', curiosityInterests: '' });
    } catch (err) {
      setError('Unable to create learner profile.');
    }
  };

  return (
    <div className="panel">
      <h2>Create Learner</h2>
      <p>Build a learner profile for the AI Learning Twin system.</p>

      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Name
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label>
          Age
          <input type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
        </label>
        <label>
          Grade
          <input value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} />
        </label>
        <label>
          Strengths
          <input
            value={form.strengths}
            onChange={(e) => setForm({ ...form, strengths: e.target.value })}
            placeholder="comma-separated"
          />
        </label>
        <label>
          Weaknesses
          <input
            value={form.weaknesses}
            onChange={(e) => setForm({ ...form, weaknesses: e.target.value })}
            placeholder="comma-separated"
          />
        </label>
        <label>
          Curiosity interests
          <input
            value={form.curiosityInterests}
            onChange={(e) => setForm({ ...form, curiosityInterests: e.target.value })}
            placeholder="comma-separated"
          />
        </label>
        <button type="submit">Create learner</button>
      </form>

      {error && <p className="message error">{error}</p>}
      {result && (
        <div className="message success">
          <h3>Learner created</h3>
          <p>ID: {result.learnerId}</p>
          <p>Name: {result.name}</p>
        </div>
      )}
    </div>
  );
}
