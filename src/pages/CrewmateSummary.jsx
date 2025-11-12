import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './CrewmateSummary.css'

function CrewmateSummary() {
  const [crewmates, setCrewmates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchCrewmates()
  }, [])

  const fetchCrewmates = async () => {
    try {
      setLoading(true)
      const { data, error: fetchError } = await supabase
        .from('crewmates')
        .select('*')
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError

      setCrewmates(data || [])
    } catch (err) {
      console.error('Error fetching crewmates:', err)
      setError(err.message || 'Failed to load crewmates')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="summary-container">
        <div className="loading">Loading crewmates...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="summary-container">
        <div className="error-message">{error}</div>
      </div>
    )
  }

  return (
    <div className="summary-container">
      <div className="summary-header">
        <h1>⚓ Crewmate Gallery</h1>
        <Link to="/create" className="btn btn-primary">
          + Create New Crewmate
        </Link>
      </div>

      {crewmates.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🚢</div>
          <h2>No Crewmates Yet</h2>
          <p>Start building your team by creating your first crewmate!</p>
          <Link to="/create" className="btn btn-primary">
            Create Your First Crewmate
          </Link>
        </div>
      ) : (
        <div className="crewmate-grid">
          {crewmates.map((crewmate) => (
            <Link
              key={crewmate.id}
              to={`/crewmate/${crewmate.id}`}
              className="crewmate-card"
            >
              <div className="card-header">
                <h3>{crewmate.name}</h3>
                <span className="card-role">{crewmate.role}</span>
              </div>
              <div className="card-attributes">
                <div className="attribute-item">
                  <span className="attribute-label">Skill:</span>
                  <span className="attribute-value">{crewmate.skill}</span>
                </div>
                <div className="attribute-item">
                  <span className="attribute-label">Personality:</span>
                  <span className="attribute-value">{crewmate.personality}</span>
                </div>
              </div>
              <div className="card-footer">
                <span className="card-date">
                  Created: {new Date(crewmate.created_at).toLocaleDateString()}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default CrewmateSummary

