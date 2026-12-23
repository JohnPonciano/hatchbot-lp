/* Planos do ZaiZai.
   Para mudar preços, itens ou botões, edite só a configuração abaixo:
   o layout é montado a partir dela.

   Cada item da lista pode ser:
   - um texto, que aparece nas duas versões;
   - { ia: '...', nc: '...' }, com um texto para cada versão (deixe um lado de fora para esconder).
   Escreva [em breve] em qualquer texto para mostrar o selo "em breve". */
const PLANOS = {
  planos: [
    {
      id: 'personal',
      nome: 'Personal',
      para: 'Para quem trabalha sozinho',
      preco: {
        ia: { creditos: 1000, valor: 99 },
        nc: { valor: 89.90 },
      },
      itens: [
        '1 usuário',
        '3 bots',
        '1 computador para os bots (liga quando precisa, desliga quando ninguém usa)',
        'Bots que conferem seu WhatsApp e outros apps sozinhos e preparam respostas para você aprovar',
        'Chat, memória e tarefas agendadas',
      ],
    },
    {
      id: 'starter',
      nome: 'Starter',
      para: 'Para duplas e pequenos negócios',
      preco: {
        ia: { creditos: 3000, valor: 149 },
        nc: { valor: 97.90 },
      },
      itens: [
        'Até 2 usuários',
        '3 bots',
        '1 computador compartilhado pelos bots',
        { ia: 'Modelos nos níveis Rápido e Equilibrado', nc: 'Escolha o modelo com seu provedor' },
        'Chat, memória e tarefas agendadas',
      ],
    },
    {
      id: 'equipe',
      nome: 'Equipe',
      para: 'Para empresas com 3 a 10 pessoas',
      destaque: 'Para empresas',
      preco: {
        ia: { creditos: 10000, valor: 399.90 },
        nc: { valor: 299.90 },
      },
      itens: [
        'Até 10 usuários',
        '3 bots de IA (Lia, Téo e Bia)',
        '1 computador compartilhado pelos bots',
        'Respostas para você aprovar no WhatsApp e no Instagram',
        'Acompanhamento de orçamentos, pedidos e entregas',
        { ia: 'Nível Avançado para identificar entregas em risco · cerca de 950 respostas se usar toda a franquia nesse nível' },
      ],
    },
    {
      id: 'enterprise',
      nome: 'Enterprise',
      para: 'Para empresas com várias áreas',
      preco: {
        ia: { creditos: 60000, valor: 3749, aPartirDe: true, extra: '+ implantação' },
        nc: { valor: 2999, aPartirDe: true, extra: '+ implantação' },
      },
      itens: [
        { nc: 'IA local ou chave própria' },
        { nc: 'Troca automática entre duas chaves de IA em caso de falha [em breve]' },
        'A partir de 50 usuários',
        'Bots ilimitados',
        '6 computadores sempre ligados',
        { ia: 'IA avançada para análises complexas' },
        'Agentes que trabalham juntos com @menções e modo agente',
        'Permissões, auditoria e painel administrativo com limites por pessoa',
        'Infraestrutura dedicada ou instalação no seu servidor',
        'Integrações personalizadas e prazos de atendimento definidos em contrato',
      ],
    },
  ],
}

/* ---- Montagem (não precisa mexer daqui para baixo) ---- */
;(() => {
  const section = document.getElementById('precos')
  const grid = document.getElementById('plan-cards')
  if (!section || !grid) return
  const tabs = [...section.querySelectorAll('.billing-toggle [role="tab"]')]
  const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
  const VERSOES = { ia: 'ia', nc: 'chave-propria' }

  const escape = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const withBadges = text => escape(text).replace(/\s*\[em breve\]/g, ' <span class="soon">em breve</span>')

  // Nível Equilibrado. Arredonde para baixo para manter a estimativa conservadora.
  function volume(credits) {
    if (!credits) return 'Sem créditos inclusos · IA por sua conta'
    const replies = credits / 1.8
    const step = replies < 1000 ? 10 : 100
    const estimate = Math.floor(replies / step) * step
    return `${credits.toLocaleString('pt-BR')} créditos por mês · cerca de ${estimate.toLocaleString('pt-BR')} respostas de atendimento`
  }

  function render(mode) {
    grid.innerHTML = PLANOS.planos.map(plan => {
      const price = plan.preco[mode]
      const items = [volume(price.creditos), ...plan.itens]
        .map(item => typeof item === 'string' ? item : item[mode])
        .filter(Boolean)
        .map(text => `<li><span>${withBadges(text)}</span></li>`).join('')
      return `
        <article class="card plan${plan.destaque ? ' featured' : ''}">
          ${plan.destaque ? `<span class="status badge">${escape(plan.destaque)}</span>` : ''}
          <h3>${escape(plan.nome)}</h3>
          <p class="plan-for muted">${escape(plan.para)}</p>
          <p class="price-from">${price.aPartirDe ? 'A partir de' : ''}</p>
          <p class="price">${reais.format(price.valor)}<small>/mês</small></p>
          <p class="price-extra">${price.extra ? escape(price.extra) : ''}</p>
          <ul>${items}</ul>
          <a class="${plan.destaque ? 'primary' : 'secondary'}" href="#fundadores" data-cta data-beta
             data-plan-id="${escape(plan.id)}" data-plan="${escape(plan.nome)}"
             aria-label="Pedir vaga no beta pelo WhatsApp para o plano ${escape(plan.nome)}">Pedir vaga no beta</a>
        </article>`
    }).join('')
  }

  function select(mode, { updateUrl = true } = {}) {
    section.dataset.mode = mode
    tabs.forEach(tab => {
      const active = tab.dataset.mode === mode
      tab.setAttribute('aria-selected', String(active))
      tab.tabIndex = active ? 0 : -1
    })
    render(mode)
    if (typeof linkWhatsApp === 'function') linkWhatsApp()
    if (updateUrl) {
      const url = new URL(location.href)
      if (mode === 'nc') url.searchParams.set('versao', VERSOES.nc)
      else url.searchParams.delete('versao')
      history.replaceState(history.state, '', url)
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab.dataset.mode))
    tab.addEventListener('keydown', event => {
      const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
      if (!step) return
      event.preventDefault()
      const next = tabs[(index + step + tabs.length) % tabs.length]
      select(next.dataset.mode)
      next.focus({ preventScroll: true })
    })
  })

  const fromUrl = new URLSearchParams(location.search).get('versao')
  select([VERSOES.nc, 'no-chains'].includes(fromUrl) ? 'nc' : 'ia', { updateUrl: false })
})()
