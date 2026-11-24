"""Calculadora de precificação tangível do método Venda Todo Santo Dia.

Reproduz a lógica da planilha "Precificação tangível" do curso.
"""
import argparse
import sys

sys.stdout.reconfigure(encoding="utf-8")

FIXO_ANUAL_PADRAO = 19200 + 60000 + 4200 + 3600 + 600  # funcionário, pró-labore, luz/internet, e-mail, hospedagem


def calcular(preco, vendas_dia, a):
    vendas_ano = vendas_dia * 365
    cac = preco / (1 + a.roi)
    variavel = preco * (a.gateway + a.reembolso + a.imposto) + a.taxa_fixa
    fixo = a.fixo_anual / vendas_ano
    mmo = preco * a.mmo
    reinvest = preco * a.reinvest
    lucro = preco - cac - variavel - fixo - mmo - reinvest
    return {
        "preco": preco,
        "vendas_dia": vendas_dia,
        "vendas_ano": vendas_ano,
        "cac": cac,
        "variavel": variavel,
        "fixo": fixo,
        "mmo": mmo,
        "reinvest": reinvest,
        "lucro": lucro,
        "faturamento": preco * vendas_ano,
        "saldo": (lucro + reinvest) * vendas_ano,
        "reinvest_ano": reinvest * vendas_ano,
        "mmo_ano": mmo * vendas_ano,
    }


def brl(v):
    return f"R$ {v:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")


def detalhar(r):
    p = r["preco"]
    linhas = [
        ("CAC máximo (mídia)", r["cac"]),
        ("Custos variáveis", r["variavel"]),
        ("Custo fixo rateado", r["fixo"]),
        ("Margem p/ melhorar oferta", r["mmo"]),
        ("Reinvestimento", r["reinvest"]),
        ("Lucro líquido", r["lucro"]),
    ]
    print(f"\nPreço {brl(p)} | {r['vendas_dia']} vendas/dia | {r['vendas_ano']} vendas/ano")
    for nome, v in linhas:
        print(f"  {nome:<28}{brl(v):>14}  {v / p:6.1%}")
    print(f"  {'Faturamento anual':<28}{brl(r['faturamento']):>14}")
    print(f"  {'Caixa p/ reinvestir (ano)':<28}{brl(r['reinvest_ano']):>14}")
    print(f"  {'Lucro líquido anual':<28}{brl(r['lucro'] * r['vendas_ano']):>14}")
    print(f"  {'Saldo de caixa (lucro+reinv.)':<28}{brl(r['saldo']):>14}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--preco", type=float)
    ap.add_argument("--vendas-dia", type=float)
    ap.add_argument("--comparar", nargs="+", help="lista preco:vendas_dia")
    ap.add_argument("--roi", type=float, default=1.5)
    ap.add_argument("--gateway", type=float, default=0.10)
    ap.add_argument("--reembolso", type=float, default=0.05)
    ap.add_argument("--imposto", type=float, default=0.10)
    ap.add_argument("--taxa-fixa", type=float, default=2.49)
    ap.add_argument("--reinvest", type=float, default=0.20)
    ap.add_argument("--mmo", type=float, default=0.03)
    ap.add_argument("--fixo-anual", type=float, default=FIXO_ANUAL_PADRAO)
    a = ap.parse_args()

    cenarios = []
    if a.comparar:
        for c in a.comparar:
            p, v = c.split(":")
            cenarios.append((float(p), float(v)))
    elif a.preco and a.vendas_dia:
        cenarios.append((a.preco, a.vendas_dia))
    else:
        ap.error("use --preco e --vendas-dia, ou --comparar")

    resultados = [calcular(p, v, a) for p, v in cenarios]
    for r in resultados:
        detalhar(r)

    if len(resultados) > 1:
        print("\nComparativo")
        print(f"  {'Preço':>10} {'Vendas/ano':>11} {'Lucro/un':>12} {'Lucro anual':>16}")
        for r in resultados:
            print(f"  {brl(r['preco']):>10} {r['vendas_ano']:>11.0f} {brl(r['lucro']):>12} {brl(r['lucro'] * r['vendas_ano']):>16}")
        melhor = max(resultados, key=lambda r: r["lucro"] * r["vendas_ano"])
        print(f"\nMaior lucro anual: {brl(melhor['preco'])}")


if __name__ == "__main__":
    main()
