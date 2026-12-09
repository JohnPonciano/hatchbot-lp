# Hatchbot · Landing page

Site estático (HTML + CSS, sem build). Abra `index.html` no navegador para ver.

## Configurar o contato

No fim do `index.html`, preencha `WHATSAPP_NUMBER` (DDI + DDD + número, só dígitos).
Todos os botões "Quero testar" passam a abrir uma conversa no WhatsApp com a mensagem de `WHATSAPP_TEXT`.

## Publicar

Qualquer hospedagem estática serve:

- **Vercel / Netlify / Cloudflare Pages:** importe este repositório, sem comando de build, pasta de saída `/`.
- **GitHub Pages:** Settings → Pages → Branch `main`, pasta `/ (root)`.
