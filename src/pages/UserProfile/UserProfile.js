import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserProfile } from '../../context/UserProfileContext';
import './UserProfile.css';

function UserProfile() {
  const { profile, updateProfile } = useUserProfile();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    riskTolerance: '',
    investmentHorizon: '',
    monthlyCapacity: '',
    liquidityPreference: '',
    investmentGoal: ''
  });

  // Load existing profile if available
  useEffect(() => {
    if (profile) {
      setFormData(profile);
    } else {
      // Bonus Part 1: Load from localStorage
      const saved = localStorage.getItem('userProfile');
      if (saved) {
        const parsed = JSON.parse(saved);
        setFormData(parsed);
      }
    }
  }, [profile]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields are filled
    if (!formData.riskTolerance || !formData.investmentHorizon || 
        !formData.monthlyCapacity || !formData.liquidityPreference || 
        !formData.investmentGoal) {
      alert('Please fill all fields');
      return;
    }

    // Validate minimum investment capacity
    if (formData.monthlyCapacity < 1000) {
      alert('Monthly capacity must be at least PKR 1,000');
      return;
    }

    updateProfile(formData);
    alert('Profile saved successfully!');
    navigate('/recommendations');
  };

  return (
    <div className="user-profile-page">
      <div className="container">
        <div className="profile-container">
          <h1>Financial Profile</h1>
          <p className="subtitle">Help us understand your investment preferences</p>

          <form onSubmit={handleSubmit} className="profile-form">
            {/* Risk Tolerance */}
            <div className="form-group">
              <label>Risk Tolerance *</label>
              <div className="radio-group">
                <label>
                  <input 
                    type="radio" 
                    name="riskTolerance" 
                    value="conservative"
                    checked={formData.riskTolerance === 'conservative'}
                    onChange={handleChange}
                  />
                  Conservative - I prioritize capital preservation
                </label>
                <label>
                  <input 
                    type="radio" 
                    name="riskTolerance" 
                    value="moderate"
                    checked={formData.riskTolerance === 'moderate'}
                    onChange={handleChange}
                  />
                  Moderate - I can handle some risk
                </label>
                <label>
                  <input 
                    type="radio" 
                    name="riskTolerance" 
                    value="aggressive"
                    checked={formData.riskTolerance === 'aggressive'}
                    onChange={handleChange}
                  />
                  Aggressive - I'm comfortable with volatility
                </label>
              </div>
            </div>

            {/* Investment Horizon */}
            <div className="form-group">
              <label>Investment Horizon *</label>
              <div className="radio-group">
                <label>
                  <input 
                    type="radio" 
                    name="investmentHorizon" 
                    value="short"
                    checked={formData.investmentHorizon === 'short'}
                    onChange={handleChange}
                  />
                  Short (1-2 years)
                </label>
                <label>
                  <input 
                    type="radio" 
                    name="investmentHorizon" 
                    value="medium"
                    checked={formData.investmentHorizon === 'medium'}
                    onChange={handleChange}
                  />
                  Medium (3-5 years)
                </label>
                <label>
                  <input 
                    type="radio" 
                    name="investmentHorizon" 
                    value="long"
                    checked={formData.investmentHorizon === 'long'}
                    onChange={handleChange}
                  />
                  Long (5+ years)
                </label>
              </div>
            </div>

            {/* Monthly Investment Capacity */}
            <div className="form-group">
              <label>Monthly Investment Capacity (PKR) *</label>
              <input 
                type="number" 
                name="monthlyCapacity"
                value={formData.monthlyCapacity}
                onChange={handleChange}
                placeholder="Enter amount (minimum 1000)"
                min="1000"
              />
            </div>

            {/* Liquidity Preference */}
            <div className="form-group">
              <label>Liquidity Preference *</label>
              <div className="radio-group">
                <label>
                  <input 
                    type="radio" 
                    name="liquidityPreference" 
                    value="easy"
                    checked={formData.liquidityPreference === 'easy'}
                    onChange={handleChange}
                  />
                  Need quick access to funds
                </label>
                <label>
                  <input 
                    type="radio" 
                    name="liquidityPreference" 
                    value="moderate"
                    checked={formData.liquidityPreference === 'moderate'}
                    onChange={handleChange}
                  />
                  Some flexibility is fine
                </label>
                <label>
                  <input 
                    type="radio" 
                    name="liquidityPreference" 
                    value="locked"
                    checked={formData.liquidityPreference === 'locked'}
                    onChange={handleChange}
                  />
                  Can lock funds for better returns
                </label>
              </div>
            </div>

            {/* Investment Goal */}
            <div className="form-group">
              <label>Primary Investment Goal *</label>
              <select 
                name="investmentGoal"
                value={formData.investmentGoal}
                onChange={handleChange}
              >
                <option value="">Select a goal</option>
                <option value="wealth">Wealth Building</option>
                <option value="retirement">Retirement Planning</option>
                <option value="emergency">Emergency Fund</option>
                <option value="purchase">Specific Purchase</option>
              </select>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Save Profile & Get Recommendations
              </button>
            </div>
          </form>

          {profile && (
            <div className="profile-summary">
              <h2>Current Profile Summary</h2>
              <div className="summary-grid">
                <div className="summary-item">
                  <strong>Risk Tolerance:</strong>
                  <span className="capitalize">{profile.riskTolerance}</span>
                </div>
                <div className="summary-item">
                  <strong>Investment Horizon:</strong>
                  <span className="capitalize">{profile.investmentHorizon}-term</span>
                </div>
                <div className="summary-item">
                  <strong>Monthly Capacity:</strong>
                  <span>PKR {profile.monthlyCapacity.toLocaleString()}</span>
                </div>
                <div className="summary-item">
                  <strong>Liquidity:</strong>
                  <span className="capitalize">{profile.liquidityPreference}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
