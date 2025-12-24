import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import SnowFall from '../components/SnowFall';
import LanguageSelector from '../components/LanguageSelector';
import GenderSelection from '../components/GenderSelection';
import GirlExperience from '../components/GirlExperience';
import BoyExperience from '../components/BoyExperience';
import AlreadyUsed from '../components/AlreadyUsed';

type Gender = 'fille' | 'garcon' | null;

const Index: React.FC = () => {
  const navigate = useNavigate();
  const [gender, setGender] = useState<Gender>(null);
  const [experienceUsed, setExperienceUsed] = useState(false);

  useEffect(() => {
    // Check if experience has been used
    const used = sessionStorage.getItem('christmas-experience-used');
    if (used === 'true') {
      setExperienceUsed(true);
    }

    // Check if gender was already selected
    const savedGender = sessionStorage.getItem('christmas-gender');
    if (savedGender === 'fille' || savedGender === 'garcon') {
      setGender(savedGender);
    }
  }, []);

  const handleGenderSelect = (selectedGender: 'fille' | 'garcon') => {
    setGender(selectedGender);
    sessionStorage.setItem('christmas-gender', selectedGender);
    sessionStorage.setItem('christmas-experience-used', 'true');
  };

  const handleNavigateToBrenda = () => {
    navigate('/brenda');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Snow falling effect */}
      <SnowFall />
      
      {/* Language selector */}
      <LanguageSelector />

      <AnimatePresence mode="wait">
        {experienceUsed && !gender ? (
          <AlreadyUsed key="already-used" />
        ) : !gender ? (
          <GenderSelection key="gender-selection" onSelect={handleGenderSelect} />
        ) : gender === 'fille' ? (
          <GirlExperience key="girl-experience" onNavigateToBrenda={handleNavigateToBrenda} />
        ) : (
          <BoyExperience key="boy-experience" />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;