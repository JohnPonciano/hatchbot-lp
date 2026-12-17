/* Os ZaiZaibots: cada agente sai da própria casca do ovo.
   Um arquivo só, usado pela página (window.ZaiBichos) e pelo gerador do kit de mídia (require).
   Todos desenhados num quadro de 100 x 100. */
;(function (raiz) {
  const CASCA = '#efe8da'
  const TINTA = '#141414'

  // Os nomes antigos dos formatos continuam funcionando
  const APELIDOS = { flower: 'lia', clover: 'bia', square: 'teo', star: 'nina', bean: 'davi', round: 'rafa' }
  const forma = nome => APELIDOS[nome] || (['zai', 'lia', 'bia', 'teo', 'nina', 'davi', 'rafa'].includes(nome) ? nome : 'zai')

  // Cabeça e acessórios, na cor do agente (currentColor). Ficam atrás da casca.
  function cabeca(nome) {
    switch (nome) {
      case 'lia': // mensagens: balãozinho de conversa
        return '<circle cx="50" cy="45" r="30"/>' +
          `<g transform="translate(58 2) rotate(8)"><rect width="26" height="17" rx="8.5" fill="#fff"/><path d="M6 15 4 22 12 16Z" fill="#fff"/>` +
          `<circle cx="7.5" cy="8.5" r="2" fill="${TINTA}"/><circle cx="13" cy="8.5" r="2" fill="${TINTA}"/><circle cx="18.5" cy="8.5" r="2" fill="${TINTA}"/></g>`
      case 'bia': { // agenda: cabeça de despertador
        const sino = g => `<g transform="rotate(${g} 50 46)"><path d="M37 15a13 12 0 0 1 26 0Z"/><rect x="37" y="14" width="26" height="3.4" rx="1.7" fill="#000" opacity=".18"/><circle cx="50" cy="1.8" r="2.6"/></g>`
        return sino(-38) + sino(38) + '<rect x="48.4" y="8" width="3.2" height="10" rx="1.6"/><circle cx="50" cy="7" r="3.4"/><circle cx="50" cy="46" r="30"/>'
      }
      case 'teo': // vendas: cabeça quadradinha com antena de sinal
        return '<path d="M50 18V6" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><circle cx="50" cy="6" r="5"/>' +
          '<path d="M58 4a10 10 0 0 1 0 8M62 1a15 15 0 0 1 0 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>' +
          '<rect x="19" y="16" width="62" height="58" rx="18"/>'
      case 'nina': // pesquisa: cabeça em gota
        return '<path d="M50 8C60 20 80 30 80 50a30 30 0 0 1-60 0C20 30 40 20 50 8Z"/>'
      case 'davi': // análise: cabeça larga com topetinho
        return '<ellipse cx="50" cy="47" rx="35" ry="28"/><path d="M42 20q8-10 16 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'
      case 'rafa': // acompanhamento: topete de três pontas, sempre ligado
        return '<path d="M36 22C30 10 38 4 42 4c-2 8 4 12 8 14-2-10 6-16 10-14-4 6 0 12 2 16 4-6 12-6 12-4-6 2-8 8-10 10Z"/><circle cx="50" cy="46" r="30"/>'
      default: // zai: o símbolo da marca
        return '<circle cx="50" cy="46" r="30"/>'
    }
  }

  // O que fica na frente do rosto (óculos do Davi, lupa da Nina)
  function frente(nome) {
    if (nome === 'davi') return `<g fill="none" stroke="${TINTA}" stroke-width="2.6"><circle cx="39" cy="40" r="11"/><circle cx="61" cy="40" r="11"/></g><path d="M48 39q2-2 4 0" fill="none" stroke="${TINTA}" stroke-width="2.6" stroke-linecap="round"/>`
    if (nome === 'nina') return `<circle cx="61" cy="40" r="12.5" fill="#ffffff22" stroke="${TINTA}" stroke-width="3"/><path d="M70 49 80 59" stroke="${TINTA}" stroke-width="5" stroke-linecap="round"/>`
    return ''
  }

  const OLHO_Y = { lia: 40, bia: 41, teo: 40, nina: 40, davi: 40, rafa: 41, zai: 41 }

  /* Partes do bicho, para quem monta o SVG.
     mono: tudo numa cor só (logo), com a casca separada por um traço na cor do fundo. */
  function partes(nome, { mono = false, fundo = '#000' } = {}) {
    const f = forma(nome)
    const y = OLHO_Y[f]
    const olhos = mono
      ? `<circle cx="39" cy="${y}" r="6.2" fill="${fundo}"/><circle cx="61" cy="${y}" r="6.2" fill="${fundo}"/>`
      : `<circle cx="39" cy="${y}" r="8.6" fill="#fff"/><circle cx="61" cy="${y}" r="8.6" fill="#fff"/>`
    const pupilas = mono ? '' :
      `<circle cx="39" cy="${y}" r="4.6" fill="${TINTA}"/><circle cx="61" cy="${y}" r="4.6" fill="${TINTA}"/>` +
      `<circle cx="40.6" cy="${y - 1.8}" r="1.5" fill="#fff"/><circle cx="62.6" cy="${y - 1.8}" r="1.5" fill="#fff"/>`
    const casca = '<path d="M13 62 20 55l8 8 8-8 8 8 8-8 8 8 8-8 8 8 7-7 4 5c0 24-16 37-37 37S13 86 13 62Z"' +
      (mono ? ` fill="currentColor" stroke="${fundo}" stroke-width="3.4" paint-order="stroke"/>` : ` fill="${CASCA}"/>` +
        '<path d="M74 70c0 16-10 24-24 26 16 0 34-10 35-30Z" fill="#000" opacity=".08"/>' +
        '<circle cx="30" cy="78" r="3" fill="#d8cfbd"/><circle cx="64" cy="84" r="2.2" fill="#d8cfbd"/><circle cx="46" cy="72" r="1.6" fill="#d8cfbd"/>')
    return {
      forma: f,
      olhoY: y,
      corpo: `<g fill="currentColor">${cabeca(f)}</g>` + (mono ? '' : '<ellipse cx="40" cy="28" rx="9" ry="5" fill="#fff" opacity=".22" transform="rotate(-25 40 28)"/>'),
      olhos,
      pupilas,
      boca: mono ? '' : `<path d="M45 ${y + 12}q5 4 10 0" fill="none" stroke="${TINTA}" stroke-width="2.4" stroke-linecap="round"/>`,
      frente: mono ? '' : frente(f),
      casca,
    }
  }

  // SVG pronto, parado (para imagens, favicon e kit)
  function svg(nome, cor, { size = 100, mono = false, fundo = '#000', olhar = [0, 0], extra = '' } = {}) {
    const p = partes(nome, { mono, fundo })
    const [lx, ly] = olhar
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100" style="color:${cor};overflow:visible"${extra}>` +
      p.corpo + p.olhos + `<g transform="translate(${(lx * 3.6).toFixed(2)} ${(ly * 3).toFixed(2)})">${p.pupilas}</g>` + p.boca + p.frente + p.casca + '</svg>'
  }

  const api = { CASCA, TINTA, APELIDOS, forma, partes, svg }
  if (typeof module === 'object' && module.exports) module.exports = api
  else raiz.ZaiBichos = api
})(typeof window !== 'undefined' ? window : globalThis)
