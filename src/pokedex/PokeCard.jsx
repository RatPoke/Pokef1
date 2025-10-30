import React from 'react'
export default function PokeCard({p,owned}){
  return (
    <div className={"card " + (p.rarity==='legendary'?'rarity-legendary':p.rarity==='epic'?'rarity-epic':p.rarity==='rare'?'rarity-rare':'')}>
      <img src={p.icon||'/placeholder.png'} alt={p.name} />
      <div style={{flex:1}}>
        <strong>{p.name}</strong>
        <div className="small">Raridade: {p.rarity}</div>
        <div className="small">{owned ? 'Obtido x'+(owned.dupes+1) : 'Não obtido'}</div>
      </div>
    </div>
  )
}