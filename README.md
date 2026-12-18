# Minhas skills

Coleção privada de skills de David Miranda para estratégia de vendas no perpétuo e criação de roteiros para YouTube.

- **Tipo:** acervo de apoio; não é um produto lançado nem uma oferta comercial validada.
- **Objetivo:** centralizar e versionar as skills solicitadas, preservando as versões já utilizadas nos projetos.
- **Público:** uso pessoal; compartilhamento futuro a definir.
- **Receita:** não definida para este acervo.
- **Visibilidade:** manter o repositório privado. Não tornar público sem autorização explícita de David.
- **GitHub:** [alan-miranda94/minhas-skills](https://github.com/alan-miranda94/minhas-skills), criado e consultado com visibilidade `PRIVATE` em 24/11/2026.

## Conteúdo

| Skill | Função |
| --- | --- |
| [vtsd](skills/vtsd/SKILL.md) | Orquestração e diagnóstico do método Venda Todo Santo Dia |
| [vtsd-produto](skills/vtsd-produto/SKILL.md) | Concepção, validação e estrutura do produto |
| [vtsd-precificacao](skills/vtsd-precificacao/SKILL.md) | Preço, custos, CAC e margem |
| [vtsd-big-idea](skills/vtsd-big-idea/SKILL.md) | Big idea e títulos por nível de consciência |
| [vtsd-vsl](skills/vtsd-vsl/SKILL.md) | Roteiro do vídeo de vendas |
| [vtsd-anuncios](skills/vtsd-anuncios/SKILL.md) | Banco de anúncios e criativos |
| [vtsd-funil](skills/vtsd-funil/SKILL.md) | Isca, e-mails, remarketing e página de vendas |
| [vtsd-picos](skills/vtsd-picos/SKILL.md) | Promoções, eventos e picos de vendas |
| [shorts-magneticos](skills/shorts-magneticos/SKILL.md) | Roteiros de vídeos curtos para YouTube |
| [roteiros-magneticos-longos](skills/roteiros-magneticos-longos/SKILL.md) | Roteiros de vídeos longos para YouTube |
| [corte-narrado](skills/corte-narrado/SKILL.md) | Reel de corte de podcast + opinião narrada na voz clonada (ElevenLabs + Remotion) |
| [instagram-download](skills/instagram-download/SKILL.md) | Download de reels, vídeos, fotos e carrosséis do Instagram com o método do cobalt.tools ([ig_download.py](skills/instagram-download/scripts/ig_download.py)) |
| [yt-dlp](skills/yt-dlp/SKILL.md) | Download de vídeos, áudios, legendas, thumbnails e metadados do YouTube e +1000 sites com o yt-dlp |

Cada pasta em `skills/` contém uma skill independente com seu `SKILL.md`. A skill de precificação também inclui [preco.py](skills/vtsd-precificacao/preco.py), uma calculadora em Python que usa somente a biblioteca padrão.

Para executar a calculadora a partir da raiz deste repositório:

```sh
python skills/vtsd-precificacao/preco.py --preco 297 --vendas-dia 27
python skills/vtsd-precificacao/preco.py --comparar 97:51 297:27 497:20 797:13
```

Os comandos dentro do `SKILL.md` de precificação foram preservados da origem e pressupõem a skill em `.opencode/skills/vtsd-precificacao/`. Neste acervo, utilize os caminhos acima. A execução depende de Python 3 disponível no ambiente.

## Origem e manutenção

Importação inicial em **24/11/2026**, a partir de `.opencode/skills/` da central Imporio Miranda:

- As 10 skills e a calculadora foram copiadas sem modificar seu conteúdo.
- A `vtsd-vsl` estava em `vtsd-precificacao/vtsd-vsl/` e foi organizada como pasta irmã das demais skills apenas neste repositório.
- As cópias das duas skills de roteiros em `voce_no_apocalipse/.agents/skills/` eram idênticas às da central na comparação SHA-256 inicial.
- Os arquivos de origem não são movidos ou sincronizados automaticamente. Este repositório é o acervo versionado; alterações futuras e sua distribuição aos projetos devem ser deliberadas.
- O método Venda Todo Santo Dia é atribuído a Leandro Ladeira nos materiais. Preservar essas referências não implica titularidade sobre o método ou seus materiais oficiais.
- Nenhuma licença de código aberto foi concedida nesta importação. Não redistribuir materiais de terceiros sem verificar os direitos aplicáveis.

## Estado e continuidade — 24/11/2026

**Decisão de David:** reunir as skills VTSD, Shorts Magnéticos e Roteiros Magnéticos Longos em um único repositório privado.

**Escopo:** 10 skills e a calculadora; não inclui outras skills, aplicações, materiais oficiais dos cursos, credenciais ou configurações da central.

**Verificações da entrega:**

- 10 skills com nome e descrição no frontmatter conferidos; 11 arquivos importados, incluindo a calculadora.
- Comparação SHA-256 aprovada para todos os arquivos importados: conteúdo idêntico à origem.
- Links Markdown locais conferidos, sem referências quebradas.
- Triagem por padrões comuns de credenciais nos arquivos importados sem ocorrências; não equivale a uma auditoria exaustiva de segurança.
- Calculadora executada com Python 3.12 em um cenário simples e no comparativo de quatro preços; ambos concluídos sem erro. Isso não valida resultados comerciais nem cobre todas as entradas possíveis.
- Git inicializado somente nesta pasta, na branch `main`; a central permanece sem Git próprio.
- Repositório remoto consultado após a criação: `isPrivate: true`, `visibility: PRIVATE`.

**Limitações:** não foram executados fluxos de geração de conteúdo nem testes de comportamento das skills em assistentes. Não houve instalação, sincronização com outros projetos ou concessão de acesso a colaboradores.

**Próximo passo:** manter novas revisões neste acervo e decidir, caso necessário, quais projetos devem receber cada atualização. Não há sincronização ou publicação pública autorizada.

## Atualização — 06/12/2026: skill `corte-narrado`

**Decisão de David:** salvar o formato do vídeo 02 do Instagram (corte de podcast num player + opinião narrada na voz clonada da ElevenLabs + CTA de comentário) e versioná-lo neste acervo.

- Origem: `.agents/skills/corte-narrado/` da central (cópia idêntica; a central continua sendo a instalação usada pelos agentes, com junção em `.claude/skills`).
- Conteúdo: `SKILL.md`, `scripts/acelerar_voz.py`, `scripts/palavras_whisper.py` e `referencia/` (código Remotion do vídeo e da capa do 02, pedido de voz e `package.json`). Sem vídeos, imagens, `.env` ou credenciais; o `voice_id` da voz clonada aparece como identificador, não é segredo.
- Verificações: frontmatter conferido; `acelerar_voz.py` testado na narração do vídeo 02 (tempos idênticos aos usados no render aprovado); busca por padrões de credenciais sem ocorrências. `palavras_whisper.py` não foi executado nesta cópia.
- Limitação: o código de referência aponta para caminhos do projeto `MEU_INSTAGRAM/cortes/02/` e depende do `node_modules` do `v2-prototipo` via junção.

## instagram-download — 08/12/2026

**Pedido de David:** analisar como o cobalt.tools baixa vídeos do Instagram e transformar o método em skill.

- **Entrega:** `skills/instagram-download/SKILL.md` e `scripts/ig_download.py`. O script usa só a biblioteca padrão do Python e reimplementa a cadeia do cobalt (`api/src/processing/services/instagram.js`, branch `main` lida em 08/12/2026): API mobile (oembed → media info), página embed e GraphQL `doc_id 8845758582119845`. Tem fallback opcional para uma instância própria do cobalt (`--cobalt`) e para o yt-dlp (`--ytdlp`).
- **Instalação:** cópia em `~/.claude/skills/instagram-download/`.
- **Verificações:** testado sem cookies em posts públicos. O vídeo único (`p/aye83DjauH`) e o carrossel de 3 vídeos (`p/BQ0eAlwhDrw`) funcionaram via embed. O download real gerou MP4 H.264 640×640. A API mobile anônima respondeu 403 e o GraphQL anônimo respondeu 401.
- **Não testado:** cookies, stories, links `/share/`, instância Docker do cobalt e fallback do yt-dlp.
- **Limitação:** a instância pública `api.cobalt.tools` exige Turnstile/JWT e não deve ser automatizada sem permissão.
- **Próximo passo:** testar com `--cookies` num reel recente para confirmar a resolução máxima pela API mobile autenticada.

## yt-dlp — 18/12/2026

**Pedido de David:** colocar a skill de download do YouTube neste acervo.

- **Origem:** `~/.claude/skills/yt-dlp/SKILL.md` (cópia idêntica; a instalação em `~/.claude/skills/` continua sendo a usada pelos agentes).
- **Conteúdo:** apenas `SKILL.md` (regras e receitas de comando). Sem scripts, credenciais ou `.env`.
- **Verificações:** frontmatter (`name`, `description`) conferido; busca por padrões de credenciais sem ocorrências.
- **Limitação:** a skill pressupõe `yt-dlp` instalado via pip e FFmpeg em `C:\ffmpeg\ffmpeg.exe`; nenhum download foi executado nesta cópia.
