import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface GiftBoxProps {
  onOpen: () => void;
  isOpened: boolean;
}

const GiftBox: React.FC<GiftBoxProps> = ({ onOpen, isOpened }) => {
  const { t } = useLanguage();
  const [isHovering, setIsHovering] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="flex flex-col items-center"
    >
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.button
            key="closed"
            onClick={onOpen}
            onHoverStart={() => setIsHovering(true)}
            onHoverEnd={() => setIsHovering(false)}
            className="relative cursor-pointer focus:outline-none"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            exit={{ scale: 1.5, opacity: 0, rotateY: 180 }}
          >
            {/* Glow effect behind the gift */}
            <motion.div
              animate={{
                scale: isHovering ? [1, 1.2, 1] : 1,
                opacity: isHovering ? [0.5, 0.8, 0.5] : 0.3,
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 -m-8 rounded-full bg-gold/30 blur-2xl"
            />

            {/* Gift box container */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                rotate: [-2, 2, -2]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              {/* Gift box */}
              <div className="relative w-48 h-48 md:w-64 md:h-64">
                {/* Box body */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-32 md:w-52 md:h-40 bg-gradient-to-br from-christmas-red to-christmas-red-soft rounded-lg box-glow-romantic">
                  {/* Vertical ribbon */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-full bg-gold" />
                  {/* Horizontal ribbon */}
                  <div className="absolute top-1/2 -translate-y-1/2 w-full h-8 bg-gold" />
                </div>

                {/* Box lid */}
                <motion.div
                  animate={{ rotate: isHovering ? [-5, 5, -5] : 0 }}
                  transition={{ duration: 0.5, repeat: isHovering ? Infinity : 0 }}
                  className="absolute bottom-28 md:bottom-36 left-1/2 -translate-x-1/2 w-44 h-10 md:w-56 md:h-12 bg-gradient-to-br from-christmas-red to-christmas-red-soft rounded-lg shadow-lg"
                  style={{ transformOrigin: 'bottom center' }}
                >
                  {/* Lid ribbon */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-full bg-gold" />
                </motion.div>

                {/* Bow */}
                <motion.div
                  animate={{ scale: isHovering ? [1, 1.1, 1] : 1 }}
                  transition={{ duration: 0.8, repeat: isHovering ? Infinity : 0 }}
                  className="absolute -top-2 left-1/2 -translate-x-1/2"
                >
                  <div className="relative">
                    <div className="absolute -left-6 top-2 w-10 h-8 bg-gold rounded-full rotate-[-30deg]" />
                    <div className="absolute -right-6 top-2 w-10 h-8 bg-gold rounded-full rotate-[30deg]" />
                    <div className="relative z-10 w-6 h-6 bg-gold-glow rounded-full" />
                  </div>
                </motion.div>

                {/* Sparkles */}
                <motion.div
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0.5, 1, 0.5],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0 }}
                  className="absolute -top-4 -right-4 text-gold"
                >
                  ✨
                </motion.div>
                <motion.div
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0.5, 1, 0.5],
                    rotate: [0, -180, -360]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="absolute -top-2 -left-6 text-gold"
                >
                  ✨
                </motion.div>
                <motion.div
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0.5, 1, 0.5],
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                  className="absolute top-10 -right-8 text-gold"
                >
                  ⭐
                </motion.div>
              </div>
            </motion.div>

            {/* Instruction text */}
            <motion.p
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-8 font-body text-lg text-muted-foreground italic text-center"
            >
              {t('openGift')}
            </motion.p>
          </motion.button>
        ) : (
          <motion.div
            key="opened"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="w-20 h-20 text-romantic-pink fill-romantic-pink animate-heart-beat" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default GiftBox;