INTEGRAÇÃO - POKEF1 PATCH
========================

Arquivos incluídos neste patch (coloque-os nas pastas correspondentes do seu repositório):
- src/pages/Pokedex.jsx
- src/utils/stamina.js
- src/utils/musicManager.js
- src/utils/showdownExport.js
- src/features/dailyRewards.js
- src/features/eventGacha.js
- src/styles/pokef1-theme.css
- public/events.json
- public/collection.json

Instruções rápidas:
1) Copie os arquivos para o seu repositório (mantendo caminhos).
2) Adicione a rota /pokedex no seu router (React Router example):
   <Route path="/pokedex" element={<PokedexPage />} />
3) Importe e use musicManager.tryStart() no componente raiz (App/Launcher) dentro de useEffect.
   Ex: import music from './utils/musicManager'; useEffect(()=>{ music.tryStart(); }, []);
4) Para stamina, importe loadPlayer/consumeStamina e chame em componentes de treino.
5) Gacha: no componente Gacha, chame loadEvents() e use getActiveEvent(events) e rollGacha(active).
6) Exporte time para Showdown com copyTeamToClipboard(team).
7) Ajuste paths dos assets (music, sprites) em public/ (track1.mp3, sprites/..., etc).
8) Teste local: npm run dev (Vite) e abra http://localhost:3000/pokedex

Observações sobre autoplay de áudio:
- Navegadores modernos normalmente bloqueiam autoplay com som. O patch tenta iniciar automaticamente (enabled=true por padrão),
  mas, se bloqueado, mostre um botão "Habilitar música" em UI para o usuário dar o gesto necessário.

Se quiser, eu posso:
- Gerar também um patch .diff pronto para aplicar via git.
- Incluir exemplos de componentes (Gacha UI, Train UI) prontos para colar.
