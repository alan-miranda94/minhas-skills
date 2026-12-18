---
name: instagram-download
description: Baixa reels, vídeos, fotos e carrosséis do Instagram com a mesma cadeia de estratégias do cobalt.tools (API mobile, página embed e GraphQL), em um script Python sem dependências, com fallback para uma instância própria do cobalt ou para o yt-dlp. Use quando pedirem "baixar reel", "baixar vídeo do Instagram", "baixar carrossel/fotos do Instagram", "pegar o mp4 desse post", "igual ao cobalt", ou quando o yt-dlp falhar em um link do Instagram.
---

# Instagram download (método cobalt)

Script: `scripts/ig_download.py` (Python 3.8+, só biblioteca padrão). Rode-o pelo caminho absoluto desta skill e salve na pasta do projeto atual.

```powershell
python "<pasta-da-skill>\scripts\ig_download.py" "URL" -o ".\downloads"
```

Ele imprime o caminho final de cada arquivo no stdout. O log vai para o stderr.

## Como o cobalt faz (e o script replica)

O cobalt (`imputnet/cobalt`, `api/src/processing/services/instagram.js`) não usa uma biblioteca de download. Ele tenta fontes do próprio Instagram, em ordem, até uma devolver a mídia:

1. **Link de compartilhamento** (`/share/...`): segue o redirect com `User-Agent: curl/7.88.1`. Com UA de navegador, o Instagram devolve HTML em vez do redirect.
2. **API mobile:** `GET i.instagram.com/api/v1/oembed/?url=...` devolve o `media_id`. Depois, `GET i.instagram.com/api/v1/media/{media_id}/info/` com UA do app Android (`Instagram 275.0.0.27.98 Android ...`). Tenta anônimo e depois com cookie. Escolhe o `video_versions` de maior área.
3. **Página embed:** `GET www.instagram.com/p/{shortcode}/embed/captioned/`. Extrai o JSON com a regex `"init",\[\],\[(.*?)\]\],` e lê `contextJSON.gql_data.shortcode_media` (`video_url` / `display_url` / `edge_sidecar_to_children`).
4. **GraphQL web:** `POST www.instagram.com/graphql/query` com `doc_id=8845758582119845` (`PolarisPostActionLoadPostQueryQuery`), token LSD raspado da página e `x-ig-app-id: 936619743392459`.
5. Se nada funcionar, o cobalt diagnostica o motivo: post privado (`content.post.private`) ou restrição de idade (`content.post.age`).

Carrossel vira várias mídias (`instagram_{shortcode}_1.mp4`, `_2.jpg`...). Stories exigem cookie de conta logada.

## Receitas

| Objetivo | Comando |
|---|---|
| Baixar reel/post/carrossel | `python ig_download.py "URL" -o ".\downloads"` |
| Só listar as URLs diretas (não baixa) | `python ig_download.py "URL" --json` |
| Só os vídeos de um carrossel | `python ig_download.py "URL" --only video` |
| Post que exige login | `python ig_download.py "URL" --cookies cookies.txt` (Netscape) |
| Fallback para yt-dlp com cookies do navegador | `python ig_download.py "URL" --ytdlp --browser chrome` |
| Usar uma instância própria do cobalt | `python ig_download.py "URL" --cobalt http://localhost:9000` |
| Diagnosticar uma estratégia | `python ig_download.py "URL" --strategy embed --json` |

## Instância própria do cobalt (opcional)

A instância pública `api.cobalt.tools` usa proteção contra bots (Turnstile + JWT). A documentação diz que ela **não** deve ser usada por outros projetos sem permissão. Não automatize contra ela. Para usar o cobalt completo, suba uma instância local (exige Docker em execução; confirme com David antes, porque baixa a imagem):

```powershell
docker run -d --name cobalt -p 9000:9000 -e API_URL=http://localhost:9000/ ghcr.io/imputnet/cobalt:11
```

Contrato da API: `POST /` com `Accept` e `Content-Type: application/json`, corpo `{"url": "...", "videoQuality": "max"}`. A resposta tem `status`: `tunnel`/`redirect` (campos `url` e `filename`), `picker` (lista `picker[]` com `type` e `url`) ou `error` (`error.code`). Cookies do Instagram vão em `COOKIE_PATH=/cookies.json`.

## Regras

- Coloque a URL entre aspas (`?` e `&` quebram no PowerShell).
- As URLs do CDN (`fbcdn.net`) expiram em horas. Baixe logo e não salve a URL como referência permanente.
- Sem cookie, a qualidade costuma ser a do embed (por exemplo, 640 px). Para a melhor resolução, use `--cookies` (a API mobile autenticada devolve todas as versões) ou `--ytdlp`.
- Nunca peça, leia ou exponha o conteúdo de cookies e tokens. Cookies são da conta de David e ficam fora de repositórios.
- Baixe só conteúdo que David tem direito de usar (próprio, licenciado ou para referência interna). Não republique conteúdo de terceiros como se fosse dele.
- Erros 401/403/429 repetidos indicam bloqueio do IP ou mudança no Instagram. Não insista em loop: tente `--ytdlp`, cookies ou a instância do cobalt.

## Manutenção

`doc_id`, `x-ig-app-id` e o UA mobile são constantes no topo do script, copiadas do cobalt. Quando uma estratégia parar de funcionar, compare com a versão atual de `api/src/processing/services/instagram.js` no GitHub do cobalt e atualize as constantes.

Teste de 08/12/2026, sem cookies, num IP residencial: a API mobile anônima respondeu 403, a página embed funcionou para vídeo único e carrossel, e o GraphQL anônimo respondeu 401. Hoje, sem login, a estratégia que de fato entrega é a embed.
