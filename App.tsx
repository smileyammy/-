
import React, { useState, useCallback } from 'react';
import { Snowfall } from './components/Snowfall';
import { GachaMachine } from './components/GachaMachine';
import { StickerResult } from './components/StickerResult';
import { GachaState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<GachaState>(GachaState.IDLE);

  const handleSpin = useCallback(() => {
    if (state !== GachaState.IDLE) return;

    setState(GachaState.SPINNING);
    
    // Simulate spinning duration
    setTimeout(() => {
      setState(GachaState.REVEALING);
      
      // Simulate showing the result after a small delay
      setTimeout(() => {
        setState(GachaState.FINISHED);
      }, 1000);
    }, 2000);
  }, [state]);

  const reset = () => setState(GachaState.IDLE);

  return (
    <div className="h-screen w-screen relative flex flex-col items-center justify-between px-6 py-10 overflow-hidden bg-gradient-to-b from-[#0d2c1e] to-[#1a4d36] selection:bg-red-500/30">
      {/* Background Effects */}
      <Snowfall />
      
      {/* Header Section - More compact for mobile viewports */}
      <div className="z-20 text-center flex-shrink-0">
        <h1 className="text-5xl md:text-8xl font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] tracking-tighter mb-2 animate-bounce flex flex-wrap justify-center gap-1">
          <span className="text-red-500">聖</span>
          <span className="text-green-500">誕</span>
          <span className="text-white">節</span>
          <span className="text-yellow-500">快</span>
          <span className="text-red-500">樂</span>
        </h1>
        <div className="inline-block bg-white/10 backdrop-blur-md px-5 py-1.5 rounded-full border border-white/20 shadow-lg">
          <p className="text-yellow-300 font-bold text-sm md:text-xl animate-pulse">
            ✨ 官方限定貼圖限時免費抽 ✨
          </p>
        </div>
      </div>

      {/* Main Interactive Section - Takes remaining space */}
      <div className="z-20 flex-grow flex items-center justify-center w-full">
        <div className="transform scale-90 md:scale-100">
          <GachaMachine state={state} onSpin={handleSpin} />
        </div>
      </div>

      {/* Footer Info - Compact styling */}
      <div className="z-20 text-center max-w-[280px] md:max-w-md flex-shrink-0">
        <div className="bg-black/20 backdrop-blur-sm p-3 rounded-2xl border border-white/10 shadow-xl">
          <h3 className="text-white/90 font-bold text-xs mb-1 uppercase tracking-widest">活動說明</h3>
          <p className="text-white/70 text-[10px] md:text-xs leading-tight">
            點擊扭蛋機，即有機會獲得「隨機官方貼圖」。
            本活動僅供聖誕節趣味互動體驗使用，祝您有個溫馨又驚喜的假期！
          </p>
        </div>
      </div>

      {/* Result Modal */}
      {state === GachaState.FINISHED && (
        <StickerResult onClose={reset} />
      )}

      {/* Decorative Ornaments - Pushed to corners */}
      <div className="fixed -bottom-4 -right-4 text-6xl md:text-9xl opacity-20 pointer-events-none -rotate-12">🎅</div>
      <div className="fixed -bottom-4 -left-4 text-6xl md:text-9xl opacity-20 pointer-events-none rotate-12">🦌</div>
      <div className="fixed top-6 right-6 text-3xl md:text-6xl opacity-20 pointer-events-none animate-spin-slow">⭐</div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
