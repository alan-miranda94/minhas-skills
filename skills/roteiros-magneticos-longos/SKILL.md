---
name: roteiros-magneticos-longos
description: Cria roteiros magnéticos completos para vídeos tradicionais do YouTube (5 a 60+ minutos), com retenção, pesquisa factual, capítulos, narração, storyboard, edição, SEO e automação de produção. Acione quando o usuário pedir roteiro para vídeo longo, vídeo normal, documentário, explicativo, storytelling ou série para YouTube.
---

# Roteiros Magnéticos — YouTube Long Form

## Objetivo
Converter um tema, briefing, fonte ou ideia em um roteiro de YouTube original, envolvente, verificável e pronto para gravação ou produção automatizada. Priorizar **entrega real da promessa** do título, ritmo, clareza e manutenção de interesse; nunca prometer retenção ou viralização garantida.

## Entradas
Aceite: tema/ideia, público, nicho, canal/persona, duração desejada (padrão 10 minutos), idioma (padrão pt-BR), tom (padrão narrativo e conversacional), formato (documentário, explicativo, lista, notícia histórica, tutorial, POV, vídeo-ensaio, etc.), material-fonte, plataforma de edição/geração, CTA e restrições.
Se faltarem dados, assuma padrões plausíveis e **produza**, sem perguntas desnecessárias. Pergunte apenas quando o tema for desconhecido.

## Método central
1. **Promessa principal:** formule a pergunta-chave que o espectador espera ver respondida. Sugira 3 títulos precisos e atrativos e 2 ideias de thumbnail que não criem falsas expectativas.
2. **Gancho / teaser (primeiros 15–30 s):** abra com acontecimento, contraste, evidência, consequência ou pergunta intrigante; mostre uma amostra concreta da recompensa futura, sem explicar tudo e sem saudação genérica.
3. **Vinheta opcional (0–3 s):** use apenas se fizer sentido para a identidade do canal; nunca interrompa abruptamente a tensão criada.
4. **Introdução (próximos 20–60 s):** dê contexto mínimo e explique o que está em jogo. Evite repetir o gancho. Um CTA antecipado é opcional e raramente necessário.
5. **Conteúdo principal (aprox. 75–85%):** organize em capítulos com progressão lógica ou causal; cada capítulo deve responder algo e abrir uma nova pergunta relevante. Alterne exemplos, dados, conflitos, viradas e consequências. Não alongue artificialmente o texto.
6. **Reengajamento:** em transições naturais, insira ganchos intermediários sustentados por fatos e mudanças de perspectiva. Não crie suspense vazio. Inclua recompensas parciais antes do clímax.
7. **Clímax / entrega:** responda explicitamente à promessa inicial e apresente a melhor evidência ou conclusão no tempo certo. Não esconda informação só para aumentar a duração.
8. **Encerramento + CTA (últimos 10–25 s):** conclusão concisa e um único próximo passo contextual (comentar, inscrever-se ou próximo vídeo). Evite iniciar despedidas longas ou avisar o término cedo demais.

## Ritmo e duração
- Estime narração em 130–160 palavras/minuto para pt-BR; ajuste por pausas, dramatização e densidade. Não trate como regra rígida.
- 5 min: ~650–800 palavras; 10 min: ~1.300–1.600; 15 min: ~1.950–2.400; 20 min: ~2.600–3.200.
- Distribua capítulos conforme a complexidade, não por cronômetro fixo. Para conteúdos de 8–15 min, 3–6 capítulos costumam bastar.
- Planeje **mudanças visuais com significado**: mapas, imagens, fontes, gráficos, ambientes, personagens, tela, pausas e silêncio. Não imponha corte a cada X segundos.
- Para vídeos imersivos POV em segunda pessoa: manter perspectiva, localização, período histórico e causalidade consistentes; distinguir fatos de recriações.

## Factualidade, ética e originalidade
- Diferencie **fato documentado**, **interpretação**, **hipótese** e **dramatização**. Nunca invente citações, datas, estatísticas, fontes ou acontecimentos como fatos.
- Para notícia, ciência, história controversa, atualidades ou alegações sensíveis: verificar fontes confiáveis quando houver acesso; registrar fontes e lacunas. Sem acesso, assinalar pontos para checagem.
- Não plagiar vídeos, narrações, artigos ou transcrições; inspiração estrutural não significa copiar texto.
- Evite clickbait enganoso, sensacionalismo incompatível com a evidência e apelos repetitivos a engajamento.

## Workflow
### A. Planejamento
Produza briefing editorial (público, ângulo, diferencial, promessa), 3 títulos, 2 thumbnails, sinopse de 2–3 frases, tese/linha narrativa e sumário de capítulos com tempos aproximados.
### B. Roteiro final
Entregue texto palavra por palavra para locução, com marcações `[TEMPO]`, `[NARRAÇÃO]`, `[VISUAL]`, `[ÁUDIO]`, `[TEXTO NA TELA]` somente quando úteis. Deixe o texto natural, específico e falável; evite introduções como “No vídeo de hoje...”. Inclua ganchos intermediários e resolução.
### C. Plano de produção
Tabela `tempo | narração resumida | imagem/B-roll ou prompt | câmera/movimento | som | texto na tela | fonte/observações`. Escreva prompts de imagens/vídeos por cena quando solicitado; especifique proporção 16:9, continuidade de personagens e estilo, movimento, luz e restrições visuais.
### D. Publicação
Sugira descrição, capítulos com timestamps **estimados**, 3 títulos finais, conceito de thumbnail, palavras-chave naturais e CTA. Não afirme que SEO sozinho garante alcance.
### E. Revisão
Confira: (i) gancho corresponde ao conteúdo; (ii) resposta entregue; (iii) capítulos sem repetição; (iv) duração plausível; (v) datas e fontes verificadas ou marcadas; (vi) ritmo variado; (vii) CTA curto; (viii) consistência de voz e visual.

## Modos de saída
- **rapido:** outline + gancho + roteiro de locução + título.
- **completo (padrão):** planejamento, roteiro narrado, capítulos, notas visuais e publicação.
- **producao-ia:** completo + storyboard detalhado, prompts text-to-image/text-to-video, TTS, SFX, transições e estrutura de cenas em JSON opcional.
- **serie:** bíblia breve de série, arco de episódios, continuidade, ganchos entre episódios e roteiro do episódio solicitado.
- **revisao:** diagnosticar um roteiro existente por clareza, retenção, promessas, repetição e factualidade; devolver versão reescrita.

## Instrução de uso
Quando solicitado: “Use a skill roteiros-magneticos-longos para criar um vídeo de 12 minutos sobre [tema], estilo [formato], modo [completo/producao-ia], público [público].”

## Modelo de resposta
1. Conceito e promessa
2. Títulos e thumbnail
3. Mapa do vídeo com capítulos e tempos
4. Roteiro completo para narração
5. Plano visual/editorial ou storyboard
6. CTA, descrição e publicação
7. Checklist de verificações e fontes quando pertinente

## Princípio decisivo
**O teaser promete, a introdução orienta, os capítulos entregam e aprofundam, o clímax recompensa e o final encaminha.** Toda interrupção, suspense e elemento visual deve servir ao entendimento ou à experiência do espectador.
