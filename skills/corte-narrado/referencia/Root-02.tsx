import React from 'react';
import {AbsoluteFill, Audio, Composition, Easing, OffthreadVideo, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as loadSerif} from '@remotion/google-fonts/CormorantGaramond';
import {loadFont as loadSans} from '@remotion/google-fonts/Montserrat';
import corteJson from '../public/voz/corte-palavras.json';
import narrJson from '../public/voz/narracao-02-v2-1.15x.json';

// Vídeo 02 da grade v3: corte de Dani Martins (Jota Jota #199) num "player" + análise narrada na voz clonada.
const serif = loadSerif('normal', {weights: ['600', '700'], subsets: ['latin', 'latin-ext']}).fontFamily;
loadSerif('italic', {weights: ['600', '700'], subsets: ['latin', 'latin-ext']});
const sans = loadSans('normal', {weights: ['500', '600', '700'], subsets: ['latin', 'latin-ext']}).fontFamily;
const C = {creme: '#EEF3FA', azul: '#2F6BFF', brilho: '#7CC4FF', tinta: '#0A1020', carvao: '#14213D', verde: '#25D366', coral: '#FF7A6B'};
const FPS = 30;

type Word = {text: string; start: number; end: number};
const CLIP_LEN = 25.03;
const T0 = 1.1; // play
const T1 = T0 + CLIP_LEN + 0.35; // início da narração
const CW = (corteJson.words as Word[]).map((w) => ({...w, start: w.start + T0, end: w.end + T0}));
const NW = (narrJson.words as Word[]).filter((w) => w.text.trim()).map((w) => ({...w, start: w.start + T1, end: w.end + T1}));
const N = (i: number) => NW[i].start;
const DURATION = NW.at(-1)!.end + 1.8;

const out = Easing.out(Easing.cubic);
const ease = (t: number, a: number, d = 0.5) => interpolate(t, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: out});
const inOut = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const arrive = (p: number, dy = 24) => ({opacity: p, transform: `translateY(${(1 - p) * dy}px) scale(${lerp(0.94, 1, p)})`, filter: `blur(${(1 - p) * 8}px)`});
const pop = (t: number, a: number) => {
  const p = ease(t, a, 0.35);
  return {opacity: p, transform: `scale(${lerp(0.6, 1, p) + 0.08 * Math.sin(ease(t, a + 0.15, 0.4) * Math.PI)})`};
};
const vis = (t: number, a: number, b: number) => ease(t, a, 0.4) * (1 - ease(t, b - 0.3, 0.3));

type T = {t: number};

const Background: React.FC<T> = ({t}) => {
  const drift = (t * 6) % 120;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 60% at 50% 38%, ${C.carvao} 0%, ${C.tinta} 60%, #050913 100%)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.2}}>
        {[...Array(12)].map((_, i) => <line key={'v' + i} x1={i * 120 - drift} y1={0} x2={i * 120 - drift} y2={1920} stroke={C.azul} strokeWidth={0.8} />)}
        {[...Array(17)].map((_, i) => <line key={'h' + i} x1={0} y1={i * 120 + drift} x2={1080} y2={i * 120 + drift} stroke={C.azul} strokeWidth={0.5} />)}
      </svg>
    </AbsoluteFill>
  );
};

const Card: React.FC<{style?: React.CSSProperties; children?: React.ReactNode}> = ({style, children}) => (
  <div style={{position: 'absolute', background: 'linear-gradient(180deg, rgba(20,33,61,.95), rgba(10,16,32,.95))', border: '1.5px solid rgba(124,196,255,.28)',
    borderRadius: 28, boxShadow: '0 24px 60px rgba(0,0,0,.45), 0 0 40px rgba(47,107,255,.12)', ...style}}>{children}</div>
);
const Em: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = C.brilho}) => <span style={{fontStyle: 'italic', color: c}}>{children}</span>;
const Title: React.FC<{t: number; at: number; y: number; size?: number; children: React.ReactNode}> = ({t, at, y, size = 92, children}) => (
  <div style={{position: 'absolute', top: y, left: 60, right: 60, textAlign: 'center', ...arrive(ease(t, at, 0.55)), fontFamily: serif, fontWeight: 700,
    fontSize: size, lineHeight: 1.02, color: C.creme}}>{children}</div>
);
const Label: React.FC<{t: number; at: number; y: number; children: React.ReactNode}> = ({t, at, y, children}) => (
  <div style={{position: 'absolute', top: y, left: 0, right: 0, textAlign: 'center', ...arrive(ease(t, at), 14), fontFamily: sans, fontWeight: 600, fontSize: 30,
    letterSpacing: 8, color: C.brilho}}>{children}</div>
);
const WhatsLogo: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.24, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 12px 30px rgba(0,0,0,.4)'}}>
    <div style={{width: size * 0.6, height: size * 0.6, background: '#fff', WebkitMaskImage: `url(${staticFile('logos/whatsapp.svg')})`, WebkitMaskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}} />
  </div>
);
const Avatar: React.FC<{size: number; bg: string; label: string}> = ({size, bg, label}) => (
  <div style={{width: size, height: size, borderRadius: size / 2, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: sans, fontWeight: 700, fontSize: size * 0.42, color: '#fff', boxShadow: '0 12px 30px rgba(0,0,0,.4)'}}>{label}</div>
);
const Bubble: React.FC<{text: string; side?: 'l' | 'r'; bg?: string; style?: React.CSSProperties}> = ({text, side = 'l', bg = 'rgba(238,243,250,.1)', style}) => (
  <div style={{display: 'inline-block', padding: '18px 28px', borderRadius: side === 'l' ? '28px 28px 28px 8px' : '28px 28px 8px 28px', background: bg,
    border: '1.5px solid rgba(238,243,250,.18)', fontFamily: sans, fontWeight: 500, fontSize: 34, color: C.creme, ...style}}>{text}</div>
);

// ------------------------------------------------------------ player (corte da Dani)
// crop do quadro 1920×1080: x 560–1400 (Dani), sem o QR code e o logo do canal
const CROP = {x: 560, w: 840};
const Player: React.FC<T> = ({t}) => {
  const W0 = 860, H0 = Math.round(W0 * 1080 / CROP.w);
  const s = W0 / CROP.w;
  const enter = ease(t, 0, 0.5);
  const exit = inOut(t, T1 - 0.2, T1 + 0.6);
  const play = ease(t, T0 - 0.35, 0.3);
  const playing = t >= T0;
  const prog = interpolate(t, [T0, T0 + CLIP_LEN], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (exit >= 1) return null;
  return (
    <div style={{position: 'absolute', left: (1080 - W0) / 2, top: 330, width: W0, height: H0 + 92, opacity: enter * (1 - exit),
      transform: `translateY(${(1 - enter) * 40 - exit * 60}px) scale(${lerp(0.95, 1, enter) * lerp(1, 0.85, exit)})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 30, overflow: 'hidden', background: '#000', boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 60px rgba(47,107,255,.25)',
        border: '2px solid rgba(124,196,255,.35)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: W0, height: H0, overflow: 'hidden'}}>
          <Sequence from={Math.round(T0 * FPS)} layout="none">
            <OffthreadVideo src={staticFile('video/corte.mp4')} style={{position: 'absolute', width: 1920 * s, height: 1080 * s, maxWidth: 'none', left: -CROP.x * s, top: 0}} />
          </Sequence>
          {!playing && (
            <OffthreadVideo src={staticFile('video/corte.mp4')} muted style={{position: 'absolute', width: 1920 * s, height: 1080 * s, maxWidth: 'none', left: -CROP.x * s, top: 0,
              filter: 'brightness(.65)'}} />
          )}
          {/* botão de play */}
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1 - ease(t, T0 - 0.05, 0.25)}}>
            <div style={{width: 190, height: 190, borderRadius: 95, background: 'rgba(255,255,255,.92)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: `scale(${1 - 0.15 * Math.sin(play * Math.PI)})`, boxShadow: '0 20px 50px rgba(0,0,0,.5)'}}>
              <div style={{width: 0, height: 0, borderTop: '42px solid transparent', borderBottom: '42px solid transparent', borderLeft: `70px solid ${C.tinta}`, marginLeft: 16}} />
            </div>
          </div>
        </div>
        {/* barra inferior do player */}
        <div style={{position: 'absolute', left: 0, right: 0, top: H0, height: 92, background: 'rgba(10,16,32,.96)', display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px'}}>
          <div style={{fontSize: 34, color: C.creme}}>{playing ? '❚❚' : '▶'}</div>
          <div style={{flex: 1}}>
            <div style={{fontFamily: sans, fontWeight: 700, fontSize: 26, color: C.creme}}>Dani Martins <span style={{fontWeight: 500, opacity: 0.6}}>· Jota Jota Podcast #199</span></div>
            <div style={{marginTop: 10, height: 6, borderRadius: 3, background: 'rgba(238,243,250,.18)'}}>
              <div style={{width: `${prog * 100}%`, height: '100%', borderRadius: 3, background: C.coral}} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Hook: React.FC<T> = ({t}) => {
  const v = 1 - inOut(t, T1 - 0.2, T1 + 0.4);
  if (v <= 0) return null;
  return (
    <div style={{position: 'absolute', top: 120, left: 50, right: 50, textAlign: 'center', opacity: v * ease(t, 0, 0.5), fontFamily: sans, fontWeight: 700, fontSize: 50,
      lineHeight: 1.12, color: C.creme, letterSpacing: -0.5}}>
      Quem vende pelo WhatsApp tá com os <span style={{color: C.coral}}>dias contados?</span>
    </div>
  );
};

// ------------------------------------------------------------ cenas da narração
const N1: React.FC<T> = ({t}) => (
  <>
    <Title t={t} at={N(1)} y={560} size={130}>concordo…<br /><Em>em parte.</Em></Title>
    <div style={{position: 'absolute', top: 920, left: 0, right: 0, display: 'flex', justifyContent: 'center', ...arrive(ease(t, N(7) - 0.1))}}>
      <div style={{padding: '22px 44px', borderRadius: 60, background: 'rgba(37,211,102,.14)', border: '2px solid rgba(37,211,102,.6)', fontFamily: sans, fontWeight: 700,
        fontSize: 44, color: C.creme}}>o vendedor <span style={{color: C.verde}}>não vai sumir</span></div>
    </div>
  </>
);

const N2: React.FC<T> = ({t}) => (
  <>
    <Label t={t} at={N(12)} y={300}>ELA MESMA FALOU</Label>
    <Title t={t} at={N(15)} y={370} size={96}>vai ficar o vendedor de <Em>alta performance</Em></Title>
    <div style={{position: 'absolute', top: 760, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40}}>
      <div style={{position: 'relative', ...pop(t, N(18) - 0.1)}}>
        <Avatar size={210} bg={`linear-gradient(135deg, ${C.azul}, #1B3FA8)`} label="💼" />
        <div style={{position: 'absolute', right: -10, top: -10, width: 70, height: 70, borderRadius: 35, background: '#FFCF5C', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 38}}>★</div>
      </div>
      <div style={{fontSize: 70, color: C.brilho, opacity: ease(t, N(30))}}>+</div>
      <div style={{...pop(t, N(31) - 0.1), width: 170, height: 170, borderRadius: 40, background: 'rgba(124,196,255,.15)', border: `2px solid ${C.brilho}`, display: 'flex',
        alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 700, fontSize: 64, color: C.brilho}}>IA</div>
      <div style={{fontSize: 70, color: C.brilho, opacity: ease(t, N(33))}}>+</div>
      <div style={pop(t, N(33) - 0.1)}><WhatsLogo size={170} /></div>
    </div>
    <div style={{position: 'absolute', top: 1040, left: 0, right: 0, textAlign: 'center', ...arrive(ease(t, N(29))), fontFamily: sans, fontWeight: 600, fontSize: 40, color: C.creme}}>
      ele usa IA no WhatsApp dele
    </div>
  </>
);

const MSGS = ['Quanto custa?', 'Só dando uma olhada…', 'Quero fechar hoje!'];
const N3: React.FC<T> = ({t}) => {
  const split = inOut(t, N(45), N(45) + 0.8);
  return (
    <>
      <Label t={t} at={N(35)} y={260}>A IA ATENDE PRIMEIRO</Label>
      {MSGS.map((m, i) => {
        const left = i === 1 ? lerp(110, 60, split) : lerp(110, 560, split);
        const top = i === 1 ? lerp(380 + i * 120, 760, split) : lerp(380 + i * 120, 760 + (i === 0 ? 0 : 130), split);
        return (
          <div key={m} style={{position: 'absolute', left, top, ...arrive(ease(t, N(36) + i * 0.35, 0.4), 16)}}>
            <Bubble text={m} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 60, top: 640, width: 430, textAlign: 'center', opacity: ease(t, N(49)), fontFamily: sans, fontWeight: 700, fontSize: 34,
        color: 'rgba(238,243,250,.6)', letterSpacing: 2}}>👀 só olhando</div>
      <div style={{position: 'absolute', left: 560, top: 640, width: 460, textAlign: 'center', opacity: ease(t, N(54)), fontFamily: sans, fontWeight: 700, fontSize: 34,
        color: C.verde, letterSpacing: 2}}>💰 quer comprar</div>
      <div style={{position: 'absolute', left: 540, top: 620, width: 2, height: 420, background: 'rgba(124,196,255,.35)', opacity: split}} />
      <div style={{position: 'absolute', left: 560, top: 1050, width: 460, textAlign: 'center', ...arrive(ease(t, N(55), 0.5)), fontFamily: sans, fontWeight: 700, fontSize: 30,
        color: C.creme}}>→ vai pro vendedor</div>
    </>
  );
};

const N4: React.FC<T> = ({t}) => (
  <>
    <Title t={t} at={N(59)} y={280} size={92}>o vendedor <Em>orienta</Em> a IA</Title>
    <div style={{position: 'absolute', left: 90, top: 600, ...pop(t, N(60) - 0.1)}}><Avatar size={170} bg={`linear-gradient(135deg, ${C.azul}, #1B3FA8)`} label="💼" /></div>
    <div style={{position: 'absolute', right: 90, top: 1020, ...pop(t, N(64) - 0.1), width: 170, height: 170, borderRadius: 40, background: 'rgba(124,196,255,.15)',
      border: `2px solid ${C.brilho}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 700, fontSize: 64, color: C.brilho}}>IA</div>
    <div style={{position: 'absolute', left: 290, top: 620, ...arrive(ease(t, N(66) - 0.15, 0.4), 16)}}><Bubble text='"responde ele assim"' bg={C.azul} side="l" /></div>
    <div style={{position: 'absolute', left: 290, top: 760, ...arrive(ease(t, N(69) - 0.15, 0.4), 16)}}><Bubble text='"oferece isso aqui pra ele"' bg={C.azul} side="l" /></div>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: ease(t, N(70))}}>
      <path d="M 640 880 C 760 940, 860 960, 905 1010" fill="none" stroke={C.brilho} strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={-t * 60} />
    </svg>
  </>
);

const N5: React.FC<T> = ({t}) => {
  const hand = ease(t, N(93) - 0.1, 0.4);
  return (
    <>
      <Label t={t} at={N(74)} y={260}>E ISSO JÁ ACONTECE</Label>
      <Card style={{left: 70, width: 420, top: 520, height: 420, ...arrive(ease(t, N(84) - 0.1))}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: sans, fontWeight: 700, fontSize: 64, color: C.brilho}}>IA</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: serif, fontWeight: 700, fontSize: 64, color: C.creme}}>triagem</div>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{position: 'absolute', left: 60 + i * 80, top: 280, width: 56, height: 56, borderRadius: 28, background: i === 3 ? C.verde : 'rgba(238,243,250,.2)',
            opacity: ease(t, N(87) + i * 0.15, 0.3)}} />
        ))}
      </Card>
      <div style={{position: 'absolute', left: 500, top: 690, fontSize: 70, color: C.brilho, opacity: ease(t, N(89))}}>→</div>
      <Card style={{left: 590, width: 420, top: 520, height: 420, border: `2px solid ${C.verde}`, boxShadow: `0 0 ${50 * hand}px rgba(37,211,102,.45)`, ...arrive(ease(t, N(90) - 0.1))}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.creme}}>VENDEDOR</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontSize: 120, transform: `scale(${1 + 0.15 * Math.sin(hand * Math.PI)})`}}>🤝</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', fontFamily: serif, fontWeight: 700, fontStyle: 'italic', fontSize: 60, color: C.verde,
          opacity: ease(t, N(96) - 0.1)}}>fecha a venda</div>
      </Card>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1030, display: 'flex', justifyContent: 'center', ...pop(t, N(92) - 0.1)}}>
        <div style={{padding: '18px 40px', borderRadius: 50, background: '#FFCF5C', fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.tinta}}>só na hora H</div>
      </div>
    </>
  );
};

const N6: React.FC<T> = ({t}) => (
  <>
    <Title t={t} at={N(99)} y={560} size={120}>o vendedor<br /><span style={{textDecoration: t > N(102) ? 'line-through' : 'none', textDecorationColor: C.coral}}>acaba</span></Title>
    <div style={{position: 'absolute', top: 900, left: 0, right: 0, textAlign: 'center', ...arrive(ease(t, N(105) - 0.1, 0.5))}}>
      <div style={{display: 'inline-block', padding: '28px 52px', borderRadius: '40px 40px 40px 10px', background: C.azul, fontFamily: serif, fontWeight: 700, fontStyle: 'italic',
        fontSize: 82, color: '#fff', boxShadow: '0 0 60px rgba(47,107,255,.55)'}}>ele manda na IA</div>
    </div>
  </>
);

const N7: React.FC<T> = ({t}) => (
  <>
    <Label t={t} at={N(112)} y={300}>ENTÃO, ME CONTA</Label>
    <Title t={t} at={N(115)} y={380} size={92}>você já é um vendedor de <Em>alta performance?</Em></Title>
    <div style={{position: 'absolute', top: 760, left: 90, right: 90, textAlign: 'center', ...arrive(ease(t, N(123) - 0.1)), fontFamily: sans, fontWeight: 600, fontSize: 42,
      lineHeight: 1.3, color: C.creme}}>Como você tá usando IA pra <span style={{color: C.brilho}}>acelerar</span> as suas vendas?</div>
    <Card style={{left: 110, right: 110, top: 990, height: 130, display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', ...arrive(ease(t, N(133) - 0.1))}}>
      <div style={{fontSize: 52}}>💬</div>
      <div style={{fontFamily: sans, fontWeight: 600, fontSize: 36, color: 'rgba(238,243,250,.75)'}}>
        {'Escreve aqui nos comentários…'.slice(0, Math.floor(30 * ease(t, N(133), 1.2)))}
        <span style={{opacity: Math.floor(t * 2.5) % 2 ? 1 : 0, color: C.brilho}}>|</span>
      </div>
    </Card>
    <div style={{position: 'absolute', top: 1150, left: 0, right: 0, textAlign: 'center', fontSize: 80, opacity: ease(t, N(135)), transform: `translateY(${Math.sin(t * 5) * 8}px)`}}>👇</div>
  </>
);

const SCENES: {a: number; b: number; S: React.FC<T>}[] = [
  {a: N(0) - 0.15, b: N(12) - 0.05, S: N1},
  {a: N(12) - 0.2, b: N(35) - 0.05, S: N2},
  {a: N(35) - 0.2, b: N(57) - 0.05, S: N3},
  {a: N(57) - 0.2, b: N(74) - 0.05, S: N4},
  {a: N(74) - 0.2, b: N(99) - 0.05, S: N5},
  {a: N(99) - 0.2, b: N(112) - 0.05, S: N6},
  {a: N(112) - 0.2, b: DURATION + 1, S: N7},
];

// ------------------------------------------------------------ legendas (corte + narração)
const groups = (ws: Word[]) => {
  const g: Word[][] = [];
  ws.forEach((w, i) => {
    const cur = g.at(-1);
    if (!cur || cur.length >= 3 || /[,.?!:…]$/.test(ws[i - 1].text)) g.push([w]); else cur.push(w);
  });
  return g;
};
const GROUPS = [...groups(CW), ...groups(NW)];
const Captions: React.FC<T> = ({t}) => {
  const gi = GROUPS.findIndex((g, i) => t >= g[0].start - 0.05 && t < Math.min((GROUPS[i + 1]?.[0].start ?? 1e9) - 0.05, g.at(-1)!.end + 0.6));
  if (gi < 0) return null;
  const g = GROUPS[gi];
  const p = ease(t, g[0].start - 0.05, 0.2);
  const inClip = t < T1;
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: inClip ? 1560 : 1490, height: 130, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{background: 'rgba(10,16,32,.8)', border: `1px solid ${inClip ? 'rgba(255,122,107,.6)' : 'rgba(47,107,255,.5)'}`, borderRadius: 14, padding: '10px 30px',
        fontFamily: serif, fontWeight: 600, fontSize: 64, color: C.creme, lineHeight: 1.05, textAlign: 'center', opacity: p,
        transform: `translateY(${(1 - p) * 12}px) scale(${lerp(0.96, 1, p)})`}}>
        {g.map((w, i) => {
          const on = t >= w.start - 0.03;
          return (
            <span key={i} style={{color: on ? (inClip ? '#FFB3A9' : C.brilho) : C.creme, fontStyle: on && t < w.end + 0.05 ? 'italic' : 'normal', opacity: on ? 1 : 0.55}}>
              {w.text}{i < g.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </div>
    </div>
  );
};

type Sfx = 'whoosh' | 'pop' | 'tick' | 'chime';
const SFX: {t: number; s: Sfx; v?: number}[] = [
  {t: T0 - 0.35, s: 'pop', v: 0.3},
  ...SCENES.map((x) => ({t: x.a, s: 'whoosh' as Sfx, v: 0.22})),
  ...[N(18), N(31), N(33), N(60), N(64), N(92)].map((x) => ({t: x - 0.1, s: 'pop' as Sfx, v: 0.2})),
  ...[N(49), N(54), N(66), N(69)].map((x) => ({t: x - 0.1, s: 'tick' as Sfx, v: 0.18})),
  {t: N(105), s: 'chime', v: 0.22},
];

const Reel: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{backgroundColor: C.tinta}}>
      <Background t={t} />
      <Hook t={t} />
      <Player t={t} />
      <Sequence from={Math.round(T1 * FPS)} layout="none"><Audio src={staticFile('voz/narracao-02-v2-1.15x.mp3')} volume={1.25} /></Sequence>
      {SCENES.map(({a, b, S}, i) => {
        const v = vis(t, a, b);
        if (v <= 0.001) return null;
        return <AbsoluteFill key={i} style={{opacity: v, transform: `scale(${lerp(0.97, 1, ease(t, a, 0.6))})`}}><S t={t} /></AbsoluteFill>;
      })}
      <Captions t={t} />
      {SFX.map((x, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(x.t * FPS))} durationInFrames={60} layout="none">
          <Audio src={staticFile(`sfx/${x.s}.mp3`)} volume={x.v ?? 0.2} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const Root: React.FC = () => <Composition id="Reel" component={Reel} durationInFrames={Math.ceil(DURATION * FPS)} fps={FPS} width={1080} height={1920} />;
registerRoot(Root);
