import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import CreateCrewmate from './pages/CreateCrewmate'
import CrewmateSummary from './pages/CrewmateSummary'
import CrewmateDetail from './pages/CrewmateDetail'
import UpdateCrewmate from './pages/UpdateCrewmate'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              ⚓ Crewmates
            </Link>
            <div className="nav-links">
              <Link to="/" className="nav-link">Gallery</Link>
              <Link to="/create" className="nav-link">Create Crewmate</Link>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<CrewmateSummary />} />
            <Route path="/create" element={<CreateCrewmate />} />
            <Route path="/crewmate/:id" element={<CrewmateDetail />} />
            <Route path="/crewmate/:id/edit" element={<UpdateCrewmate />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App

