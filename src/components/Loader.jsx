import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Lightweight top progress bar during initial paint so the portfolio renders
 * immediately for users and search crawlers without blocking hero content.
 */
export function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 550);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 right-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-electric-500 via-blue-400 to-indigoGlow-500 pointer-events-none"
          aria-hidden="true"
        />
      ) : null}
    </AnimatePresence>
  );
}
