import React from 'react';
import { motion } from 'framer-motion';
import { Snowflake, Heart, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const AlreadyUsed: React.FC = () => {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen flex flex-col items-center justify-center px-6"
    >
      {/* Ambient effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] bg-christmas-red/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-center relative z-10"
      >
        {/* Animated icons */}
        <div className="flex justify-center gap-6 mb-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <Snowflake className="w-12 h-12 text-snow" />
          </motion.div>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart className="w-12 h-12 text-romantic-pink fill-romantic-pink/50" />
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <Snowflake className="w-12 h-12 text-snow" />
          </motion.div>
        </div>

        {/* Message */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="glass-card rounded-3xl p-10 md:p-14 box-glow-gold"
        >
          <p className="font-display text-2xl md:text-4xl text-foreground leading-relaxed">
            {t('alreadyUsed')}
          </p>
        </motion.div>

        {/* Decorative stars */}
        <div className="flex justify-center gap-8 mt-10">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                opacity: [0.3, 1, 0.3],
                y: [0, -8, 0]
              }}
              transition={{ 
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity
              }}
            >
              <Star className="w-6 h-6 text-gold fill-gold/50" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AlreadyUsed;