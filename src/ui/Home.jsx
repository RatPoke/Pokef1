import React from 'react'

export default function Home({ pokes, gachas, collection, coins, setCoins, onGain, onTrain }) {

  return (
    <div className="main">
      {/* Coluna esquerda: Pokedex / coleção */}
      <div className="col left">
        <h2 style={{marginTop:0}}>Sua Coleção</h2>
        <div className="pokedex-grid">
          {Object.keys(collection).length === 0 && (
            <div className="small-muted">Nenhum Pokémon ainda. Use o gacha!</div>
          )}

          {Object.values(collection).map(p => (
            <div key={p.id} className="card rarity-common">
              <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`} alt={p.name} />
              <div style={{flex:1}}>
                <div style={{fontWeight:700}}>{p.name}</div>
                <div className="small">Nível: {p.level || 1}</div>
                <div className="small">
                  IVs: 
                  <span style={{marginLeft:4}}>HP {p.ivs.hp}</span>, 
                  <span> ATK {p.ivs.atk}</span>, 
                  <span> DEF {p.ivs.def}</span>, 
                  <span> SPD {p.ivs.spd}</span>
                </div>
                <div className="small-muted">Repetidos: {p.dupes}</div>
              </div>
              {/* botão de treino */}
              <button 
                style={{fontSize:12, padding:'4px 8px'}}
                onClick={()=>onTrain(p.id)}
              >
                Treinar
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Coluna direita: Gacha */}
      <div className="col right">
        <h2 style={{marginTop:0}}>Gacha</h2>
        {gachas.map((gacha, i) => (
          <div key={i} className="gacha-card">
            <div>
              <div style={{fontWeight:700}}>{gacha.name}</div>
              <div className="small-muted">Custo: {gacha.cost} moedas</div>
            </div>
            <button 
              onClick={()=>{
                if(coins < gacha.cost) {
                  alert('Moedas insuficientes!')
                  return
                }
                setCoins(c => c - gacha.cost)
                const pool = [...gacha.pool]
                const rand = pool[Math.floor(Math.random() * pool.length)]
                onGain(rand)
              }}
            >
              Abrir
            </button>
          </div>
        ))}

        <div style={{marginTop:20}}>
          <div className="small-muted">
            💰 Moedas: {coins}
          </div>
        </div>
      </div>
    </div>
  )
}
