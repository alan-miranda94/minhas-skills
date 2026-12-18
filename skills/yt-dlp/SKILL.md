---
name: yt-dlp
description: Baixa vídeos, áudios, legendas, thumbnails e metadados do YouTube, Instagram, TikTok, X/Twitter, Vimeo e +1000 sites com o yt-dlp. Use quando pedirem "baixar vídeo", "download do YouTube", "extrair áudio/mp3 de um link", "baixar legenda/transcrição", "baixar playlist", "pegar thumbnail", "baixar reel/tiktok", ou passarem um link de vídeo para usar como material.
---

# yt-dlp

CLI já instalada (`yt-dlp`, via pip). FFmpeg disponível em `C:\ffmpeg\ffmpeg.exe` (necessário para juntar vídeo+áudio e converter).

## Regras
- Sempre coloque a URL entre aspas (`&`, `?` quebram no PowerShell).
- Salve na pasta do projeto atual, ex.: `-P ".\downloads"`, com nome limpo: `-o "%(title).80B [%(id)s].%(ext)s"`.
- Antes de baixar algo grande/playlist, inspecione: `yt-dlp -F "URL"` (formatos) ou `yt-dlp --flat-playlist --print "%(title)s" "URL"`.
- Se falhar com erro de extração/403, atualize primeiro: `python -m pip install -U "yt-dlp[default]"`.
- Conteúdo que exige login (Instagram privado, idade): `--cookies-from-browser chrome` (ou `edge`, `firefox`).
- Baixe só conteúdo que o usuário tem direito de usar.

## Receitas
| Objetivo | Comando |
|---|---|
| Vídeo melhor qualidade em MP4 | `yt-dlp -f "bv*+ba/b" --merge-output-format mp4 "URL"` |
| Limitar a 1080p | `yt-dlp -f "bv*[height<=1080]+ba/b[height<=1080]" --merge-output-format mp4 "URL"` |
| MP4 compatível (H.264) para edição/Remotion/HyperFrames | `yt-dlp -S "vcodec:h264,res:1080,acodec:m4a" --merge-output-format mp4 "URL"` |
| Só áudio MP3 | `yt-dlp -x --audio-format mp3 --audio-quality 0 "URL"` |
| Só áudio WAV (transcrição) | `yt-dlp -x --audio-format wav "URL"` |
| Trecho do vídeo | `yt-dlp --download-sections "*00:01:30-00:02:45" --force-keyframes-at-cuts "URL"` |
| Legendas (sem vídeo) | `yt-dlp --skip-download --write-subs --write-auto-subs --sub-langs "pt.*,en.*" --convert-subs srt "URL"` |
| Thumbnail | `yt-dlp --skip-download --write-thumbnail --convert-thumbnails jpg "URL"` |
| Metadados JSON | `yt-dlp -j --skip-download "URL"` |
| Playlist / canal | `yt-dlp -o "%(playlist_index)03d - %(title).80B.%(ext)s" "URL"` (use `-I 1:10` para limitar) |
| Pesquisa no YouTube | `yt-dlp "ytsearch5:termo" --flat-playlist --print "%(title)s | %(url)s"` |
| Vários links | `yt-dlp -a links.txt` |

## Depois do download
Informe o caminho final do arquivo (use `--print after_move:filepath` para obtê-lo). Para cortes/conversões extras use a skill `ffmpeg`.
