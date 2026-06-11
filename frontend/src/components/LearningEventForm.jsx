import { useState } from 'react';

export default function LearningEventForm({ onSubmit }) {
  const [type, setType] = useState('progress');
  const [detail, setDetail] = useState('Completed a new learning activity');

  return (
    <form
      className="panel"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ type, detail });
        setDetail('');
      }}
    >
      <h3>Simulate Learning Event</h3>
      <label>
        Event type
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="progress">Progress</option>
          <option value="mistake">Mistake</option>
          <option value="answer">Answer</option>
        </select>
      </label>
      <label>
        Detail
        <input
          type="text"
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          placeholder="Describe the event"
        />
      </label>
      <button type="submit">Add event</button>
    </form>
  );
}
