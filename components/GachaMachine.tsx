
import React from 'react';
import { GachaState } from '../types';

interface GachaMachineProps {
  state: GachaState;
  onSpin: () => void;
}

export const GachaMachine: React.FC<GachaMachineProps> = ({ state, onSpin }) => {
  const isSpinning = state === GachaState.SPINNING;
  
  return (
    <div className="relative flex flex-col items-center">
      {/* Machine Body */}
      <div className={`w-64 h-80 bg-red-600 rounded-t-full border-8 border-yellow-500 relative shadow-2xl transition-all duration-300 ${isSpinning ? 'gacha-shake' : ''}`}>
        
        {/* Glass Dome */}
        <div className="absolute top-4 left-4 right-4 h-40 bg-blue-100/30 rounded-t-full border-4 border-yellow-500 overflow-hidden flex flex-wrap justify-center p-4 content-start">
          {/* Balls inside */}
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className={`w-8 h-8 rounded-full border-2 border-black/10 m-0.5 shadow-inner transform ${isSpinning ? 'animate-bounce' : ''}`}
              style={{
                backgroundColor: ['#ff4d4d', '#4dff4d', '#ffff4d', '#4d4dff', '#ff4dff'][i % 5],
                transitionDelay: `${i * 50}ms`
              }}
            />
          ))}
        </div>

        {/* Coin Slot & Handle */}
        <div className="absolute bottom-16 left-0 right-0 flex flex-col items-center">
          <div className="w-12 h-12 bg-gray-300 rounded-full border-4 border-gray-500 flex items-center justify-center mb-4">
            <div className={`w-1 h-8 bg-gray-600 rounded-full transition-transform duration-500 ${isSpinning ? 'rotate-180' : 'rotate-0'}`} />
          </div>
          
          <button
            onClick={onSpin}
            disabled={state !== GachaState.IDLE}
            className={`px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-red-900 font-black rounded-full shadow-lg transform active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-xl border-b-4 border-yellow-700`}
          >
            {isSpinning ? '旋轉中...' : '按我扭蛋'}
          </button>
        </div>

        {/* Output Slot */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-16 bg-gray-800 rounded-lg border-4 border-gray-600">
          {state === GachaState.REVEALING && (
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-16 bg-pink-400 rounded-full border-4 border-white shadow-xl animate-bounce flex items-center justify-center">
              <span className="text-white text-2xl font-bold">★</span>
            </div>
          )}
        </div>
      </div>

      {/* Stand */}
      <div className="w-72 h-8 bg-red-800 rounded-lg shadow-xl" />
      
      {/* Christmas Decoration */}
      <div className="absolute -top-10 -right-10 text-6xl animate-pulse">🎄</div>
      <div className="absolute -top-10 -left-10 text-6xl animate-pulse delay-75">🎁</div>
    </div>
  );
};
