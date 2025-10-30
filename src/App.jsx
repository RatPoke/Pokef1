import React, { useEffect, useState } from 'react'
import Launcher from './ui/Launcher'
import Home from './ui/Home'
import dataPokes from '../config/pokes.json'
import dataGachas from '../config/gachas.json'
import useAutosave from './autosave/useAutosave'

// 🆕 importações novas
import music from './utils/musicManager'
import { loadPlayer, savePlayer, consumeStamina } from './utils/stamina'
import { canClaimDaily, claimDaily } from './features/dailyRewards'

export default function App(){
  const [screen, setScreen] = useState('launcher') // launcher -> home
  const [collection, setCollection] = useState({})
  const [coins, setCoins] = useState(1000)
  useAutosave({collection, coins})

  const [player, setPlayer] = useState(loadPlayer())

  useEffect(()=>{
	  const tick = setInterval(() => setPlayer(loadPlayer()), 1000)
	  return () => clearInterval(tick)
    const saved = localStorage.getItem('mp_offline_state_v1')
    if(saved){
      try{ 
        const s = JSON.parse(saved)
        if(s.collection) setCollection(s.collection)
        if(s.coins) setCoins(s.coins)
      } catch(e){}
    }

    music.tryStart()

    const interval = setInterval(()=>{
      const p = loadPlayer()
      setPlayer(p)
    }, 30000)
    return ()=> clearInterval(interval)
  },[])

  function onStart(){
    setScreen('home')
  }

  // 🆕 nova função: quando ganha um Pokémon (pelo gacha)
  function addToCollection(id){
    setCollection(prev=>{
      const copy = {...prev}
      const base = dataPokes.find(x=>x.id===id)
      if(!base) return prev

      // se o player já tem o Pokémon, o repetido aumenta IV
      if(copy[id]){
        const stats = ['hp','atk','def','spd']
        const stat = stats[Math.floor(Math.random()*stats.length)]
        copy[id].ivs = copy[id].ivs || {hp:0,atk:0,def:0,spd:0}
        copy[id].ivs[stat] = Math.min((copy[id].ivs[stat]||0)+1, 31)
        copy[id].dupes = (copy[id].dupes || 0) + 1
      } else {
        // novo Pokémon
        copy[id] = { 
          id,
          name: base.name, 
          ivs: {hp:0,atk:0,def:0,spd:0}, 
          level: 1, 
          dupes: 0 
        }
      }
      return copy
    })
  }

  // 🆕 usa stamina para upar Pokémon
  function trainPokemon(id){
    const res = consumeStamina(player, 2) // custo: 2 stamina por treino
    if(!res.ok){
      alert('Sem stamina suficiente!')
      return
    }

    const p = {...res.player}
    setPlayer(p)

    setCollection(prev=>{
      const copy = {...prev}
      if(copy[id]){
        const up = Math.random() < 0.8 // 80% de chance de ganhar 1 nível
        if(up){
          copy[id].level = (copy[id].level || 1) + 1
          // bônus pequeno de IV
          const stat = ['hp','atk','def','spd'][Math.floor(Math.random()*4)]
          copy[id].ivs[stat] = Math.min((copy[id].ivs[stat]||0)+1, 31)
        }
      }
      return copy
    })
  }

  function handleDailyReward(){
    if(!canClaimDaily()){
      alert('Você já pegou o prêmio diário. Volte amanhã!')
      return
    }
    const res = claimDaily()
    setPlayer(res.player)
    setCoins(res.player.coins)
    alert(`🎁 Você ganhou ${res.reward.coins} moedas e ${res.reward.stamina} de stamina!`)
  }
  function formatRemainingTime(player) {
	const regenMs = player.regenMinutesPerPoint * 60 * 1000;
	const elapsed = Date.now() - player.lastRegen;
	const remaining = regenMs - (elapsed % regenMs);
	const minutes = Math.floor(remaining / 60000);
	const seconds = Math.floor((remaining % 60000) / 1000);
	return `${minutes}m ${seconds}s`;
}

  return (
    <div className="app-root">
      {screen === 'launcher' ? (
        <Launcher onStart={onStart} />
      ) : (
        <Home
          pokes={dataPokes}
          gachas={dataGachas}
          collection={collection}
          coins={coins}
          setCoins={setCoins}
          onGain={addToCollection}
          onTrain={trainPokemon} 
        />
      )}

      {/* 🧩 painel de status rápido */}
	<div
	style={{
		position: 'fixed',
		bottom: 10,
		left: 10,
		background: 'rgba(0,0,0,0.4)',
		color: '#fff',
		padding: '6px 10px',
		borderRadius: 8,
		fontSize: 13,
		lineHeight: 1.4,
	}}
>
	💧 Stamina: {player.stamina}/{player.maxStamina}
	<br />
	{player.stamina < player.maxStamina ? (
		<span style={{ color: '#9ae6ff' }}>
			Próximo +1 em {formatRemainingTime(player)}
		</span>
	) : (
		<span style={{ color: '#66ff91' }}>Stamina cheia!</span>
	)}
	<br />
	💰 Coins: {coins}
	<button
		onClick={handleDailyReward}
		style={{ marginLeft: 10, padding: '3px 8px', fontSize: 12 }}
  >
		🎁 Diário
	</button>
</div>

  )
}
