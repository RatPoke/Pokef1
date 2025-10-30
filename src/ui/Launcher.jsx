import React from 'react'

export default function Launcher({onStart}){
  return (
    <div className="launcher">
      <div className="logo">Monster Pet</div>
      <div style={{maxWidth:520,padding:'0 18px'}}>
        <h2>Bem-vindo</h2>
        <p className="small-muted">Jogo offline — colecione criaturas, abra gachas e construa seu time. Sem login.</p>
      </div>
      <div style={{display:'flex',gap:12}}>
        <button onClick={onStart}>Começar</button>
      </div>
      <div className="small-muted" style={{marginTop:8}}>Versão offline • PWA pronta</div>
    </div>
  )
}