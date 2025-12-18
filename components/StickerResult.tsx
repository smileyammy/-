
import React from 'react';
import { STICKER_DATA } from '../constants';

interface StickerResultProps {
  onClose: () => void;
}

export const StickerResult: React.FC<StickerResultProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl animate-in zoom-in duration-300">
        
        {/* Festive Header */}
        <div className="bg-red-600 p-6 text-center text-white relative">
          <div className="text-4xl absolute -top-4 -left-4 rotate-12">🎉</div>
          <div className="text-4xl absolute -top-4 -right-4 -rotate-12">🎊</div>
          <h2 className="text-2xl font-black mb-1">恭喜獲得！</h2>
          <p className="text-sm opacity-90">{STICKER_DATA.name}</p>
        </div>

        {/* Sticker Preview */}
        <div className="p-8 flex flex-col items-center">
          <div className="relative group">
             <div className="absolute inset-0 bg-yellow-400 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
             <img 
              src={STICKER_DATA.imageUrl} 
              alt={STICKER_DATA.name}
              className="w-48 h-48 relative z-10 transform hover:scale-110 transition-transform duration-500 drop-shadow-2xl"
            />
          </div>
          
          <div className="mt-8 text-center bg-gray-50 p-4 rounded-2xl border-2 border-dashed border-red-200">
            <p className="text-gray-700 text-sm leading-relaxed">
              {STICKER_DATA.description}
            </p>
          </div>

          <div className="mt-8 flex flex-col w-full gap-3">
            <a
              href={STICKER_DATA.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#06C755] hover:bg-[#05b14c] text-white text-xl font-black py-4 rounded-2xl text-center shadow-lg transform active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>免費下載貼圖</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14V9h2v7h-2zm0-9V5h2v2h-2z"/></svg>
            </a>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="bg-green-700 py-3 text-center text-white text-xs font-bold tracking-widest">
          聖誕節大放送 ・ 限量領取
        </div>
      </div>
    </div>
  );
};
