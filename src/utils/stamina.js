const KEY = "pokef1_player";

const DEFAULT = {
  coins: 0,
  stamina: 20,
  maxStamina: 100,
  lastRegen: Date.now(),
  regenMinutesPerPoint: 0.1
};

export function loadPlayer(){
  const raw = localStorage.getItem(KEY);
  if(!raw) {
    localStorage.setItem(KEY, JSON.stringify(DEFAULT));
    return {...DEFAULT};
  }
  const p = JSON.parse(raw);
  return applyRegen(p);
}

export function savePlayer(p){
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function applyRegen(player){
  const now = Date.now();
  const last = player.lastRegen || now;
  const elapsedMs = now - last;
  const perMs = player.regenMinutesPerPoint * 60 * 1000;
  const recovered = Math.floor(elapsedMs / perMs);
  if(recovered > 0){
    player.stamina = Math.min(player.maxStamina, (player.stamina || 0) + recovered);
    player.lastRegen = last + recovered * perMs;
    savePlayer(player);
  }
  return player;
}

export function consumeStamina(player, amount){
  player = applyRegen(player);
  if((player.stamina || 0) < amount) return { ok:false, player };
  player.stamina -= amount;
  savePlayer(player);
  return { ok:true, player };
}
