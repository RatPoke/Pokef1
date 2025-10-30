import React, { useEffect, useState } from 'react'
import Launcher from './ui/Launcher'
import Home from './ui/Home'
import dataPokes from '../config/pokes.json'
import dataGachas from '../config/gachas.json'
import useAutosave from './autosave/useAutosave'

export default function App(){
  const [screen, setScreen] = useState('launcher') // launcher -> home
  const [collection, setCollection] = useState({})
  const [coins, setCoins] = useState(1000)
  useAutosave({collection, coins})

  useEffect(()=>{
    const saved = localStorage.getItem('mp_offline_state_v1')
    if(saved){
      try{ const s = JSON.parse(saved); if(s.collection) setCollection(s.collection); if(s.coins) setCoins(s.coins) } catch(e){}
    }
  },[])

  function onStart(){
    setScreen('home')
  }

  function addToCollection(id){
    setCollection(prev=>{
      const copy = {...prev}
      if(copy[id]){
        copy[id].dupes = (copy[id].dupes||0)+1
        const stats = ['hp','atk','def','spd']
        const stat = stats[Math.floor(Math.random()*stats.length)]
        copy[id].ivs = copy[id].ivs||{hp:0,atk:0,def:0,spd:0}
        copy[id].ivs[stat] = Math.min((copy[id].ivs[stat]||0)+1,31)
      } else {
        const p = dataPokes.find(x=>x.id===id)
        copy[id] = { id, name: p.name, ivs:{hp:0,atk:0,def:0,spd:0}, dupes:0 }
      }
      return copy
    })
  }

  return (
    <div className="app-root">
      {screen === 'launcher' ? <Launcher onStart={onStart} /> : (
        <Home
          pokes={dataPokes}
          gachas={dataGachas}
          collection={collection}
          coins={coins}
          setCoins={setCoins}
          onGain={addToCollection}
        />
      )}
    </div>
  )
}