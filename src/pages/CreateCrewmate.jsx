import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './CreateCrewmate.css'

const ATTRIBUTE_OPTIONS = {
  role: ['Captain', 'First Mate', 'Navigator', 'Cook', 'Gunner', 'Sailor'],
  skill: ['Expert', 'Advanced', 'Intermediate', 'Beginner'],
  personality: ['Brave', 'Cunning', 'Loyal', 'Independent', 'Cheerful', 'Serious']
}

function CreateCrewmate() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [attributes, setAttributes] = useState({
    role: '',
    skill: '',
    personality: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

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

    setLoading(true)

    try {
      const { data, error: insertError } = await supabase
        .from('crewmates')
        .insert([
          {
            name: name.trim(),
            role: attributes.role,
            skill: attributes.skill,
            personality: attributes.personality,
            created_at: new Date().toISOString()
          }
        ])
        .select()

      if (insertError) throw insertError

      navigate('/')
    } catch (err) {
      console.error('Error creating crewmate:', err)
      setError(err.message || 'Failed to create crewmate')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="create-crewmate">
      <div className="form-container">
        <h1>Create a New Crewmate</h1>
        <p className="subtitle">Build your perfect team member</p>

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
              onClick={() => navigate('/')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? 'Creating...' : 'Create Crewmate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateCrewmate

