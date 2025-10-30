const KEY = "pokef1_daily";

export function canClaimDaily(){
  const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
  const last = raw.lastClaim || 0;
  const now = Date.now();
  return (now - last) >= 24*60*60*1000;
}

export function claimDaily(){
  const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
  const now = Date.now();
  if((now - (raw.lastClaim || 0)) < 24*60*60*1000) return { ok:false };
  const reward = { coins: Math.floor(Math.random()*100) + 50, stamina: 5 };
  const playerRaw = JSON.parse(localStorage.getItem("pokef1_player") || "{}");
  const player = { ...playerRaw, coins: (playerRaw.coins||0) + reward.coins, stamina: Math.min((playerRaw.maxStamina||20), (playerRaw.stamina||0) + reward.stamina) };
  localStorage.setItem("pokef1_player", JSON.stringify(player));
  localStorage.setItem(KEY, JSON.stringify({ lastClaim: now }));
  return { ok:true, reward, player };
}
