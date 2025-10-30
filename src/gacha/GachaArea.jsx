import React, {useState} from 'react'
import RarityBadge from './RarityBadge'

export default function GachaArea({gachas,onGain,coins,setCoins}){
  const [log, setLog] = useState([])
  const [animating, setAnimating] = useState(false)
  const [result, setResult] = useState(null)

  function pull(g){
    if(animating) return
    if(coins < g.cost){ alert('Moedas insuficientes'); return }
    setCoins(c=>c-g.cost)
    setAnimating(true)
    setResult(null)
    setTimeout(()=>{
      const pool = g.pools
      const total = pool.reduce((s,p)=>s+p.rate,0)
      let r = Math.random() * total
      let chosenPool = pool[0]
      for(const p of pool){
        if(r <= p.rate){ chosenPool = p; break }
        r -= p.rate
      }
      const choices = chosenPool.pokes
      const poke = choices[Math.floor(Math.random()*choices.length)]
      setResult({id:poke, rarity:chosenPool.rarity})
      onGain(poke)
      setLog(l=>[`${g.name}: ${poke} (${chosenPool.rarity})`, ...l].slice(0,20))
      setAnimating(false)
    }, 1400)
  }

  return (
    <div>
      <h2>Gacha</h2>
      <div className="gacha-area">
        {gachas.map(g=> (
          <div className="gacha-card" key={g.id}>
            <div>
              <strong>{g.name}</strong>
              <div className="small">Custo: {g.cost}</div>
            </div>
            <div style={{display:'flex',gap:8,alignItems:'center'}}>
              <button onClick={()=>pull(g)}>Pull x1</button>
            </div>
          </div>
        ))}
        <div style={{height:160}} className="center">
          <div className={"pokeball " + (animating ? 'spin' : '')}>
            <div className="top"></div>
            <div className="bottom"></div>
            <div className="center"></div>
          </div>
        </div>
        {result && (
          <div style={{marginTop:8}} className={"card " + (result.rarity==='legendary' ? 'rarity-legendary' : result.rarity==='epic' ? 'rarity-epic' : 'rarity-rare')}>
            Resultado: <strong style={{marginLeft:8}}>{result.id}</strong> <RarityBadge rarity={result.rarity} />
          </div>
        )}
        <div className="log small muted">
          <h4>Log</h4>
          <div className="log">
            {log.map((l,i)=> <div key={i}>{l}</div>)}
          </div>
        </div>
      </div>
    </div>
  )
}