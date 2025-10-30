import React from 'react'
import PokeCard from './PokeCard'
export default function Pokedex({pokes,collection}){
  return (
    <div>
      <h2>Pokedex</h2>
      <div className="pokedex-grid">
        {pokes.map(p => <PokeCard key={p.id} p={p} owned={collection[p.id]} />)}
      </div>
    </div>
  )
}