import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Sparkles } from 'lucide-react';

interface GenderSelectionProps {
  onSelect: (gender: 'fille' | 'garcon') => void;
}

const GenderSelection: React.FC<GenderSelectionProps> = ({ onSelect }) => {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 flex flex-col items-center justify-center z-40 px-6"
    >
      {/* Ambient glow effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-christmas-red/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-center relative"
      >
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mb-8"
        >
          <Sparkles className="w-12 h-12 mx-auto text-gold animate-glow-pulse" />
        </motion.div>

        <h1 className="font-display text-5xl md:text-7xl font-semibold text-foreground mb-4 text-glow-gold">
          {t('youAre')}
        </h1>
        
        <p className="font-body text-xl text-muted-foreground mb-16 italic">
          {t('magicalChristmas')}
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <motion.button
            onClick={() => onSelect('fille')}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="group relative px-12 py-5 rounded-2xl font-display text-xl font-medium overflow-hidden"
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-romantic-pink/80 to-christmas-red-soft/80 transition-all duration-300 group-hover:from-romantic-pink group-hover:to-christmas-red" />
            
            {/* Glow effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 box-glow-romantic" />
            
            {/* Border */}
            <div className="absolute inset-0 rounded-2xl border border-romantic-pink/30 group-hover:border-romantic-pink/60 transition-colors duration-300" />
            
            {/* Text */}
            <span className="relative text-foreground tracking-wide">{t('girl')}</span>
          </motion.button>

          <motion.button
            onClick={() => onSelect('garcon')}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="group relative px-12 py-5 rounded-2xl font-display text-xl font-medium overflow-hidden"
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-gold/80 to-primary/60 transition-all duration-300 group-hover:from-gold group-hover:to-gold-glow" />
            
            {/* Glow effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 box-glow-gold" />
            
            {/* Border */}
            <div className="absolute inset-0 rounded-2xl border border-gold/30 group-hover:border-gold/60 transition-colors duration-300" />
            
            {/* Text */}
            <span className="relative text-background tracking-wide">{t('boy')}</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default GenderSelection;