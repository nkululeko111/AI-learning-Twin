import { Link, Route, Routes } from 'react-router-dom';
import CreateLearner from './pages/CreateLearner';
import LearnerDashboard from './pages/LearnerDashboard';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>AI Learning Twin</h1>
          <p>Personalized learning intelligence for K-12 students.</p>
        </div>
        <nav>
          <Link to="/">Create Learner</Link>
          <Link to="/dashboard">Learner Dashboard</Link>
        </nav>
      </header>
      <main className="app-content">
        <Routes>
          <Route path="/" element={<CreateLearner />} />
          <Route path="/dashboard" element={<LearnerDashboard />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
