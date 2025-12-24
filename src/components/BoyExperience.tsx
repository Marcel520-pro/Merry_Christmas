import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Sparkles, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import NameInput from './NameInput';
import MessageDisplay from './MessageDisplay';

const BoyExperience: React.FC = () => {
  const { t } = useLanguage();
  const [showMessage, setShowMessage] = useState(false);
  const [name, setName] = useState('');

  const handleNameSubmit = (submittedName: string) => {
    setName(submittedName);
    setShowMessage(true);
    // Play ambient music
    playMusic();
  };

  const playMusic = () => {
    // Create audio context for ambient lo-fi music
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Create a simple ambient tone
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 220;
    oscillator.type = 'sine';
    gainNode.gain.value = 0.05;
    
    oscillator.start();
    
    // Fade out after 3 seconds
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 3);
    setTimeout(() => oscillator.stop(), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen flex flex-col items-center justify-center py-20 px-6"
    >
      {/* Ambient glow effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-gold/8 rounded-full blur-3xl" />
      </div>

      {!showMessage ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center relative z-10"
        >
          {/* Icon */}
          <motion.div
            animate={{ 
              rotate: [0, 5, -5, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="mb-8"
          >
            <div className="relative inline-block">
              <Star className="w-20 h-20 text-gold animate-glow-pulse" />
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-2 -right-2"
              >
                <Sparkles className="w-8 h-8 text-gold-glow" />
              </motion.div>
            </div>
          </motion.div>

          {/* Title */}
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-gold text-glow-gold mb-4">
            {t('merrychristmas')}
          </h1>

          {/* Subtitle */}
          <motion.div
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <Users className="w-5 h-5 text-muted-foreground" />
            <p className="font-body text-xl text-muted-foreground italic">
              Brotherhood & Respect
            </p>
          </motion.div>

          {/* Name input */}
          <NameInput onSubmit={handleNameSubmit} />

          {/* Decorative elements */}
          <div className="flex justify-center gap-6 mt-12">
            {['🎄', '⭐', '🎁', '⭐', '🎄'].map((emoji, i) => (
              <motion.span
                key={i}
                animate={{ 
                  y: [0, -8, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 3,
                  delay: i * 0.3,
                  repeat: Infinity
                }}
                className="text-3xl"
              >
                {emoji}
              </motion.span>
            ))}
          </div>
        </motion.div>
      ) : (
        <MessageDisplay 
          name={name} 
          message={t('boyMessage')} 
          isRomantic={false}
        />
      )}
    </motion.div>
  );
};

export default BoyExperience;