import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './UpdateCrewmate.css'

const ATTRIBUTE_OPTIONS = {
  role: ['Captain', 'First Mate', 'Navigator', 'Cook', 'Gunner', 'Sailor'],
  skill: ['Expert', 'Advanced', 'Intermediate', 'Beginner'],
  personality: ['Brave', 'Cunning', 'Loyal', 'Independent', 'Cheerful', 'Serious']
}

function UpdateCrewmate() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [attributes, setAttributes] = useState({
    role: '',
    skill: '',
    personality: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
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

      if (data) {
        setName(data.name)
        setAttributes({
          role: data.role,
          skill: data.skill,
          personality: data.personality
        })
      }
    } catch (err) {
      console.error('Error fetching crewmate:', err)
      setError(err.message || 'Failed to load crewmate')
    } finally {
      setLoading(false)
    }
  }

  const handleAttributeChange = (attributeType, value) => {
    setAttributes(prev => ({
      ...prev,
      [attributeType]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!name.trim()) {
      setError('Please enter a name for your crewmate')
      return
    }

    if (!attributes.role || !attributes.skill || !attributes.personality) {
      setError('Please select all attributes')
      return
    }

    setSaving(true)

    try {
      const { error: updateError } = await supabase
        .from('crewmates')
        .update({
          name: name.trim(),
          role: attributes.role,
          skill: attributes.skill,
          personality: attributes.personality
        })
        .eq('id', id)

      if (updateError) throw updateError

      navigate(`/crewmate/${id}`)
    } catch (err) {
      console.error('Error updating crewmate:', err)
      setError(err.message || 'Failed to update crewmate')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this crewmate? This action cannot be undone.')) {
      return
    }

    setSaving(true)
    setError(null)

    try {
      const { error: deleteError } = await supabase
        .from('crewmates')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError

      navigate('/')
    } catch (err) {
      console.error('Error deleting crewmate:', err)
      setError(err.message || 'Failed to delete crewmate')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="update-crewmate">
        <div className="loading">Loading crewmate...</div>
      </div>
    )
  }

  if (error && !name) {
    return (
      <div className="update-crewmate">
        <div className="error-message">{error}</div>
        <button onClick={() => navigate('/')} className="btn btn-secondary">
          Back to Gallery
        </button>
      </div>
    )
  }

  return (
    <div className="update-crewmate">
      <div className="form-container">
        <h1>Update Crewmate</h1>
        <p className="subtitle">Edit your crewmate's details</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="crewmate-form">
          <div className="form-group">
            <label htmlFor="name">Crewmate Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter crewmate name"
              className="form-input"
            />
          </div>

          {Object.entries(ATTRIBUTE_OPTIONS).map(([attributeType, options]) => (
            <div key={attributeType} className="form-group">
              <label>{attributeType.charAt(0).toUpperCase() + attributeType.slice(1)}</label>
              <div className="attribute-buttons">
                {options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleAttributeChange(attributeType, option)}
                    className={`attribute-btn ${
                      attributes[attributeType] === option ? 'active' : ''
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="form-actions">
            <button
              type="button"
              onClick={handleDelete}
              disabled={saving}
              className="btn btn-danger"
            >
              Delete Crewmate
            </button>
            <div className="form-actions-right">
              <button
                type="button"
                onClick={() => navigate(`/crewmate/${id}`)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UpdateCrewmate

