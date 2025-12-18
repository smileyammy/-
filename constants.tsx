
import React from 'react';

export const THEME = {
  primary: '#e63946', // Christmas Red
  secondary: '#1d3557', // Dark Blue
  accent: '#f1faee', // Snow White
  success: '#2a9d8f', // Forest Green
  gold: '#ffb703' // Golden Ornaments
};

export const STICKER_DATA = {
  id: 'bob-girl-2',
  name: '會說話的鮑伯頭女孩 全螢幕長輩風貼圖 2',
  imageUrl: 'https://stickershop.line-scdn.net/stickershop/v1/product/33190/LINEStorePC/main.png',
  description: '廣受好評的鮑伯頭女孩的長輩風有聲全螢幕貼圖第二彈！好用的溫馨問候語，以及易於閱讀的大字設計，搭配有聲語音超好用！',
  storeUrl: 'https://store.line.me/stickershop/product/33190/zh-Hant'
};

export const SNOWFLAKES = Array.from({ length: 50 }).map((_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 10}s`,
  duration: `${Math.random() * 5 + 5}s`,
  size: `${Math.random() * 1 + 0.5}rem`,
  opacity: Math.random() * 0.7 + 0.3
}));
