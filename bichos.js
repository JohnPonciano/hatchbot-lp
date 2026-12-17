/* Os ZaiZaibots: cada agente é um amuleto ou bichinho do folclore asiático que ganhou vida
   (como os tsukumogami, os objetos que criam alma no Japão).
   Um arquivo só, usado pela página (window.ZaiBichos) e pelo gerador do kit de mídia (require).
   Todos desenhados num quadro de 100 x 100, com o chão em y = 96. */
;(function (raiz) {
  const TINTA = '#141414'
  const BRANCO = '#fbf7f0'
  const OURO = '#f5b83d'
  const LACA = '#e23b3b'
  const ROSINHA = '#f7a6b8'

  // Os nomes antigos dos formatos continuam funcionando
  const APELIDOS = { flower: 'lia', clover: 'bia', square: 'teo', star: 'nina', bean: 'davi', round: 'rafa' }
  const NOMES = ['zai', 'lia', 'bia', 'teo', 'nina', 'davi', 'rafa']
  const forma = nome => APELIDOS[nome] || (NOMES.includes(nome) ? nome : 'zai')

  // Onde ficam os olhos de cada um: altura, centros e raio
  const OLHOS = {
    lia: { y: 61, x: [42, 58], r: 6.4 },
    bia: { y: 45, x: [41, 59], r: 7.2 },
    teo: { y: 39, x: [39, 61], r: 7.4 },
    nina: { y: 45, x: [39, 61], r: 7.2 },
    davi: { y: 43, x: [37, 63], r: 6.2 },
    rafa: { y: 36, x: [39, 61], r: 7.6 },
    zai: { y: 49, x: [32, 48], r: 5.8 },
  }

  const sorriso = (y, cor = TINTA) => `<path d="M45 ${y}q5 4 10 0" fill="none" stroke="${cor}" stroke-width="2.4" stroke-linecap="round"/>`

  // Tudo que fica atrás dos olhos. currentColor é a cor do agente.
  function corpo(nome, mono, fundo) {
    switch (nome) {
      case 'lia': // Mensagens: garça de origami, que leva os recados no bico
        return '<g stroke-linejoin="round">' +
          '<path d="M50 50 80 10 70 56Z" fill="currentColor"/><path d="M50 50 80 10 70 56Z" fill="#000" opacity=".22"/>' + // asa de trás
          '<path d="M24 66 9 24 16 22 34 58Z" fill="currentColor"/><path d="M9 24 16 22 1 38Z" fill="currentColor"/>' + // pescoço e cabeça
          '<path d="M24 66 9 24 13 23 30 62Z" fill="#000" opacity=".14"/>' +
          '<path d="M76 66 97 30 91 29 68 58Z" fill="currentColor"/><path d="M76 66 97 30 92 30 72 62Z" fill="#000" opacity=".14"/>' + // cauda
          '<path d="M20 64 50 42 80 64 50 90Z" fill="currentColor"/>' + // corpo
          '<path d="M20 64 80 64 50 90Z" fill="#000" opacity=".13"/><path d="M50 42v48" stroke="#fff" stroke-opacity=".25" stroke-width="1.2"/>' +
          '<path d="M30 58 44 4 64 50Z" fill="currentColor"/><path d="M30 58 44 4 47 46Z" fill="#fff" opacity=".2"/>' + // asa da frente
          `<g transform="translate(-7 39) rotate(-10)"><rect width="13" height="9" rx="1.5" fill="${BRANCO}"/><path d="M.8 1 6.5 5.4 12.2 1" fill="none" stroke="#c9bfae" stroke-width="1.2"/></g>` + // cartinha no bico
          '</g>'
      case 'bia': // Agenda: daruma, que ganha o segundo olho quando a meta é cumprida
        return '<path d="M50 6C75 6 90 28 90 54c0 25-18 42-40 42S10 79 10 54C10 28 25 6 50 6Z" fill="currentColor"/>' +
          '<path d="M24 22c6-8 14-11 20-11" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="4" stroke-linecap="round"/>' +
          `<ellipse cx="50" cy="48" rx="25" ry="21" fill="${BRANCO}"/>` +
          `<path d="M29 34q7-6 15-2M71 34q-7-6-15-2" fill="none" stroke="${TINTA}" stroke-width="3.4" stroke-linecap="round"/>` +
          `<path d="M26 78q24 12 48 0" fill="none" stroke="${OURO}" stroke-width="3.2" stroke-linecap="round"/>` +
          `<path d="M50 74l3.5 3.5L50 81l-3.5-3.5Z" fill="${OURO}"/><path d="M34 70q4 4 0 8M66 70q-4 4 0 8" fill="none" stroke="${OURO}" stroke-width="2.4" stroke-linecap="round"/>`
      case 'teo': // Vendas: maneki-neko, o gato que chama clientes com a patinha
        return `<rect x="72" y="22" width="16" height="30" rx="8" fill="currentColor" transform="rotate(14 80 37)"/>` + // patinha levantada
          `<g transform="rotate(14 80 37)"><circle cx="80" cy="27" r="3.2" fill="${ROSINHA}"/></g>` +
          '<rect x="27" y="52" width="46" height="44" rx="20" fill="currentColor"/>' + // corpo
          '<path d="M20 30 25 5 44 19Z M80 30 75 5 56 19Z" fill="currentColor" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>' +
          `<path d="M25 24 27 12 36 19Z M75 24 73 12 64 19Z" fill="${ROSINHA}"/>` +
          '<ellipse cx="50" cy="38" rx="31" ry="24" fill="currentColor"/>' +
          '<ellipse cx="39" cy="22" rx="8" ry="4" fill="#fff" opacity=".25" transform="rotate(-20 39 22)"/>' +
          `<path d="M13 41h11M14 47l10-2M87 41H76M86 47l-10-2" stroke="${TINTA}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>` +
          `<rect x="30" y="58" width="40" height="6" rx="3" fill="${LACA}"/><circle cx="50" cy="66" r="5" fill="${OURO}" stroke="#b77a12" stroke-width="1.2"/><path d="M47 67h6" stroke="#8a5a0a" stroke-width="1.2"/>` +
          `<ellipse cx="41" cy="81" rx="8" ry="10.5" fill="#fde7a8" stroke="#c58a1a" stroke-width="1.6"/><path d="M41 74v14M37 78h8M37 84h8" stroke="#c58a1a" stroke-width="1.2"/>` + // moeda koban
          '<rect x="47" y="74" width="14" height="12" rx="6" fill="currentColor"/>' // patinha segurando a moeda
      case 'nina': // Pesquisa: kitsune, a raposa esperta que descobre tudo
        return '<path d="M66 92C90 92 99 66 88 38c-3 16-12 22-24 26Z" fill="currentColor"/>' + // rabo
          `<path d="M88 38c-1 9-4 14-9 18 7-1 12-6 12-12 0-2-1-4-3-6Z" fill="${BRANCO}"/>` +
          '<path d="M33 66c-5 14-1 30 17 30s22-16 17-30Z" fill="currentColor"/>' + // corpo
          `<path d="M42 70c-2 10 0 20 8 20s10-10 8-20Z" fill="${BRANCO}"/>` +
          '<path d="M22 44 25 6 47 26Z M78 44 75 6 53 26Z" fill="currentColor" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>' +
          `<path d="M27 32 28 15 39 25Z M73 32 72 15 61 25Z" fill="${TINTA}" opacity=".35"/>` +
          '<path d="M16 44c0-15 15-24 34-24s34 9 34 24c0 15-15 26-34 30C31 70 16 59 16 44Z" fill="currentColor"/>' +
          `<path d="M20 50c8 7 18 16 30 20 12-4 22-13 30-20-9 4-19 6-30 6s-21-2-30-6Z" fill="${BRANCO}"/>` +
          `<path d="M44 28q6-5 12 0" fill="none" stroke="${LACA}" stroke-width="2.6" stroke-linecap="round"/><circle cx="50" cy="33" r="1.8" fill="${LACA}"/>` +
          `<path d="M24 50l6 3M76 50l-6 3" stroke="${LACA}" stroke-width="2.4" stroke-linecap="round"/>`
      case 'davi': // Análise: panda de óculos, que lê planilha comendo bambu
        return `<circle cx="24" cy="19" r="10" fill="${TINTA}"/><circle cx="76" cy="19" r="10" fill="${TINTA}"/>` +
          `<path d="M30 64c-6 16 2 32 20 32s26-16 20-32Z" fill="${BRANCO}"/>` +
          `<ellipse cx="27" cy="76" rx="7" ry="11" fill="${TINTA}" transform="rotate(20 27 76)"/><ellipse cx="73" cy="76" rx="7" ry="11" fill="${TINTA}" transform="rotate(-20 73 76)"/>` +
          `<rect x="64" y="56" width="5" height="40" rx="2.5" fill="#7cc46b" transform="rotate(18 66 76)"/><path d="M71 60q8-6 14-2-8 2-12 6Z" fill="#7cc46b"/>` + // bambu
          `<ellipse cx="50" cy="42" rx="33" ry="27" fill="${BRANCO}"/>` +
          `<ellipse cx="37" cy="44" rx="8.6" ry="10.5" fill="${TINTA}" transform="rotate(35 37 44)"/><ellipse cx="63" cy="44" rx="8.6" ry="10.5" fill="${TINTA}" transform="rotate(-35 63 44)"/>` +
          `<ellipse cx="25" cy="56" rx="5" ry="3" fill="${ROSINHA}" opacity=".8"/><ellipse cx="75" cy="56" rx="5" ry="3" fill="${ROSINHA}" opacity=".8"/>` +
          `<ellipse cx="50" cy="55" rx="4" ry="2.8" fill="${TINTA}"/>`
      case 'rafa': // Acompanhamento: carpa koi, que nada contra a corrente até chegar lá
        return '<path d="M50 74c-10 6-22 14-30 22 12 1 24-3 30-10 6 7 18 11 30 10-8-8-20-16-30-22Z" fill="currentColor"/>' +
          `<path d="M50 80c-6 4-12 9-16 14 7-1 13-4 16-8 3 4 9 7 16 8-4-5-10-10-16-14Z" fill="${BRANCO}" opacity=".5"/>` +
          '<path d="M22 52c-9 1-14 7-15 15 7-1 12-5 16-9Z M78 52c9 1 14 7 15 15-7-1-12-5-16-9Z" fill="currentColor"/>' +
          '<path d="M50 6C72 6 82 26 80 48c-2 18-13 30-30 32-17-2-28-14-30-32C18 26 28 6 50 6Z" fill="currentColor"/>' +
          `<path d="M28 20c8-10 22-12 30-6-6 8-18 12-30 6Z" fill="${BRANCO}"/><path d="M64 58c8-4 14-1 15 4-5 6-12 6-15-4Z M27 60c6 0 10 4 9 10-6 0-10-4-9-10Z" fill="${BRANCO}"/>` +
          '<path d="M40 64q5 4 10 0q5 4 10 0" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.6"/>' 
      default: { // zai, o símbolo: alguém espiando de dentro do cestinho de dim sum
        const base = mono ? 'currentColor' : '#dcae63'
        const traco = mono ? fundo : '#a8773a'
        return (mono ? '' : '<path d="M14 58 14 42 88 32 88 58Z" fill="#1c1712"/>') +
          `<rect x="12" y="56" width="76" height="36" rx="9" fill="${base}"/><path d="M13 72h74" stroke="${traco}" stroke-width="3.4"/>` +
          `<g transform="rotate(9 88 44)"><path d="M18 38c0-12 15-20 33-20s33 8 33 20Z" fill="${base}"/>` +
          `<rect x="12" y="35" width="78" height="9" rx="4.5" fill="${base}" stroke="${mono ? fundo : 'none'}" stroke-width="${mono ? 3 : 0}" paint-order="stroke"/>` +
          `<path d="M32 30q19-7 38 0" fill="none" stroke="${traco}" stroke-width="2.8" stroke-linecap="round"/></g>`
      }
    }
  }

  // O que fica na frente do rosto
  function frente(nome) {
    if (nome === 'davi') return '<g fill="none" stroke="currentColor" stroke-width="3"><circle cx="37" cy="43" r="11.5"/><circle cx="63" cy="43" r="11.5"/><path d="M48.5 42q1.5-2 3 0"/></g>' +
      '<circle cx="37" cy="43" r="11.5" fill="#fff" opacity=".08"/><circle cx="63" cy="43" r="11.5" fill="#fff" opacity=".08"/>'
    return ''
  }

  function boca(nome, y) {
    if (nome === 'bia') return `<path d="M39 ${y + 11}q5 5 11 1q6 4 11-1" fill="none" stroke="${TINTA}" stroke-width="2.6" stroke-linecap="round"/>` // bigodinho de daruma
    if (nome === 'teo' || nome === 'nina') return `<path d="M47 ${y + 12}l3 2.4 3-2.4" fill="${TINTA}" stroke="${TINTA}" stroke-width="1.6" stroke-linejoin="round"/><path d="M44 ${y + 16}q3 3 6 0q3 3 6 0" fill="none" stroke="${TINTA}" stroke-width="2" stroke-linecap="round"/>`
    if (nome === 'davi') return `<path d="M46 ${y + 16}q4 3 8 0" fill="none" stroke="${TINTA}" stroke-width="2.2" stroke-linecap="round"/>`
    if (nome === 'rafa') return `<ellipse cx="50" cy="${y + 13}" rx="3.6" ry="3" fill="${TINTA}"/>`
    if (nome === 'lia') return `<path d="M46.5 ${y + 9}q3.5 3 7 0" fill="none" stroke="${TINTA}" stroke-width="2" stroke-linecap="round"/>`
    return ''
  }

  /* Partes do bicho, para quem monta o SVG (a página anima olhos e pupilas).
     mono: tudo numa cor só (logo), recortado na cor do fundo. */
  function partes(nome, { mono = false, fundo = '#000' } = {}) {
    const f = forma(nome)
    const { y, x: [a, b], r } = OLHOS[f]
    const zai = f === 'zai'
    const branco = zai && mono ? 'currentColor' : '#fff'
    const olhos = `<circle cx="${a}" cy="${y}" r="${r}" fill="${branco}"/><circle cx="${b}" cy="${y}" r="${r}" fill="${branco}"/>`
    const p = r * .54
    const pupilas = `<circle cx="${a}" cy="${y}" r="${p}" fill="${zai && mono ? fundo : TINTA}"/><circle cx="${b}" cy="${y}" r="${p}" fill="${zai && mono ? fundo : TINTA}"/>` +
      (mono ? '' : `<circle cx="${a + p * .35}" cy="${y - p * .4}" r="${p * .33}" fill="#fff"/><circle cx="${b + p * .35}" cy="${y - p * .4}" r="${p * .33}" fill="#fff"/>`)
    return {
      forma: f,
      olhoY: y,
      corpo: corpo(f, mono, fundo),
      olhos,
      pupilas,
      boca: mono ? '' : boca(f, y),
      frente: mono ? '' : frente(f),
      casca: '',
    }
  }

  // SVG pronto, parado (para imagens, favicon e kit)
  function svg(nome, cor, { size = 100, mono = false, fundo = '#000', olhar = [0, 0], extra = '' } = {}) {
    const p = partes(nome, { mono, fundo })
    const [lx, ly] = olhar
    const k = OLHOS[p.forma].r * .4
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100" style="color:${cor};overflow:visible"${extra}>` +
      p.corpo + p.olhos + `<g transform="translate(${(lx * k).toFixed(2)} ${(ly * k * .8).toFixed(2)})">${p.pupilas}</g>` + p.boca + p.frente + p.casca + '</svg>'
  }

  const api = { TINTA, APELIDOS, forma, partes, svg }
  if (typeof module === 'object' && module.exports) module.exports = api
  else raiz.ZaiBichos = api
})(typeof window !== 'undefined' ? window : globalThis)
