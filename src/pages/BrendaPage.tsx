import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Star, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import SnowFall from '../components/SnowFall';
import LanguageSelector from '../components/LanguageSelector';

const BrendaPage: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    // Play emotional Christmas music
    const playMusic = () => {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Create a beautiful chord progression
      const playChord = (frequencies: number[], delay: number) => {
        frequencies.forEach((freq, i) => {
          const osc = audioContext.createOscillator();
          const gain = audioContext.createGain();
          
          osc.connect(gain);
          gain.connect(audioContext.destination);
          
          osc.frequency.value = freq;
          osc.type = 'sine';
          
          const startTime = audioContext.currentTime + delay;
          gain.gain.setValueAtTime(0.03, startTime);
          gain.gain.exponentialRampToValueAtTime(0.001, startTime + 4);
          
          osc.start(startTime);
          osc.stop(startTime + 4);
        });
      };

      // Play a gentle chord progression
      playChord([261.63, 329.63, 392.0], 0);
      playChord([293.66, 349.23, 440.0], 1.5);
      playChord([329.63, 392.0, 493.88], 3);
    };

    playMusic();
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <SnowFall />
      <LanguageSelector />

      {/* Special ambient effects for Brenda */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Multiple heart glows */}
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-heart-glow/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.3, 0.15]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/3 w-[600px] h-[600px] bg-romantic-pink/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            opacity: [0.1, 0.25, 0.1]
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl"
        />
      </div>

      {/* Back button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        onClick={() => navigate('/')}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 glass-card rounded-full text-foreground hover:box-glow-gold transition-all duration-300"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="font-body text-sm">{t('backToHome')}</span>
      </motion.button>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="relative z-10 min-h-screen flex flex-col items-center justify-center py-20 px-6"
      >
        {/* Floating hearts around the page */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="fixed pointer-events-none"
            style={{
              top: `${15 + (i * 10)}%`,
              left: i % 2 === 0 ? `${5 + (i * 3)}%` : 'auto',
              right: i % 2 === 1 ? `${5 + (i * 3)}%` : 'auto',
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + i,
              delay: i * 0.5,
              repeat: Infinity,
            }}
          >
            <Heart className="w-6 h-6 text-heart-glow fill-heart-glow/50" />
          </motion.div>
        ))}

        {/* Title section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-center mb-12"
        >
          {/* Decorative sparkles */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="mb-4"
          >
            <Sparkles className="w-10 h-10 mx-auto text-gold animate-glow-pulse" />
          </motion.div>

          {/* Main title */}
          <h1 className="font-display text-5xl md:text-7xl font-semibold text-romantic-pink text-glow-romantic mb-4">
            {t('brendaTitle')}
          </h1>
          
          {/* Subtitle */}
          <motion.p
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="font-body text-2xl md:text-3xl text-gold italic"
          >
            {t('brendaSubtitle')}
          </motion.p>
        </motion.div>

        {/* Heart divider */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-12"
        >
          <Heart className="w-16 h-16 text-heart-glow fill-heart-glow animate-heart-beat" />
        </motion.div>

        {/* Message card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="w-full max-w-3xl"
        >
          <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden box-glow-romantic">
            {/* Background decorations */}
            <div className="absolute top-4 right-4 opacity-10">
              <Heart className="w-32 h-32 text-romantic-pink" />
            </div>
            <div className="absolute bottom-4 left-4 opacity-10">
              <Star className="w-24 h-24 text-gold" />
            </div>

            {/* Message text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="font-body text-lg md:text-xl leading-loose text-foreground whitespace-pre-line relative z-10"
            >
              {t('brendaMessage')}
            </motion.p>
          </div>
        </motion.div>

        {/* Bottom decorative elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex items-center justify-center gap-4 mt-12"
        >
          {['💫', '💝', '✨', '🌟', '💝', '💫'].map((emoji, i) => (
            <motion.span
              key={i}
              animate={{ 
                y: [0, -12, 0],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 3,
                delay: i * 0.15,
                repeat: Infinity
              }}
              className="text-3xl"
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>

        {/* Christmas greeting */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-16 font-display text-3xl md:text-4xl text-gold text-glow-gold text-center"
        >
          {t('merrychristmas')} 🎄
        </motion.p>
      </motion.div>
    </div>
  );
};

export default BrendaPage;