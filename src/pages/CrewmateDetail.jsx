import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './CrewmateDetail.css'

function CrewmateDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [crewmate, setCrewmate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchCrewmate()
  }, [id])

  const fetchCrewmate = async () => {
    try {
      setLoading(true)
      const { data, error: fetchError } = await supabase
        .from('crewmates')
        .select('*')
        .eq('id', id)
        .single()

      if (fetchError) throw fetchError

      setCrewmate(data)
    } catch (err) {
      console.error('Error fetching crewmate:', err)
      setError(err.message || 'Failed to load crewmate')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="detail-container">
        <div className="loading">Loading crewmate details...</div>
      </div>
    )
  }

  if (error || !crewmate) {
    return (
      <div className="detail-container">
        <div className="error-message">
          {error || 'Crewmate not found'}
        </div>
        <Link to="/" className="btn btn-secondary">
          Back to Gallery
        </Link>
      </div>
    )
  }

  return (
    <div className="detail-container">
      <div className="detail-card">
        <div className="detail-header">
          <Link to="/" className="back-link">← Back to Gallery</Link>
          <div className="detail-actions">
            <Link
              to={`/crewmate/${id}/edit`}
              className="btn btn-primary"
            >
              Edit Crewmate
            </Link>
          </div>
        </div>

        <div className="detail-content">
          <div className="detail-title-section">
            <h1>{crewmate.name}</h1>
            <span className="detail-role">{crewmate.role}</span>
          </div>

          <div className="detail-info">
            <div className="info-section">
              <h2>Attributes</h2>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Role</span>
                  <span className="info-value">{crewmate.role}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Skill Level</span>
                  <span className="info-value">{crewmate.skill}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Personality</span>
                  <span className="info-value">{crewmate.personality}</span>
                </div>
              </div>
            </div>

            <div className="info-section">
              <h2>Additional Information</h2>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Created</span>
                  <span className="info-value">
                    {new Date(crewmate.created_at).toLocaleString()}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">ID</span>
                  <span className="info-value">{crewmate.id}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CrewmateDetail

