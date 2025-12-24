import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Sparkles } from 'lucide-react';

interface MessageDisplayProps {
  message: string;
  name: string;
  isRomantic?: boolean;
}

const MessageDisplay: React.FC<MessageDisplayProps> = ({ message, name, isRomantic = true }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-2xl mx-auto px-4"
    >
      {/* Decorative icon */}
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="flex justify-center mb-6"
      >
        {isRomantic ? (
          <Heart className="w-10 h-10 text-romantic-pink fill-romantic-pink/50" />
        ) : (
          <Star className="w-10 h-10 text-gold fill-gold/50" />
        )}
      </motion.div>

      {/* Name greeting */}
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className={`font-display text-3xl md:text-4xl text-center mb-8 ${
          isRomantic ? 'text-romantic-pink text-glow-romantic' : 'text-gold text-glow-gold'
        }`}
      >
        {name} ✨
      </motion.h2>

      {/* Message card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className={`glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden ${
          isRomantic ? 'box-glow-romantic' : 'box-glow-gold'
        }`}
      >
        {/* Background decoration */}
        <div className="absolute top-4 right-4 opacity-20">
          <Sparkles className={`w-16 h-16 ${isRomantic ? 'text-romantic-pink' : 'text-gold'}`} />
        </div>

        {/* Message text */}
        <p className="font-body text-lg md:text-xl leading-relaxed text-foreground whitespace-pre-line relative z-10">
          {message}
        </p>
      </motion.div>

      {/* Floating hearts/stars decoration */}
      <div className="flex justify-center gap-4 mt-8">
        {[...Array(5)].map((_, i) => (
          <motion.span
            key={i}
            animate={{ 
              y: [0, -10, 0],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 2,
              delay: i * 0.2,
              repeat: Infinity
            }}
            className={`text-2xl ${isRomantic ? 'text-romantic-pink' : 'text-gold'}`}
          >
            {isRomantic ? '💝' : '⭐'}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

export default MessageDisplay;