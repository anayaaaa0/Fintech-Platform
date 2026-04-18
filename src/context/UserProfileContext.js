import React, { createContext, useState, useContext } from 'react';

const UserProfileContext = createContext();

export function UserProfileProvider({ children }) {
  const [profile, setProfile] = useState(null);

  const updateProfile = (newProfile) => {
    setProfile(newProfile);
    localStorage.setItem('userProfile', JSON.stringify(newProfile));
  };

  const getRecommendations = (products) => {
    if (!profile) return [];

    // Map user preferences to allowed values
    const riskMap = {
      'conservative': ['low'],
      'moderate': ['low', 'medium'],
      'aggressive': ['low', 'medium', 'high']
    };

    const horizonMap = {
      'short': ['short'],
      'medium': ['short', 'medium'],
      'long': ['short', 'medium', 'long']
    };

    const liquidityMap = {
      'easy': ['easy'],
      'moderate': ['easy', 'moderate'],
      'locked': ['easy', 'moderate', 'locked']
    };

    // Filter products
    return products.filter(p =>
      p.minInvestment <= profile.monthlyCapacity &&
      riskMap[profile.riskTolerance].includes(p.riskLevel) &&
      horizonMap[profile.investmentHorizon].includes(p.timeHorizon) &&
      liquidityMap[profile.liquidityPreference].includes(p.liquidity)
    );
  };

  return (
    <UserProfileContext.Provider value={{
      profile,
      updateProfile,
      getRecommendations
    }}>
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  return useContext(UserProfileContext);
}
