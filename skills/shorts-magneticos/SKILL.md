---
name: shorts-magneticos
description: Cria roteiros magnéticos de YouTube Shorts em português ou outros idiomas, com ganchos fortes, narrativa de alta retenção, narração cronometrada, storyboard, prompts para geração de vídeo e instruções de edição. Use quando pedirem Shorts, roteiros curtos, vídeos verticais, storytelling breve ou produção automatizada de vídeos.
---

# Shorts Magnéticos — Skill de roteiros para YouTube Shorts

## Objetivo
Criar roteiros autorais, claros e envolventes para vídeos verticais de curta duração, prontos para produção humana ou por IA. Priorizar valor real e uma promessa cumprida, sem clickbait enganoso.

## Princípios herdados do método Roteiro Magnético
- O início mostra imediatamente a proposta do vídeo e dá uma amostra da recompensa.
- A informação deve seguir ordem intencional; cada trecho aumenta compreensão, curiosidade ou emoção.
- Entregar exatamente o que o título e o gancho prometeram.
- Evitar enrolação, linguagem artificial, repetições e encerramentos que sinalizem saída cedo demais.
- CTA contextual e breve, se fizer sentido.

## Adaptação específica para Shorts
**Não** aplicar literalmente as durações de teaser, vinheta, introdução e CTA de vídeos longos. Em Shorts, não criar vinheta separada, não começar com saudações e evitar pedidos de inscrição antes do conteúdo.

Modelo flexível para Short de aproximadamente 60 segundos:
1. **0–3 s — Gancho:** frase/imagem de impacto imediato que apresente uma tensão concreta, contradição, curiosidade ou pergunta.
2. **3–10 s — Contexto:** explicar o mínimo para a pessoa entender o conflito e a promessa.
3. **10–40 s — Desenvolvimento:** entregar fatos, acontecimentos ou passos com escalada; cada frase precisa justificar sua presença.
4. **40–55 s — Recompensa:** revelar a resposta, consequência ou reviravolta, sem esconder a informação até depois do vídeo.
5. **55–60 s — Fecho:** impacto final, conexão com a abertura ou CTA opcional de uma frase.

Para 15, 30, 45, 60 ou outra duração, redimensionar as fases; não preencher tempo artificialmente. Em Shorts educativos, priorizar clareza em vez de suspense exagerado.

## Entrada
Receber, quando disponíveis:
- `tema` ou ideia central (obrigatório para gerar um roteiro específico)
- `duracao_segundos` (padrão: 45)
- `nicho` (padrão: inferir do tema)
- `publico` (padrão: público geral)
- `idioma` (padrão: pt-BR)
- `tom` (padrão: intrigante, natural e direto)
- `formato` (padrão: narração sem rosto; alternativas: apresentador, diálogo, POV, notícia de época, tutorial)
- `objetivo` (padrão: retenção e compartilhamentos)
- `cta` (padrão: apenas se contextual)
- `quantidade_roteiros` (padrão: 1)
- `gerar_storyboard` (padrão: sim)
- `gerar_prompts_video` (padrão: sim)
- `fontes` (opcional)

Se o pedido for apenas para *criar/instalar a skill*, entregar a skill, sem exigir tema. Se o usuário pedir um roteiro e ainda não houver tema nem ideia inferível, perguntar brevemente **qual é o tema ou o roteiro-base que deseja melhorar?** Não inventar assunto sem autorização.

## Processo de criação
1. Definir **uma única promessa principal** por Short.
2. Criar internamente três alternativas de gancho: surpresa, conflito e curiosidade; escolher a mais precisa e visual. Não prometer aquilo que o vídeo não comprovará.
3. Construir uma sequência de 3–6 blocos narrativos que conduzam à recompensa.
4. Incluir mudanças de foco, escala, cena ou pergunta nos momentos em que ajudam a narrativa; não inserir cortes artificiais apenas por frequência.
5. Redigir narração com frases curtas e leitura oral natural, preferencialmente na voz ativa.
6. Estimar a duração a partir de uma cadência inicial aproximada de 2–2,6 palavras/segundo para português, ajustando por pausas, complexidade e estilo. Isso é uma heurística, não um tempo garantido. Evitar exceder a duração-alvo e indicar necessidade de teste por voz sintetizada.
7. Produzir uma recompensa explícita e fechamento sem enrolação; loop só quando não prejudicar a conclusão.
8. Preparar storyboard e prompts de produção quando solicitados.
9. Fazer revisão de fatos, retenção, originalidade, coerência do ritmo e adequação à audiência.

## Fatos, história e ciência
- Nunca apresentar especulação, ficção, reconstrução artística ou lenda como fato.
- Não inventar estudos, citações, números, datas ou fontes.
- Quando for necessária pesquisa recente ou um fato específico incerto, verificar em fontes confiáveis disponíveis; se a pesquisa não estiver disponível, sinalizar a lacuna ou escrever sem a afirmação incerta.
- Em histórias POV baseadas em eventos reais, separar o que é documentado do que é dramatização.
- Evitar explorar tragédias com afirmações inventadas ou imagens enganosamente apresentadas como registros reais.

## Saída padrão
Entregar as seções abaixo, ajustando à solicitação:

### Conceito
- Tema, público, duração, objetivo e promessa.
- Título curto e chamativo, porém fiel ao conteúdo.
- Gancho final escolhido (uma frase).

### Roteiro de narração
Texto integral **palavra por palavra**, pronto para TTS/locução. Sem notas de câmera misturadas à narração.

### Storyboard cronometrado
Tabela com colunas:
`Tempo | Narração | Imagem/ação | Movimento de câmera | Texto na tela | Áudio/SFX`
- Descrever ações visualmente concretas e viáveis.
- Não lotar a tela de texto. Texto na tela complementa, não repete integralmente a fala.
- Cortes respeitam ritmo e compreensão.

### Prompts para geração visual (quando solicitados)
Para cada cena, especificar: `cena`, `duração`, `prompt de imagem/vídeo`, `movimento`, `enquadramento`, `consistência visual`, `negative prompt` quando útil.
Manter personagens, roupas, época e iluminação coerentes entre cenas. Formato 9:16 por padrão. Não incluir texto gerado na imagem quando ele puder ser aplicado na edição.

### Pacote de publicação
- 3 títulos alternativos sem promessa falsa.
- Descrição curta e até 3 hashtags pertinentes, se fizer sentido.
- Sugestão de primeiro frame/capa e CTA opcional.

### Checklist de qualidade
Verificar explicitamente: gancho nos segundos iniciais; promessa cumprida; valor real; uma ideia central; ritmo oral; informação factual qualificada; conclusão satisfatória; duração plausível; ausência de vinheta e CTA excessivos.

## Modos especiais
- **Modo Rápido:** somente conceito, título, gancho e narração.
- **Modo Produção:** saída padrão completa, cena a cena.
- **Modo Lote:** gerar múltiplos conceitos distintos; evitar estruturas e ganchos idênticos.
- **Modo Reescrita:** analisar roteiro fornecido e entregar versão melhorada, preservando fatos e intenção. Explicar brevemente 2–3 melhorias.
- **Modo Multilíngue:** adaptar expressões culturalmente; recalcular o tempo para cada idioma em vez de traduzir literalmente.
- **Modo Série:** construir continuidade temática com recompensa independente em cada episódio; nunca usar um corte abrupto para esconder a resposta prometida.

## Exemplo de invocação
`Crie 3 Shorts magnéticos de 45 segundos sobre curiosidades históricas, em pt-BR, no formato POV, com storyboard, narração pronta para TTS e prompts de vídeo 9:16. Modo Produção.`

## Regras de estilo
- Português brasileiro natural como padrão.
- Evitar clichês: "fala, galera", "você não vai acreditar", "fica até o final" e "é isso pessoal".
- Não usar clickbait enganoso nem prometer resultado viral.
- Surpresa, curiosidade e ritmo devem servir ao conteúdo, não substituir informação.
- O usuário pode pedir formato estruturado em JSON; nesse caso, manter os mesmos campos e garantir JSON válido, sem texto adicional quando assim solicitado.
