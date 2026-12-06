"""Transcreve um corte com Whisper local e salva as palavras com tempo.

Uso: python palavras_whisper.py corte.mp4 saida.json [modelo=small]
Saída: {"words": [{"text", "start", "end"}]}, o formato que o Root.tsx espera em public/voz/corte-palavras.json.
Revise o texto à mão depois: o Whisper erra nomes e termos ("IA", marcas, números).
"""
import json, sys
import whisper

src, out = sys.argv[1], sys.argv[2]
model = whisper.load_model(sys.argv[3] if len(sys.argv) > 3 else 'small')
r = model.transcribe(src, language='pt', word_timestamps=True)
words = [{'text': w['word'].strip(), 'start': round(w['start'], 2), 'end': round(w['end'], 2)}
         for s in r['segments'] for w in s.get('words', []) if w['word'].strip()]
json.dump({'words': words}, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(words), 'palavras;', ' '.join(w['text'] for w in words))
