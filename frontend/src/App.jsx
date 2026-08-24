import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Matcher from './pages/Matcher';
import CandidatePool from './pages/CandidatePool';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="matcher" element={<Matcher />} />
          <Route path="candidates" element={<CandidatePool />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
