# Bienestar desde Adentro — Medellín (repositório `el-capri`)

Landing page bilíngue em **Astro** para **Bienestar desde Adentro**, liderada pela **Enfermera Jefe Elizabeth Vargas** (RETHUS `1024556189`) junto à sua **equipe de apoio** para estética clínica, sueroterapia, spa e beleza **a domicílio e em hotéis em Medellín**.

- Espanhol (`es-CO`): `/`
- Inglês (`en`): `/en/`
- Privacidade / Habeas Data (Ley 1581): `/privacidad/` e `/en/privacy/`
- SEO técnico: `/robots.txt`, `/sitemap.xml`, `og-image.jpg`, JSON-LD (`HealthAndBeautyBusiness` + `FAQPage`)
- Página de erro personalizada: `/404`
- Rota interna protegida: `/briefing` (Basic Auth via `BRIEFING_PASSWORD` + `X-Robots-Tag: noindex, nofollow`)

## Rodar localmente
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

## Variáveis de ambiente na Vercel
- `PUBLIC_SITE_URL` — domínio oficial sem barra final (ex.: `https://bienestardesdeadentro.co`). Atualiza automaticamente `canonical`, `hreflang`, `og:image`, `robots.txt` e `sitemap.xml` no próximo deploy.
- `PUBLIC_GTM_ID` — ID do Google Tag Manager (ex.: `GTM-XXXXXXX`) para ativar a medição de `whatsapp_click` em produção.
- `BRIEFING_PASSWORD` — senha HTTP Basic Auth da rota interna `/briefing`.

## Rastreamento (mídia)
- `src/components/Tracking.astro`
- Evento no `dataLayer`: `whatsapp_click` com `wa_secao`, `wa_tratamento`, `wa_texto`, `idioma`, `origem`, `midia`, `campanha`.
- Visitas de campanha (`utm_source`, `gclid`, `fbclid` ou referência externa) anexam `(ref: origem/campanha)` à mensagem do WhatsApp.
