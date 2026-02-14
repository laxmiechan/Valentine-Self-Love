
import React, { useState, useCallback } from 'react';

interface AvoidButtonProps {
  label: string;
}

const AvoidButton: React.FC<AvoidButtonProps> = ({ label }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [moved, setMoved] = useState(false);

  const moveButton = useCallback(() => {
    // Generate a random position within a reasonable range
    const x = (Math.random() - 0.5) * 300;
    const y = (Math.random() - 0.5) * 300;
    setPosition({ x, y });
    setMoved(true);
  }, []);

  return (
    <button
      onMouseEnter={moveButton}
      onTouchStart={moveButton}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: moved ? 'transform 0.1s cubic-bezier(0.34, 1.56, 0.64, 1)' : 'none'
      }}
      className="px-6 py-3 border-2 border-rose-200 text-rose-400 rounded-full font-medium hover:bg-rose-50 transition-colors duration-300 pointer-events-auto"
    >
      {label}
    </button>
  );
};

export default AvoidButton;
