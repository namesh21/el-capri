# el-capri — site beta (Bienestar desde Adentro, Medellín)

Landing page em Astro para médica estética **a domicilio** em Medellín (casa, escritório, hotel/Airbnb): Botox, ácido hialurónico, plasma facial e sueroterapia. Conversão via WhatsApp. Bilíngue: espanhol (`/`) e inglês (`/en/`) para turistas.

## Rodar
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```
Deploy: importar o repositório na Vercel (preset Astro, sem configuração extra).

## Onde editar
- Textos ES e EN, zonas, telefone: `src/data/site.ts` (objetos `es` e `en`)
- Layout (único para os dois idiomas): `src/components/Landing.astro` · Estilos: `src/styles/global.css`
- Fotos: `src/assets/` (recortadas dos flyers de Natal)

## Antes de publicar
Briefing respondido em 27/11/2026 e aplicado. Pendências:
- [ ] **Profissão:** ela é enfermeira (RETHUS 1024556189), não médica. O site não usa "Dra." nem "médica". Avaliar o risco de anunciar Botox e preenchimento feitos por enfermeira
- [ ] Marcas de ácido hialurónico: ela citou La Roche-Posay / The Ordinary, que são cosméticos tópicos, não preenchedores injetáveis. Confirmar com ela
- [ ] Preço do ácido hialurónico ($800.000): é por seringa?
- [ ] Botox "efeito imediato" (resposta dela): o site mantém o prazo realista de dias
- [ ] "Spa April": é submarca? Onde entra?
- [ ] Endereço Cra 46 #30-25 (Buenos Aires): ela diz que não tem consultório. Não foi publicado
- [ ] Marca: Spa April (lilás/dourado) ou Bienestar desde Adentro? (perguntar à cliente)
- [ ] Bairros de Cali e Bogotá; segundo WhatsApp (323 385 6654) é de qual cidade?
- [ ] Foto do acesso venoso (Sobre mí): autorização por escrito da paciente
- [ ] Antes/depois enviados são de terceiros (Plasma Bogotá / Daniela de la Hoz, @nurse_sage): NÃO usar; só fotos próprias com autorização
- [ ] Retatrutide, GHK-Cu e NAD+ injetável: alertas INVIMA 180, 181 e 184 de 2026. Não publicar
- [ ] Logo em boa resolução e depoimentos
- [ ] Domínio definitivo (ela quer ajuda para escolher)
- [ ] Remover `<meta name="robots" content="noindex">` em `src/components/Landing.astro`

## Rastreamento (mídia)
- `src/components/Tracking.astro`
- GTM carrega só se existir `PUBLIC_GTM_ID` na Vercel (é lida no build: depois de criar, faça Redeploy)
- Evento no dataLayer: `whatsapp_click` com `wa_secao`, `wa_tratamento`, `wa_texto`, `idioma`, `origem`, `midia`, `campanha`
- Visitas de campanha (utm_source, gclid, fbclid ou referência externa) anexam `(ref: origem/campanha)` à mensagem do WhatsApp, para atribuir a conversa à mídia
- Use sempre UTM nos anúncios, por exemplo `?utm_source=meta&utm_medium=paid&utm_campaign=sueros-cali`
