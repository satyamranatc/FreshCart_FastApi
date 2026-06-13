import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FOOD_EMOJIS = ['🍎', '🥦', '🥛', '🍞', '🍪', '🥩', '🥑', '🥕', '🍌', '🍊', '🍉', '🥨', '🍩', '🍒', '🥬'];

export default function MouseFollower() {
  const [trail, setTrail] = useState([]);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Calculate distance from last trailing bubble
      const distance = Math.hypot(e.clientX - lastPos.current.x, e.clientY - lastPos.current.y);
      
      // Emit a new food bubble only after moving 50 pixels
      if (distance < 50) return;

      lastPos.current = { x: e.clientX, y: e.clientY };

      const randomEmoji = FOOD_EMOJIS[Math.floor(Math.random() * FOOD_EMOJIS.length)];
      const uniqueId = Math.random().toString(36).substring(2, 9);
      
      const newBubble = {
        id: uniqueId,
        x: e.clientX,
        y: e.clientY,
        emoji: randomEmoji,
        rotation: Math.random() * 40 - 20, // tilt angle -20deg to 20deg
      };

      // Limit array size to avoid rendering congestion
      setTrail((prev) => [...prev.slice(-10), newBubble]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999, overflow: 'hidden' }}>
      <AnimatePresence>
        {trail.map((bubble) => (
          <motion.span
            key={bubble.id}
            initial={{ 
              opacity: 0.8, 
              scale: 0.5, 
              x: bubble.x - 12, 
              y: bubble.y - 12, 
              rotate: bubble.rotation 
            }}
            animate={{ 
              opacity: 0, 
              scale: 1.3, 
              y: bubble.y - 60 // Float upwards
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            onAnimationComplete={() => {
              // Housekeeping: remove old bubbles once complete
              setTrail((prev) => prev.filter((b) => b.id !== bubble.id));
            }}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              fontSize: '1.35rem',
              display: 'inline-block',
              lineHeight: 1,
            }}
          >
            {bubble.emoji}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
