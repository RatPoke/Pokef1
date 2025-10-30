export async function loadEvents(){
  try{
    const r = await fetch("/events.json");
    return await r.json();
  }catch(e){
    console.warn("Events fetch failed, using fallback");
    return [];
  }
}

export function getActiveEvent(events, at = new Date()){
  for(const e of events){
    const start = new Date(e.start);
    const end = new Date(e.end);
    if(at >= start && at <= end) return e;
  }
  return events[0] || null;
}

export function rollGacha(event){
  if(!event) return null;
  const pool = [];
  event.pools.forEach(p => {
    const copies = Math.max(1, Math.round(p.weight));
    for(let i=0;i<copies;i++){
      pool.push(p);
    }
  });
  const choice = pool[Math.floor(Math.random()*pool.length)];
  const id = choice.ids[Math.floor(Math.random()*choice.ids.length)];
  return { id, rarity: choice.rarity, eventId: event.id };
}
