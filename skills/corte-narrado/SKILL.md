---
name: corte-narrado
description: Formato de Reel "corte de podcast + opinião narrada" do Instagram de David Miranda. Um trecho horizontal de podcast entra recortado num "player" com botão de play; depois vem a opinião de David narrada pela voz clonada na ElevenLabs, com cenas animadas no estilo azul editorial, e o CTA de comentário. Também gera a capa e a legenda. Use quando pedirem "corte narrado", "vídeo com corte e voz da ElevenLabs", "igual ao vídeo 02", "fazer o 05/11/12 da grade" sem gravação de rosto, ou "corte do podcast com a minha opinião em voz".
---

# Corte narrado (podcast + voz clonada)

Este formato foi aprovado por David em 06/12/2026 com o vídeo 02 ("Vendedor de WhatsApp tá com os dias contados?", `MEU_INSTAGRAM/FINAIS/02-dias-contados.mp4`, 1:03). Use quando David não vai gravar o rosto.

**Estrutura do Reel (1080×1920, 30 fps, Remotion):**

1. **Gancho + player (0–1,1 s).** No topo, a pergunta-gancho em texto. No meio, o player com o quadro parado escurecido, o botão ▶ e uma barra "Nome · Podcast #nº".
2. **Play → corte (≈20–30 s).** O botão dá um "pop" (sfx) e o vídeo começa. Barra de progresso coral. Legendas do corte em coral.
3. **Opinião narrada (≈30–40 s).** O player sai e entram 5–7 cenas animadas sincronizadas palavra a palavra com a narração. Legendas da narração em azul.
4. **CTA de comentário.** Rótulo grande ("ENTÃO, ME CONTA"), pergunta e caixa de comentário com 👇.

Referência completa: `referencia/Root-02.tsx` (vídeo), `referencia/Capa-02.tsx` (capa), `referencia/narracao.req.json` (voz). Projeto original: `MEU_INSTAGRAM/cortes/02/`.

## Antes de começar

- Leia `MEU_INSTAGRAM/AGENTS.md` e a linha do vídeo em `GRADE_14_VIDEOS_V3.md` e `cortes/ROTEIROS.md`.
- Geração de voz gasta créditos da ElevenLabs: só gere depois de David aprovar o texto da narração.
- Direitos de uso do corte são responsabilidade de David. Sempre credite convidado e podcast na tela e na legenda.
- Não invente métricas, clientes ou resultados na narração.

## Passo a passo

### 1. Baixar e cortar o trecho

Use a skill `yt-dlp`. Baixe só a seção, com margem de alguns segundos:

```sh
yt-dlp -f "bv*[height<=1080]+ba/b" --download-sections "*0:34:30-0:35:30" --force-keyframes-at-cuts -o "cortes/NN/corte-bruto.mp4" URL
```

Rode `python palavras_whisper.py corte-bruto.mp4 palavras.json` (Whisper `small`, local) para achar os pontos exatos de corte. Remova hesitações e repetições. Se precisar, junte 2–3 segmentos com ffmpeg (trim + concat) e acelere o corte em 1,10x (`setpts=PTS/1.1`, `atempo=1.1`). Mire em 20–30 s para o corte. Depois transcreva de novo o corte final para `public/voz/corte-palavras.json` e corrija nomes e termos à mão.

### 2. Roteiro da opinião

Use o estilo da skill `shorts-magneticos`. A estrutura que funcionou:

- Reação curta e casual ("Olha, eu concordo em parte."). Não use reticências: a voz faz pausa longa nelas.
- O contraponto de David, com um exemplo de processo (IA faz triagem, vendedor orienta, entra na hora H).
- Uma frase-tese curta ("O vendedor não acaba. Ele só passa a mandar na IA.").
- CTA de comentário com pergunta ao público ("Então me conta: …? Escreve aqui nos comentários."). Para variações, use `cta-prime`.

Mostre o texto para David aprovar antes de gerar.

### 3. Voz (ElevenLabs)

Script: `D:/IMPORIO_MIRANDA/.agents/skills/elevenlabs-tts/scripts/tts.mjs --request audio/narracao.req.json --out-dir audio --env-file "D:/IMPORIO_MIRANDA/.env"`. Não leia nem exponha o `.env`.

Configuração aprovada (voz firme, sem "é"s): voz "David Miranda" `WyzTj65NSz92bnzw2cjI`, `eleven_multilingual_v2`, stability 0.7, similarity_boost 1, use_speaker_boost true, style 0, speed 1.05. Modelo em `referencia/narracao.req.json`.

Acelere 15% (aprovado): `python scripts/acelerar_voz.py audio/narracao.mp3 audio/narracao.json 1.15 public/voz`. Isso gera o mp3 e o JSON com os tempos das palavras já divididos pelo fator.

### 4. Projeto Remotion

- Pasta `cortes/NN/video/`, com `package.json` da referência e `node_modules` como junção (não instale):
  `New-Item -ItemType Junction -Path <video>\node_modules -Target D:\IMPORIO_MIRANDA\MEU_INSTAGRAM\v2-prototipo\node_modules` (PowerShell; `mklink` pelo bash falha).
- `public/video/corte.mp4`, `public/voz/{corte-palavras.json, narracao-1.15x.mp3/json}`, `public/sfx/{pop,whoosh,tick,chime}.mp3` (copie de `cortes/02/video/public/sfx`), `public/logos/*.svg`.
- Copie `referencia/Root-02.tsx` para `src/Root.tsx` e ajuste:
  - `CLIP_LEN` (duração do corte), `T0 = 1.1` (play), `T1 = T0 + CLIP_LEN + 0.35` (início da narração).
  - `CROP = {x, w}`: a faixa do quadro 1920×1080 com o convidado. Deixe de fora QR codes e logos do canal. Confira com um still.
  - Barra do player: nome do convidado e podcast. Gancho no topo.
  - Cenas `N1…N7`: cada uma é um componente; os tempos vêm de `N(i)`, o início da palavra i da narração. Imprima os índices das palavras antes de escrever as cenas. Toda vez que o texto mudar, recalcule os índices.
  - Áudio da narração em `volume={1.25}` (a voz sai ≈2 dB abaixo do corte).
- A paleta e as fontes são as do azul editorial: `#0A1020`, `#14213D`, `#2F6BFF`, `#7CC4FF`, `#EEF3FA`, com coral `#FF7A6B` para o corte e verde `#25D366` para o WhatsApp. Fontes Cormorant Garamond + Montserrat.
- Motion desenha o que é dito: bolhas de conversa, triagem em duas colunas, palavra riscada → palavra nova. Use emoji em avatares pequenos; texto dentro de círculo estoura.

### 5. Conferir e renderizar

- Stills de cada cena antes do render: `npx remotion still src/Root.tsx Reel stills/x.png --frame=N`.
- `npx remotion render src/Root.tsx Reel out/NN-slug.mp4`.
- Normalize: `ffmpeg -i out/NN-slug.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5 out/NN-slug-final.mp4`.
- Novas versões ganham novo nome (`-v2`, `-v3`). Não sobrescreva renders anteriores.

### 6. Capa e legenda

- Capa: copie `referencia/Capa-02.tsx` para um projeto `cortes/NN/capa/proj` (mesma junção). Use um quadro expressivo do convidado (gere opções com ffmpeg e mostre), o selo da plataforma, o rótulo "TEMA × IA", a pergunta-gancho em serifa com a parte final em itálico coral e a pílula com a resposta curta de David. Mantenha o conteúdo entre y≈215 e 1610 para o grid do perfil.
- Legenda (`cortes/NN/LEGENDA.md`): gancho em pergunta → o que o convidado disse → "Eu concordo em parte" + contraponto → lista com → → frase-tese → CTA igual ao do vídeo → crédito "🎙️ Corte: Nome no Podcast #nº" → 5 hashtags.

### 7. Entrega

- Só copie para `MEU_INSTAGRAM/FINAIS/` depois da aprovação de David, como `NN-slug.mp4` e `NN-slug-capa.png`. Confira o MD5.
- Registre em `cortes/ROTEIROS.md` (data, versão atual, status) e em `LEGENDA.md`. "Renderizado" não é "publicado".

## Lições do vídeo 02

- Reticências na narração ("concordo… em parte") criam pausa longa. Escreva sem elas.
- Mudou a frase → gere a narração inteira de novo, não emende trechos, para manter a entonação.
- O Whisper erra termos; corrija as legendas à mão ("alta a performance" → "alta performance").
- Termine o corte em frase completa; confira o último segundo antes de seguir.
