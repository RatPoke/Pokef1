import React from 'react'
export default function RarityBadge({rarity}){
  const map = { legendary: '🌟 Lendário', epic: '✨ Épico', rare: '🔵 Raro', common: '⚪ Comum' }
  return <span style={{marginLeft:8}}>{map[rarity]||rarity}</span>
}