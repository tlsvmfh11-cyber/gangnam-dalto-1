import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

const FloatingCallButton = () => {
  const handleCall = () => {
    window.location.href = 'tel:01023033778';
  };

  return (
    <motion.button
      onClick={handleCall}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="
        md:hidden fixed bottom-0 left-0 right-0 z-[1000]
        bg-gradient-to-r from-purple-700 via-purple-600 to-purple-700
        text-white font-bold text-lg
        h-16 w-full
        flex items-center justify-center gap-3
        shadow-[0_-4px_20px_rgba(168,85,247,0.5)]
        hover:from-purple-600 hover:via-purple-500 hover:to-purple-600
        active:scale-[0.98]
        transition-all duration-300
        pb-safe
      "
      aria-label="전화 상담 연결"
    >
      <Phone className="w-6 h-6 animate-pulse" />
      <span className="glow-silver">예약 문의</span>
    </motion.button>
  );
};

export default FloatingCallButton;
