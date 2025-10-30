export function exportToShowdown(team){
  const lines = team.map(p => {
    const header = `${p.species}${p.item ? " @ " + p.item : ""}${p.level ? " \n" : ""}`;
    const ability = p.ability ? `Ability: ${p.ability}` : null;
    const evs = p.evs ? `EVs: ${formatEVs(p.evs)}` : null;
    const nature = p.nature ? `${p.nature} Nature` : null;
    const moves = (p.moves || []).map(m => `- ${m}`).join("\n");
    return [header, ability, evs, nature, moves].filter(Boolean).join("\n");
  });
  return lines.join("\n\n");
}

function formatEVs(evs){
  return Object.entries(evs || {}).map(([k,v]) => `${v} ${k.toUpperCase()}`).join(" / ");
}

export async function copyTeamToClipboard(team){
  const text = exportToShowdown(team);
  await navigator.clipboard.writeText(text);
  return text;
}
