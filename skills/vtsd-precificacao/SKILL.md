---
name: vtsd-precificacao
description: >-
  Definir o preço de um infoproduto no perpétuo pelo método Venda Todo Santo
  Dia, combinando precificação intangível (formato, promessa, autoridade,
  confiança) e tangível (gateway, reembolso, imposto, CAC, custos fixos,
  reinvestimento, margem para melhorar oferta). Use quando o usuário perguntar
  "quanto cobrar", "meu preço está certo", "qual CAC posso pagar", "quanto
  posso gastar por venda" ou quiser comparar cenários de preço.
---

# vtsd-precificacao — preço justo no perpétuo

Dois erros clássicos: cobrar o máximo que o público aguenta ou o mínimo para
"ganhar em escala". O alvo é o **valor justo**: o negócio funciona, lucra e
escala. Nunca precifique copiando o concorrente — você não conhece os custos
dele. O preço também é estratégia.

## Parte 1 — Valor percebido (intangível)

Avalie com o usuário, nesta ordem:

1. **Formato**: há âncoras inevitáveis. E-book é comparado a livro
   (R$ 40–60). Levante a faixa do formato escolhido.
2. **Proposta (promessa)**: o valor depende da mudança na vida. "Como fazer
   brigadeiro" vale menos que "renda fixa vendendo brigadeiro".
3. **Autoridade**: influencia todo o resto. Sem a autoridade de um Tony
   Robbins, não cobre como ele. Autoridade se constrói em anos.
4. **Confiança**: compensa a falta de autoridade. Vem de como você se
   comunica (roupa, fala, ambiente, história) e, principalmente, de conteúdo
   gratuito para a base da pirâmide.

## Parte 2 — Conta tangível (modelo da planilha do curso)

Premissas padrão da planilha (ajuste com o usuário):

| Item | Padrão |
| --- | --- |
| Taxa do gateway | 10% do preço |
| Margem de reembolso | 5% |
| Imposto | 10% |
| Taxa fixa por venda (hospedagem de vídeo) | R$ 2,49 |
| ROI-alvo da mídia | 1,5 → CAC máx. = preço ÷ (1 + ROI) = 40% do preço |
| Reinvestimento | 20% do preço |
| Margem para Melhorar Oferta (MMO) | 3% — reserva para bônus/picos |
| Custos fixos anuais | funcionário, pró-labore, internet/luz, e-mail, hospedagem |

Lucro líquido por unidade = preço − CAC − variáveis − (fixo anual ÷ vendas
no ano) − MMO − reinvestimento.

Rode a calculadora:

```
python .opencode/skills/vtsd-precificacao/preco.py --preco 297 --vendas-dia 27
python .opencode/skills/vtsd-precificacao/preco.py --comparar 97:51 297:27 497:20 797:13
```

Flags opcionais: `--roi`, `--gateway`, `--reembolso`, `--imposto`,
`--taxa-fixa`, `--reinvest`, `--mmo`, `--fixo-anual`.

## Leitura dos resultados

- No exemplo do curso, subir de R$ 97 para R$ 497 reduz vendas/dia de 51
  para 20, mas o saldo anual mais que dobra; R$ 797 com 13/dia rende pouco a
  mais que R$ 497. Mostre ao usuário a curva, não só um número.
- Produto barato quase não deixa lucro unitário (≈4,6% a R$ 97): qualquer
  piora no CAC quebra o negócio.
- O **CAC máximo** é o número que o gestor de tráfego precisa conhecer.
- O remarketing (`vtsd-funil`) precisa caber dentro desse CAC.
- A MMO é o que financia bônus e picos (`vtsd-picos`) sem destruir margem.

## Saída esperada

Faixa de preço pelo valor percebido, tabela comparativa de 3–4 preços, CAC
máximo por venda, lucro unitário e saldo anual, e recomendação justificada.
