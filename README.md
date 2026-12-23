# ZaiZai · Landing page

Site estático (HTML + CSS, sem build). Abra `index.html` no navegador para ver.

## Configurar o contato

Configure `WHATSAPP_NUMBER` em `main.js` com DDI e DDD. Atualize também o link alternativo em `#fundadores` no HTML.

## Planos e preços

Durante o beta fechado, os cartões em `planos.js` levam ao WhatsApp com o nome do plano e a modalidade. Para 11 a 49 pessoas, a página oferece uma proposta personalizada. O link `?versao=chave-propria` abre a segunda aba.

## Publicar

Qualquer hospedagem estática serve:

- **Vercel / Netlify / Cloudflare Pages:** importe este repositório, sem comando de build, pasta de saída `/`.
- **GitHub Pages:** Settings → Pages → Branch `main`, pasta `/ (root)`.
