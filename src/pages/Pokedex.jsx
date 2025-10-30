import React, { useState, useEffect } from "react";

const RARITIES = ["all", "common", "rare", "epic", "legendary"];

export default function PokedexPage(){
  const [pokemons, setPokemons] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(()=> {
    const saved = localStorage.getItem("pokef1_collection");
    if(saved){
      setPokemons(JSON.parse(saved));
      return;
    }
    fetch("/collection.json")
      .then(r => r.ok ? r.json() : [])
      .then(data => setPokemons(data))
      .catch(()=> setPokemons([]));
  }, []);

  const filtered = pokemons
    .filter(p => filter === "all" ? true : p.rarity === filter)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="col left" style={{padding:18}}>
      <header style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <h2 style={{margin:0}}>Pokédex</h2>
        <div style={{display:"flex", gap:8}}>
          {RARITIES.map(r => (
            <button key={r} onClick={()=>setFilter(r)} style={{opacity: filter===r?1:0.6}}>
              {r}
            </button>
          ))}
        </div>
      </header>

      <div style={{marginTop:12, display:'flex', gap:8, alignItems:'center'}}>
        <input placeholder="Buscar..." value={search} onChange={e=>setSearch(e.target.value)} style={{flex:1, padding:8, borderRadius:8, border:'1px solid rgba(255,255,255,0.06)', background:'transparent', color:'inherit'}} />
        <div className="small-muted" style={{minWidth:120, textAlign:'right'}}>{filtered.length} encontrados</div>
      </div>

      <div className="pokedex-grid" style={{marginTop:12}}>
        {filtered.map(p => (
          <div className={`card rarity-${p.rarity}`} key={p.id} title={p.name}>
            <img src={p.sprite || "/placeholder.png"} alt={p.name}/>
            <div>
              <div style={{fontWeight:700}}>{p.name}</div>
              <div className="small-muted" style={{textTransform:'capitalize'}}>{p.rarity}</div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="small-muted">Nenhum Pokémon encontrado.</div>}
      </div>
    </div>
  );
}
