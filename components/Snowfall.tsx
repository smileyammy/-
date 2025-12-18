
import React from 'react';
import { SNOWFLAKES } from '../constants';

export const Snowfall: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {SNOWFLAKES.map((s) => (
        <div
          key={s.id}
          className="snowflake"
          style={{
            left: s.left,
            animationDelay: s.delay,
            animationDuration: s.duration,
            fontSize: s.size,
            opacity: s.opacity
          }}
        >
          ❄
        </div>
      ))}
    </div>
  );
};
