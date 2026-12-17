// Gera as imagens do kit de mídia do ZaiZai (perfil, destaques, posts e stories).
// Uso, na raiz do repositório:  node midia/fonte/gerar.js
// Precisa do Playwright e da fonte Inter instalada. As imagens vão para midia/.
const fs = require('fs')
const os = require('os')
const path = require('path')
const { chromium } = require('playwright')
const { COLORS, TURMA, bot, ovo } = require('./marca')

const RAIZ = path.resolve(__dirname, '..', '..')
const SAIDA = path.join(RAIZ, 'midia')
const TELA = nome => 'file://' + path.join(RAIZ, 'telas', nome)
const SITE = 'zaizai.xunseen.com'

const CSS = `
* { box-sizing: border-box; margin: 0; }
html, body { background: transparent; }
body { font-family: Inter, sans-serif; color: #ececec; -webkit-font-smoothing: antialiased; font-feature-settings: "ss01", "cv11"; }
.c { position: relative; overflow: hidden; background: #000; isolation: isolate; }
.c.transp { background: transparent; }
.grid::before { content: ""; position: absolute; inset: 0; z-index: -1; background-image: linear-gradient(#ffffff0b 1px, transparent 1px), linear-gradient(90deg, #ffffff0b 1px, transparent 1px); background-size: 72px 72px; mask-image: radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 80%); }
.blob { position: absolute; z-index: -2; border-radius: 50%; filter: blur(120px); opacity: .34; }
.display { font-family: "Inter Display", Inter, sans-serif; font-weight: 600; letter-spacing: -.045em; line-height: 1.02; color: #f4f4f4; text-wrap: balance; }
.grad { background: linear-gradient(100deg, #4ade80, #4fb8a4 35%, #3b82f6 65%, #8b5cf6); -webkit-background-clip: text; background-clip: text; color: transparent; }
.muted { color: #9a9a9a; }
.tag { display: inline-flex; align-items: center; gap: 12px; padding: 12px 24px; border: 2px solid #2e2e2e; border-radius: 999px; color: #a8a8a8; font-size: 26px; font-weight: 500; }
.tag i { width: 12px; height: 12px; border-radius: 50%; background: #4ade80; box-shadow: 0 0 0 6px #4ade8022; }
.pill { display: inline-flex; padding: 14px 28px; border-radius: 999px; background: #fff; color: #000; font-weight: 600; font-size: 30px; }
.pill.ghost { background: transparent; color: #ececec; border: 2px solid #3a3a3a; }
.abs { position: absolute; }
.bot { overflow: visible; filter: drop-shadow(0 24px 30px #000b); }
.bot.flat { filter: none; }
.far { filter: blur(3px) brightness(.75); opacity: .8; }
.foot { position: absolute; left: 72px; right: 72px; bottom: 56px; display: flex; align-items: center; justify-content: space-between; color: #8a8a8a; font-size: 24px; font-weight: 500; }
.brand { display: flex; align-items: center; gap: 14px; color: #f0f0f0; font-weight: 600; font-size: 28px; letter-spacing: -.01em; }
.dots { display: flex; gap: 8px; } .dots b { width: 28px; height: 6px; border-radius: 4px; background: #333; } .dots b.on { background: #fff; }
.shot { border: 2px solid #ffffff26; border-radius: 28px; overflow: hidden; background: #111; box-shadow: 0 50px 120px #000d; }
.shot img { display: block; width: 100%; height: 100%; object-fit: cover; }
.phone { padding: 14px; border-radius: 64px; background: #0d0d0d; border: 2px solid #ffffff2e; box-shadow: 0 60px 140px #000e; }
.phone img { display: block; width: 100%; border-radius: 50px; }
.card { border: 2px solid #232323; border-radius: 36px; background: #0e0e0e; }
.kicker { color: #8a8a8a; font-size: 26px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; }
`

const blobs = (list) => list.map(([cor, x, y, s, o = .34]) =>
  `<div class="blob" style="background:${cor};left:${x}px;top:${y}px;width:${s}px;height:${s}px;opacity:${o}"></div>`).join('')

const logo = (size = 40, cor = '#fff') => bot('zai', cor, { size, mono: true, fundo: cor === '#000000' ? '#fff' : '#000' })

const rodape = (pagina, total) => `<div class="foot"><span class="brand">${logo(40)}ZaiZai</span>${
  pagina ? `<span class="dots">${Array.from({ length: total }, (_, i) => `<b class="${i + 1 === pagina ? 'on' : ''}"></b>`).join('')}</span>` : `<span>${SITE}</span>`}</div>`

// Bichinhos explodindo pelas bordas: [forma, cor, x, y, tamanho, giro, olhar, longe?]
const bando = list => list.map(([f, c, x, y, s, r = 0, look = [0, 0], far = false]) =>
  `<div class="abs" style="left:${x}px;top:${y}px">${bot(f, c, { size: s, rotate: r, look }).replace('class="bot"', `class="bot${far ? ' far' : ''}"`)}</div>`).join('')

/* ---------------- Peças ---------------- */
const P = {}

// Foto de perfil: a flor branca sobre preto, com um brilho colorido atrás
P['perfil/foto-perfil'] = [1080, 1080, `
<div class="c" style="width:1080px;height:1080px;display:grid;place-items:center">
  ${blobs([[COLORS.verde, 120, 160, 560, .5], [COLORS.violeta, 420, 380, 560, .45], [COLORS.rosa, 260, 520, 360, .3]])}
  ${bot('zai', '#ffffff', { size: 640, mono: true, look: [0, .2] })}
</div>`]

P['perfil/foto-perfil-alternativa'] = [1080, 1080, `
<div class="c" style="width:1080px;height:1080px;display:grid;place-items:center;background:#fff">
  ${bot('zai', '#000000', { size: 640, mono: true, fundo: '#fff', look: [0, .2] }).replace('class="bot"', 'class="bot flat"')}
</div>`]

// Capas dos destaques: bichinho no centro, área segura de círculo
const destaques = [
  ['produto', 'Produto', 'flower', COLORS.verde],
  ['agentes', 'Agentes', 'clover', COLORS.rosa],
  ['planos', 'Planos', 'square', COLORS.amarelo],
  ['dicas', 'Dicas', 'star', COLORS.violeta],
  ['contato', 'Contato', 'bean', COLORS.azul],
]
for (const [id, , forma, cor] of destaques) {
  P[`destaques/${id}`] = [1080, 1920, `
<div class="c" style="width:1080px;height:1920px;display:grid;place-items:center;background:#0b0b0b">
  ${blobs([[cor, 240, 660, 600, .28]])}
  ${bot(forma, cor, { size: 460 })}
</div>`]
}

// ---- Carrossel de lançamento: "Conheça o ZaiZai" (6 cards, 1080x1350) ----
const T = 6
P['posts/carrossel-lancamento/01-capa'] = [1080, 1350, `
<div class="c grid" style="width:1080px;height:1350px">
  ${blobs([[COLORS.verde, -160, 120, 620], [COLORS.violeta, 640, 0, 620], [COLORS.rosa, 300, 700, 460, .22]])}
  ${bando([
    ['flower', COLORS.verde, -70, 120, 210, -12, [1, .4]],
    ['clover', COLORS.rosa, 880, 70, 190, 14, [-1, .4]],
    ['star', COLORS.violeta, 40, 460, 120, 8, [1, 0], true],
    ['square', COLORS.amarelo, 900, 430, 160, -10, [-1, .2]],
    ['bean', COLORS.azul, -50, 820, 200, 12, [1, -.3]],
    ['round', COLORS.laranja, 870, 820, 170, -8, [-1, -.3], true],
    ['clover', COLORS.turquesa, 760, 1090, 130, 20, [-1, -1], true],
    ['flower', COLORS.perola, 120, 1080, 110, -16, [1, -1], true],
  ])}
  <div class="abs" style="left:0;right:0;top:250px;text-align:center">
    <div style="display:inline-block;margin-bottom:34px">${ovo(120, true)}</div>
    <div><span class="tag"><i></i>Já disponível</span></div>
    <h1 class="display" style="margin:36px auto 0;max-width:820px;font-size:112px">Sua empresa ganhou um <span class="grad">time</span> de agentes de IA.</h1>
    <p class="muted" style="margin-top:34px;font-size:34px">Arrasta pro lado para conhecer →</p>
  </div>
  ${rodape(1, T)}
</div>`]

P['posts/carrossel-lancamento/02-problema'] = [1080, 1350, `
<div class="c grid" style="width:1080px;height:1350px;padding:120px 80px">
  ${blobs([[COLORS.rosa, 600, -120, 520, .22]])}
  <div class="kicker">O problema</div>
  <h2 class="display" style="margin-top:28px;font-size:84px">Um chatbot responde.<br><span class="muted">Sua empresa precisa de quem execute.</span></h2>
  <div style="display:grid;gap:22px;margin-top:70px">
    ${[
      ['Cliente esperando resposta no WhatsApp', 'há 3 horas', '#fbbf24', '#2a2008'],
      ['Orçamento que ninguém cobrou', 'esquecido', '#ff8a98', '#2a0d12'],
      ['Horário de amanhã sem confirmar', 'pendente', '#fbbf24', '#2a2008'],
      ['Lead que esfriou no Instagram', 'perdido', '#ff8a98', '#2a0d12'],
    ].map(([t, s, c, b]) => `<div class="card" style="display:flex;justify-content:space-between;align-items:center;padding:34px 38px;font-size:34px;font-weight:600">${t}<span style="padding:8px 18px;border-radius:999px;font-size:24px;white-space:nowrap;margin-left:20px;color:${c};background:${b}">${s}</span></div>`).join('')}
  </div>
  <div class="abs" style="right:70px;bottom:150px">${bot('round', COLORS.laranja, { size: 120, look: [-1, -1] })}</div>
  ${rodape(2, T)}
</div>`]

P['posts/carrossel-lancamento/03-ovo'] = [1080, 1350, `
<div class="c grid" style="width:1080px;height:1350px;padding:120px 80px">
  ${blobs([[COLORS.turquesa, -200, 500, 700, .3]])}
  <div class="kicker">Como funciona</div>
  <h2 class="display" style="margin-top:28px;font-size:92px">Cada agente nasce de um ovo.</h2>
  <p class="muted" style="margin-top:26px;font-size:34px;line-height:1.45;max-width:820px">Diga qual é o trabalho: mensagens, agenda, vendas, pesquisa ou do seu jeito. Em um minuto ele está pronto.</p>
  <div class="shot abs" style="left:80px;right:-120px;top:620px;height:560px"><img src="${TELA('chocar.webp')}" style="object-position:left top"></div>
  ${rodape(3, T)}
</div>`]

P['posts/carrossel-lancamento/04-time'] = [1080, 1350, `
<div class="c grid" style="width:1080px;height:1350px;padding:120px 80px">
  ${blobs([[COLORS.rosa, 520, 520, 620, .3], [COLORS.verde, -200, 760, 480, .22]])}
  <div class="kicker">Trabalho em equipe</div>
  <h2 class="display" style="margin-top:28px;font-size:84px;max-width:560px">Um time que conversa entre si.</h2>
  <p class="muted" style="margin-top:26px;font-size:32px;line-height:1.45;max-width:470px">Peça à Lia quem ficou sem resposta e chame a <b style="color:${COLORS.rosa}">@Bia</b> para encaixar o horário. Na mesma conversa.</p>
  <div class="phone abs" style="right:70px;top:150px;width:420px"><img src="${TELA('chat-mobile.webp')}"></div>
  <div class="abs" style="left:90px;bottom:180px;display:flex;gap:18px;align-items:flex-end">
    ${bot('flower', COLORS.verde, { size: 150, look: [1, 0] })}${bot('clover', COLORS.rosa, { size: 120, look: [1, -.4] })}
  </div>
  ${rodape(4, T)}
</div>`]

const aprovacao = `
<div class="card" style="padding:40px;background:#121212;border-color:#2c2c2c;box-shadow:0 50px 120px #000c">
  <div style="display:flex;align-items:center;gap:18px">${bot('flower', COLORS.verde, { size: 64 })}<div><div style="font-size:30px;font-weight:600">Lia</div><div class="muted" style="font-size:24px">Rascunho para Carlos Souza · WhatsApp</div></div></div>
  <div style="margin-top:30px;padding:28px 32px;border-radius:26px;background:#1f1f1f;font-size:32px;line-height:1.45">Oi, Carlos! O clareamento fica R$ 890 em até 3x. Posso reservar quinta às 10h para você?</div>
  <div style="display:flex;gap:16px;margin-top:30px"><span class="pill">Aprovar e enviar</span><span class="pill ghost">Editar</span></div>
</div>`
P['posts/carrossel-lancamento/05-aprovacao'] = [1080, 1350, `
<div class="c grid" style="width:1080px;height:1350px;padding:120px 80px">
  ${blobs([[COLORS.verde, 300, 560, 640, .26]])}
  <div class="kicker">Segurança</div>
  <h2 class="display" style="margin-top:28px;font-size:92px">Nada acontece sem o seu OK.</h2>
  <p class="muted" style="margin-top:26px;font-size:34px;line-height:1.45;max-width:840px">O agente rascunha, propõe e espera. Você aprova com um toque, e tudo fica registrado.</p>
  <div class="abs" style="left:80px;right:80px;top:640px">${aprovacao}</div>
  ${rodape(5, T)}
</div>`]

P['posts/carrossel-lancamento/06-cta'] = [1080, 1350, `
<div class="c grid" style="width:1080px;height:1350px">
  ${blobs([[COLORS.verde, -150, 380, 560], [COLORS.violeta, 650, 300, 560], [COLORS.azul, 280, 760, 460, .22]])}
  <div class="abs" style="left:0;right:0;top:300px;text-align:center">
    <div style="display:flex;justify-content:center;align-items:flex-end;gap:22px">
      ${bot('flower', COLORS.verde, { size: 130, look: [.6, -.4] })}${bot('clover', COLORS.rosa, { size: 110, look: [.4, -.6] })}
      ${ovo(140, true)}
      ${bot('square', COLORS.amarelo, { size: 110, look: [-.4, -.6] })}${bot('star', COLORS.violeta, { size: 124, look: [-.6, -.4] })}
    </div>
    <h2 class="display" style="margin:64px auto 0;max-width:860px;font-size:104px">Choque o seu primeiro agente.</h2>
    <p class="muted" style="margin-top:30px;font-size:34px">Crie sua conta em</p>
    <div style="margin-top:22px"><span class="pill" style="font-size:40px;padding:20px 40px">${SITE}</span></div>
    <p class="muted" style="margin-top:30px;font-size:28px">Link na bio</p>
  </div>
  ${rodape(6, T)}
</div>`]

// ---- Posts avulsos (1080x1350) ----
P['posts/avulsos/conheca-a-turma'] = [1080, 1350, `
<div class="c grid" style="width:1080px;height:1350px;padding:110px 80px">
  ${blobs([[COLORS.violeta, 560, -140, 560, .26], [COLORS.verde, -220, 700, 560, .22]])}
  <div class="kicker">Conheça a turma</div>
  <h2 class="display" style="margin-top:26px;font-size:84px">Um agente para cada trabalho.</h2>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:80px">
    ${TURMA.map((b, i) => `<div class="card" style="display:grid;justify-items:center;gap:6px;padding:60px 16px 50px">
      ${bot(b.forma, b.cor, { size: 180, look: [[.6, .3], [0, .5], [-.6, .3], [.6, -.3], [0, -.5], [-.6, -.3]][i] })}
      <div style="margin-top:22px;font-size:36px;font-weight:600">${b.nome}</div><div class="muted" style="font-size:26px">${b.papel}</div></div>`).join('')}
  </div>
  ${rodape()}
</div>`]

P['posts/avulsos/computador-do-agente'] = [1080, 1350, `
<div class="c grid" style="width:1080px;height:1350px;padding:110px 80px">
  ${blobs([[COLORS.azul, 400, 600, 680, .3]])}
  <div class="kicker">Recurso</div>
  <h2 class="display" style="margin-top:26px;font-size:88px">Um computador só para cada agente.</h2>
  <p class="muted" style="margin-top:26px;font-size:33px;line-height:1.45;max-width:860px">Navegador próprio, com os logins do WhatsApp, Instagram e Google separados. Você acompanha tudo ao vivo.</p>
  <div class="shot abs" style="left:80px;right:-160px;top:680px;height:500px"><img src="${TELA('navegador.webp')}" style="object-position:left top"></div>
  <div class="abs" style="left:40px;top:640px">${bot('flower', COLORS.verde, { size: 140, rotate: -10, look: [1, .5] })}</div>
  ${rodape()}
</div>`]

P['posts/avulsos/frase-whatsapp'] = [1080, 1350, `
<div class="c grid" style="width:1080px;height:1350px">
  ${blobs([[COLORS.verde, -100, 200, 600, .36], [COLORS.azul, 600, 700, 560, .26]])}
  ${bando([['flower', COLORS.verde, 760, 120, 240, 12, [-1, .5]], ['clover', COLORS.rosa, -60, 980, 220, -14, [1, -.6]]])}
  <div class="abs" style="left:80px;right:80px;top:420px">
    <h2 class="display" style="font-size:120px">Seu WhatsApp respondido.<br><span class="grad">Com o seu OK.</span></h2>
    <p class="muted" style="margin-top:40px;font-size:36px;line-height:1.45;max-width:780px">A Lia lê as conversas, separa quem precisa de resposta e deixa os rascunhos prontos.</p>
  </div>
  ${rodape()}
</div>`]

// ---- Stories (1080x1920) ----
P['stories/01-novidade'] = [1080, 1920, `
<div class="c grid" style="width:1080px;height:1920px">
  ${blobs([[COLORS.verde, -150, 300, 640], [COLORS.violeta, 600, 200, 620], [COLORS.rosa, 250, 1100, 520, .24]])}
  ${bando([
    ['flower', COLORS.verde, -60, 260, 220, -12, [1, .4]], ['clover', COLORS.rosa, 860, 180, 200, 14, [-1, .4]],
    ['square', COLORS.amarelo, 880, 760, 170, -10, [-1, 0]], ['star', COLORS.violeta, -30, 820, 150, 10, [1, 0], true],
    ['bean', COLORS.azul, 40, 1420, 200, 12, [1, -.4]], ['round', COLORS.laranja, 840, 1380, 180, -8, [-1, -.4], true],
  ])}
  <div class="abs" style="left:0;right:0;top:560px;text-align:center">
    ${ovo(150, true)}
    <div style="margin-top:40px"><span class="tag"><i></i>Novo por aqui</span></div>
    <h1 class="display" style="margin:40px auto 0;max-width:820px;font-size:118px">Agentes de IA que <span class="grad">trabalham</span> pela sua empresa.</h1>
  </div>
  <div class="abs" style="left:0;right:0;bottom:300px;text-align:center"><span class="pill ghost" style="font-size:32px">Espaço para o link ↑</span></div>
  ${rodape()}
</div>`]

P['stories/02-enquete'] = [1080, 1920, `
<div class="c grid" style="width:1080px;height:1920px;padding:260px 90px">
  ${blobs([[COLORS.amarelo, 500, 900, 560, .22], [COLORS.rosa, -200, 200, 520, .22]])}
  <div class="kicker">Pergunta rápida</div>
  <h2 class="display" style="margin-top:30px;font-size:100px">Quantas mensagens ficaram sem resposta hoje?</h2>
  <div class="abs" style="left:90px;right:90px;top:880px;height:420px;border:3px dashed #333;border-radius:40px;display:grid;place-items:center;color:#5c5c5c;font-size:30px">Cole aqui a enquete do Instagram</div>
  <div class="abs" style="right:80px;bottom:300px">${bot('round', COLORS.laranja, { size: 190, rotate: -8, look: [-1, -1] })}</div>
  ${rodape()}
</div>`]

P['stories/03-conheca-a-lia'] = [1080, 1920, `
<div class="c grid" style="width:1080px;height:1920px;padding:400px 90px">
  ${blobs([[COLORS.verde, 200, 540, 700, .34]])}
  <div style="display:grid;justify-items:center;text-align:center">
    ${bot('flower', COLORS.verde, { size: 380, look: [0, .3] })}
    <div class="kicker" style="margin-top:60px">Conheça a</div>
    <h2 class="display" style="margin-top:10px;font-size:170px">Lia</h2>
    <p class="muted" style="margin-top:20px;font-size:38px;line-height:1.45;max-width:780px">Cuida das mensagens. Lê o WhatsApp, diz quem precisa de resposta e rascunha tudo para você aprovar.</p>
    <div style="display:flex;gap:14px;margin-top:50px;flex-wrap:wrap;justify-content:center">
      <span class="tag">WhatsApp</span><span class="tag">Instagram</span><span class="tag">Rascunhos</span>
    </div>
  </div>
  ${rodape()}
</div>`]

// ---- Logo e mascotes em PNG transparente ----
P['marca/logo-horizontal-branco'] = [1600, 480, `
<div class="c transp" style="width:1600px;height:480px;display:flex;align-items:center;gap:56px;padding:0 120px">
  ${bot('zai', '#ffffff', { size: 300, mono: true }).replace('class="bot"', 'class="bot flat"')}<span class="display" style="font-size:220px;letter-spacing:-.05em;color:#fff">ZaiZai</span>
</div>`]
P['marca/logo-horizontal-preto'] = [1600, 480, `
<div class="c transp" style="width:1600px;height:480px;display:flex;align-items:center;gap:56px;padding:0 120px">
  ${bot('zai', '#000000', { size: 300, mono: true, fundo: '#fff' }).replace('class="bot"', 'class="bot flat"')}<span class="display" style="font-size:220px;letter-spacing:-.05em;color:#000">ZaiZai</span>
</div>`]
for (const b of TURMA) {
  P[`marca/mascotes/${b.nome.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`] = [1024, 1024, `
<div class="c transp" style="width:1024px;height:1024px;display:grid;place-items:center">${bot(b.forma, b.cor, { size: 860 }).replace('class="bot"', 'class="bot flat"')}</div>`]
}
P['marca/mascotes/ovo'] = [1024, 1024, `<div class="c transp" style="width:1024px;height:1024px;display:grid;place-items:center">${ovo(900)}</div>`]

/* ---------------- Render ---------------- */
;(async () => {
  const so = process.argv[2] // filtro opcional, ex.: node gerar.js stories
  const browser = await chromium.launch()
  const page = await browser.newPage()
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'zaizai-midia-'))
  for (const [nome, [w, h, corpo]] of Object.entries(P)) {
    if (so && !nome.includes(so)) continue
    const arquivo = path.join(tmp, 'peca.html')
    fs.writeFileSync(arquivo, `<!doctype html><meta charset="utf-8"><style>${CSS}</style><body>${corpo}</body>`)
    await page.setViewportSize({ width: w, height: h })
    await page.goto('file://' + arquivo)
    await page.evaluate(() => document.fonts.ready)
    await page.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))))
    const destino = path.join(SAIDA, nome + '.png')
    fs.mkdirSync(path.dirname(destino), { recursive: true })
    await page.screenshot({ path: destino, omitBackground: nome.startsWith('marca/') })
    if (!nome.startsWith('marca/')) { // prévia leve para a página do kit
      const previa = path.join(SAIDA, 'previas', nome.replace(/\//g, '-') + '.jpg')
      fs.mkdirSync(path.dirname(previa), { recursive: true })
      await page.screenshot({ path: previa, type: 'jpeg', quality: 80 })
    }
    console.log('ok', nome)
  }
  // SVGs da marca (vetor, para impressão e para o site)
  const { bot: svgBot } = require('./marca')
  // a cor vai como atributo color (o desenho usa currentColor)
  const limpo = (s, cor) => s.replace(' class="bot"', '').replace(/ style="[^"]*"/, ` color="${cor}"`).replace('width="100" height="100"', 'width="512" height="512"')
  const svg = (cor, fundo) => limpo(svgBot('zai', cor, { mono: true, fundo }), cor)
  fs.mkdirSync(path.join(SAIDA, 'marca'), { recursive: true })
  fs.writeFileSync(path.join(SAIDA, 'marca', 'simbolo-branco.svg'), svg('#ffffff', '#000'))
  fs.writeFileSync(path.join(SAIDA, 'marca', 'simbolo-preto.svg'), svg('#000000', '#fff'))
  for (const b of TURMA) fs.writeFileSync(path.join(SAIDA, 'marca', 'mascotes', b.nome.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') + '.svg'),
    limpo(svgBot(b.forma, b.cor), b.cor))
  await browser.close()
  fs.rmSync(tmp, { recursive: true, force: true })
})()
