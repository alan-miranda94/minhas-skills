"""Acelera uma narração da ElevenLabs e ajusta os tempos das palavras no JSON.

Uso: python acelerar_voz.py narracao.mp3 narracao.json 1.15 [pasta_saida]
Gera <nome>-1.15x.mp3 e <nome>-1.15x.json (words[].start/end e duration_s divididos pelo fator).
Precisa do ffmpeg no PATH ou em C:/ffmpeg/bin.
"""
import json, os, shutil, subprocess, sys

mp3, js, fator = sys.argv[1], sys.argv[2], float(sys.argv[3])
dst = sys.argv[4] if len(sys.argv) > 4 else os.path.dirname(os.path.abspath(mp3))
ffmpeg = shutil.which('ffmpeg') or 'C:/ffmpeg/bin/ffmpeg.exe'
base = os.path.splitext(os.path.basename(mp3))[0] + f'-{fator:g}x'
out_mp3, out_js = os.path.join(dst, base + '.mp3'), os.path.join(dst, base + '.json')

subprocess.run([ffmpeg, '-loglevel', 'error', '-y', '-i', mp3, '-filter:a', f'atempo={fator}', '-b:a', '192k', out_mp3], check=True)

d = json.load(open(js, encoding='utf-8'))
for w in d.get('words', []):
    w['start'] = round(w['start'] / fator, 3)
    w['end'] = round(w['end'] / fator, 3)
if 'duration_s' in d:
    d['duration_s'] = round(d['duration_s'] / fator, 3)
d['audio'] = out_mp3
json.dump(d, open(out_js, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(out_mp3, out_js, d.get('duration_s'))
