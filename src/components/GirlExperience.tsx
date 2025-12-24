import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import GiftBox from './GiftBox';
import NameInput from './NameInput';
import MessageDisplay from './MessageDisplay';

interface GirlExperienceProps {
  onNavigateToBrenda: () => void;
}

const GirlExperience: React.FC<GirlExperienceProps> = ({ onNavigateToBrenda }) => {
  const { t } = useLanguage();
  const [giftOpened, setGiftOpened] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [name, setName] = useState('');
  const [personalMessage, setPersonalMessage] = useState('');

  const playMusic = () => {
    // Create audio context for soft Christmas piano
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Create a gentle piano-like tone
    const playNote = (freq: number, delay: number) => {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      
      osc.connect(gain);
      gain.connect(audioContext.destination);
      
      osc.frequency.value = freq;
      osc.type = 'sine';
      
      const startTime = audioContext.currentTime + delay;
      gain.gain.setValueAtTime(0.1, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 2);
      
      osc.start(startTime);
      osc.stop(startTime + 2);
    };

    // Play a simple melody
    const notes = [261.63, 329.63, 392.0, 523.25]; // C4, E4, G4, C5
    notes.forEach((note, i) => playNote(note, i * 0.5));
  };

  const handleOpenGift = () => {
    setGiftOpened(true);
    playMusic();
  };

  const handleNameSubmit = (submittedName: string) => {
    const normalizedName = submittedName.toLowerCase().trim();
    setName(submittedName);
    
    // Check for special names
    if (normalizedName === 'brenda') {
      // Redirect to Brenda's special page
      onNavigateToBrenda();
      return;
      return;
    } else if (normalizedName === 'laeticia') {
      setPersonalMessage(t('laeticiaMessage'));
    } else if (normalizedName === 'rihanna') {
      setPersonalMessage(t('rihannaMessage'));
    } else {
      setPersonalMessage(t('defaultGirlMessage'));
    }
    
    setShowMessage(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen flex flex-col items-center justify-center py-20 px-6"
    >
      {/* Ambient romantic glow effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-romantic-pink/8 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-christmas-red/5 rounded-full blur-3xl"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <AnimatePresence mode="wait">
        {!showMessage ? (
          <motion.div
            key="gift-phase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center relative z-10"
          >
            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl md:text-6xl font-semibold text-center mb-4"
            >
              <span className="text-romantic-pink text-glow-romantic">{t('merrychristmas')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-body text-xl text-muted-foreground italic mb-16"
            >
              ✨ {t('magicalChristmas')} ✨
            </motion.p>

            {/* Gift Box */}
            <GiftBox onOpen={handleOpenGift} isOpened={giftOpened} />

            {/* Name Input (appears after opening) */}
            <AnimatePresence>
              {giftOpened && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <NameInput onSubmit={handleNameSubmit} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Floating hearts decoration */}
            <div className="flex justify-center gap-4 mt-12">
              {['💝', '✨', '🎄', '✨', '💝'].map((emoji, i) => (
                <motion.span
                  key={i}
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    delay: i * 0.2,
                    repeat: Infinity
                  }}
                  className="text-2xl"
                >
                  {emoji}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="message-phase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 w-full"
          >
            <MessageDisplay 
              name={name} 
              message={personalMessage} 
              isRomantic={true}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default GirlExperience;