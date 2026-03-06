import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DarkPageTransition = ({ children, location }) => {
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 40,
      scale: 0.95,
    },
    in: {
      opacity: 1,
      y: 0,
      scale: 1,
    },
    out: {
      opacity: 0,
      y: -40,
      scale: 1.05,
    },
  };

  const pageTransition = {
    type: 'tween',
    ease: [0.25, 0.46, 0.45, 0.94], // Custom cubic-bezier for smooth cinematic easing
    duration: 0.7,
  };

  return (
    <motion.div
      key={location.pathname}
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
};

export default DarkPageTransition;
