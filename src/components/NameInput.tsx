import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface NameInputProps {
  onSubmit: (name: string) => void;
}

const NameInput: React.FC<NameInputProps> = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto mt-12"
    >
      <div className="relative">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('enterName')}
          className="w-full px-6 py-4 bg-muted/30 border border-gold/20 rounded-2xl font-body text-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/60 focus:box-glow-gold transition-all duration-300"
          autoFocus
        />
        
        <motion.button
          type="submit"
          whileHover={{ scale: 1.1, x: 5 }}
          whileTap={{ scale: 0.95 }}
          disabled={!name.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-gradient-to-r from-gold to-gold-glow rounded-xl text-background disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
        >
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center mt-4 font-body text-sm text-muted-foreground"
      >
        {t('discover')} ✨
      </motion.p>
    </motion.form>
  );
};

export default NameInput;