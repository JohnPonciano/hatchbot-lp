/* Planos do ZaiZai.
   Para mudar preços, itens ou botões, edite só a configuração abaixo:
   o layout é montado a partir dela.

   Cada item da lista pode ser:
   - um texto, que aparece nas duas versões;
   - { ia: '...', nc: '...' }, com um texto para cada versão (deixe um lado de fora para esconder).
   Escreva [em breve] em qualquer texto para mostrar o selo "em breve". */
const PLANOS = {
  // Endereço do cadastro no app. Os botões "Começar" levam a
  // <cadastro>?plano=personal&versao=ia. Vazio: abrem o WhatsApp citando o plano.
  cadastro: 'https://zaizai.xunseen.com/',
  // Link de "Falar com vendas" (formulário, agenda etc.). Vazio: abre o WhatsApp.
  vendas: '',

  planos: [
    {
      id: 'personal',
      nome: 'Personal',
      para: 'Para quem trabalha sozinho',
      preco: {
        ia: { creditos: 1000, valor: 'R$ 99' },
        nc: { valor: 'R$ 89,90' },
      },
      itens: [
        '1 usuário',
        '3 bots',
        '1 computador para os bots (liga quando precisa, desliga quando ninguém usa)',
        'Bots que conferem seu WhatsApp e outros apps sozinhos e preparam respostas para você aprovar',
        'Chat, memória e tarefas agendadas',
      ],
      botao: { texto: 'Começar', tipo: 'cadastro' },
    },
    {
      id: 'starter',
      nome: 'Starter',
      para: 'Para duplas e pequenos negócios',
      preco: {
        ia: { creditos: 3000, valor: 'R$ 149' },
        nc: { valor: 'R$ 97,90' },
      },
      itens: [
        'Até 2 usuários',
        '3 bots',
        '1 computador compartilhado pelos bots',
        { ia: 'Modelos nos níveis Rápido e Equilibrado', nc: 'Escolha o modelo com seu provedor' },
        'Chat, memória e tarefas agendadas',
      ],
      botao: { texto: 'Começar', tipo: 'cadastro' },
    },
    {
      id: 'equipe',
      nome: 'Equipe',
      para: 'Para lojas com 3 a 10 pessoas',
      destaque: 'Para lojas',
      preco: {
        ia: { creditos: 10000, valor: 'R$ 399,90' },
        nc: { valor: 'R$ 299,90' },
      },
      itens: [
        'Atendimento com Lia, Téo e Bia',
        'Respostas para você aprovar no WhatsApp e no Instagram',
        'Acompanhamento de orçamentos, pedidos e entregas',
        { ia: 'Acesso ao nível Avançado' },
      ],
      botao: { texto: 'Pedir pelo WhatsApp', tipo: 'vendas' },
    },
    {
      id: 'enterprise',
      nome: 'Enterprise',
      para: 'Para empresas com várias áreas',
      preco: {
        ia: { creditos: 60000, valor: 'R$ 3.749', aPartirDe: true, extra: '+ implantação' },
        nc: { valor: 'R$ 2.999', aPartirDe: true, extra: '+ implantação' },
      },
      itens: [
        { nc: 'IA local ou chave própria' },
        { nc: 'Troca automática entre duas chaves de IA em caso de falha [em breve]' },
        'A partir de 50 usuários',
        'Bots ilimitados',
        '6 computadores sempre ligados',
        { ia: 'Nível Avançado, com os modelos de raciocínio mais fortes' },
        'Agentes que trabalham juntos com @menções e modo agente',
        'Permissões, auditoria e painel administrativo com limites por pessoa',
        'Infraestrutura dedicada ou instalação on-premise',
        'Integrações personalizadas e SLA em contrato',
      ],
      botao: { texto: 'Falar com vendas', tipo: 'vendas' },
    },
  ],
}

/* ---- Montagem (não precisa mexer daqui para baixo) ---- */
;(() => {
  const section = document.getElementById('precos')
  const grid = document.getElementById('plan-cards')
  if (!section || !grid) return
  const tabs = [...section.querySelectorAll('.billing-toggle [role="tab"]')]
  const VERSOES = { ia: 'ia', nc: 'chave-propria' }

  const escape = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const withBadges = text => escape(text).replace(/\s*\[em breve\]/g, ' <span class="soon">em breve</span>')

  function buttonFor(plan, mode) {
    const { tipo, texto } = plan.botao
    const style = plan.destaque ? 'primary' : 'secondary'
    let href = ''
    if (tipo === 'cadastro' && PLANOS.cadastro) {
      const url = new URL(PLANOS.cadastro, location.href)
      url.searchParams.set('plano', plan.id)
      url.searchParams.set('versao', mode)
      href = url.href
    } else if (tipo === 'vendas' && PLANOS.vendas) {
      href = PLANOS.vendas
    }
    // Sem link configurado, o botão vira chamada no WhatsApp (main.js preenche o endereço
    // e acrescenta "com chave própria" ao nome do plano quando essa versão está selecionada).
    return href
      ? `<a class="${style}" data-plan-id="${escape(plan.id)}" href="${escape(href)}">${escape(texto)}</a>`
      : `<a class="${style}" data-plan-id="${escape(plan.id)}" href="#piloto" data-cta data-plan="${escape(plan.nome)}">${escape(texto)}</a>`
  }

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
          <p class="price">${escape(price.valor)}<small>/mês</small></p>
          <p class="price-extra">${price.extra ? escape(price.extra) : ''}</p>
          <ul>${items}</ul>
          ${buttonFor(plan, mode)}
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
      history.replaceState(null, '', url)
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
      next.focus()
    })
  })

  const fromUrl = new URLSearchParams(location.search).get('versao')
  select([VERSOES.nc, 'no-chains'].includes(fromUrl) ? 'nc' : 'ia', { updateUrl: false })
})()
