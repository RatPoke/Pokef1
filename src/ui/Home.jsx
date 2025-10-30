import React from 'react'
import GachaArea from '../gacha/GachaArea'
import Pokedex from '../pokedex/Pokedex'
import MusicPlayer from './MusicPlayer'

export default function Home({pokes,gachas,collection,coins,setCoins,onGain}){
  return (
    <div>
      <header>
        <h1>Monster Pet</h1>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <div className="small">Coins: <strong>{coins}</strong></div>
          <MusicPlayer />
        </div>
      </header>
      <div className="main">
        <div className="left col">
          <GachaArea gachas={gachas} onGain={onGain} coins={coins} setCoins={setCoins} />
        </div>
        <div className="right col">
          <Pokedex pokes={pokes} collection={collection} />
        </div>
      </div>
    </div>
  )
}