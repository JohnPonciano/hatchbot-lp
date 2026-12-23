# ZaiZai · Landing page

Site estático (HTML + CSS, sem build). Abra `index.html` no navegador para ver.

## Configurar o contato

No fim do `index.html`, preencha `WHATSAPP_NUMBER` (DDI + DDD + número, só dígitos).
Todos os botões "Quero testar" passam a abrir uma conversa no WhatsApp com a mensagem de `WHATSAPP_TEXT`.

## Planos e preços

Preços, itens e botões dos planos ficam em `planos.js`, numa configuração no topo do arquivo; o layout é montado a partir dela. Preencha `cadastro` com o endereço do cadastro do app para os botões "Começar" levarem a `<cadastro>?plano=personal&versao=ia`, e `vendas` com o link de contato comercial. Vazios, os botões abrem o WhatsApp. O link `?versao=chave-propria` abre a página já na versão com chave própria.

## Publicar

Qualquer hospedagem estática serve:

- **Vercel / Netlify / Cloudflare Pages:** importe este repositório, sem comando de build, pasta de saída `/`.
- **GitHub Pages:** Settings → Pages → Branch `main`, pasta `/ (root)`.
