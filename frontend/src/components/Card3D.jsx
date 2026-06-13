import React, { useRef } from 'react';
import gsap from 'gsap';

export default function Card3D({ children, className }) {
  const containerRef = useRef(null);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current || !cardRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2);
    const y = (e.clientY - top - height / 2) / (height / 2);
    
    // Smooth 3D rotation with GSAP
    gsap.to(cardRef.current, {
      rotateY: x * 12,
      rotateX: -y * 12,
      transformPerspective: 1000,
      ease: "power2.out",
      duration: 0.4,
      overwrite: "auto"
    });
  };

  const handleMouseEnter = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      scale: 1.025,
      boxShadow: "0 20px 25px -5px rgba(15, 23, 42, 0.12), 0 8px 10px -6px rgba(15, 23, 42, 0.12)",
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto"
    });
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`card-3d-container ${className || ''}`}
    >
      <div 
        ref={cardRef}
        className="card-3d-body"
        style={{ transformStyle: 'preserve-3d', height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        {children}
      </div>
    </div>
  );
}
