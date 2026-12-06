import React from 'react';
import {AbsoluteFill, Composition, Img, registerRoot, staticFile} from 'remotion';
import {loadFont as loadSerif} from '@remotion/google-fonts/CormorantGaramond';
import {loadFont as loadSans} from '@remotion/google-fonts/Montserrat';

// Capa do vídeo 02 ("vendedor de WhatsApp tá com os dias contados?"), mesma linguagem do vídeo.
const serif = loadSerif('normal', {weights: ['600', '700'], subsets: ['latin', 'latin-ext']}).fontFamily;
loadSerif('italic', {weights: ['600', '700'], subsets: ['latin', 'latin-ext']});
const sans = loadSans('normal', {weights: ['600', '700', '800'], subsets: ['latin', 'latin-ext']}).fontFamily;
const C = {creme: '#EEF3FA', azul: '#2F6BFF', brilho: '#7CC4FF', tinta: '#0A1020', carvao: '#14213D', verde: '#25D366', coral: '#FF7A6B'};

const W = 700, H = Math.round(W * 1080 / 840);

const Capa: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, ${C.carvao} 0%, ${C.tinta} 70%)`, overflow: 'hidden'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.14}}>
      {[...Array(10)].map((_, i) => <line key={'v' + i} x1={i * 120} y1={0} x2={i * 120} y2={1920} stroke={C.azul} strokeWidth={0.8} />)}
      {[...Array(17)].map((_, i) => <line key={'h' + i} x1={0} y1={i * 120} x2={1080} y2={i * 120} stroke={C.azul} strokeWidth={0.5} />)}
    </svg>

    {/* player com a Dani */}
    <div style={{position: 'absolute', left: (1080 - W) / 2, top: 260, width: W, height: H, borderRadius: 34, overflow: 'hidden',
      border: '2px solid rgba(124,196,255,.45)', boxShadow: '0 30px 90px rgba(0,0,0,.6), 0 0 70px rgba(47,107,255,.3)'}}>
      <Img src={staticFile('dani.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,16,32,0) 55%, rgba(10,16,32,.85) 100%)'}} />
      <div style={{position: 'absolute', left: 30, bottom: 28, fontFamily: sans, fontWeight: 700, fontSize: 24, color: C.creme, letterSpacing: 1}}>
        Dani Martins · Jota Jota Podcast
      </div>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: '38%', background: C.coral}} />
    </div>

    {/* selo WhatsApp */}
    <div style={{position: 'absolute', left: 1080 - (1080 - W) / 2 - 75, top: 215, width: 150, height: 150, borderRadius: '50%', background: C.verde,
      display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 40px rgba(37,211,102,.5)', transform: 'rotate(-8deg)'}}>
      <div style={{width: 90, height: 90, background: '#fff', WebkitMaskImage: `url(${staticFile('whatsapp.svg')})`, WebkitMaskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}} />
    </div>

    {/* título */}
    <div style={{position: 'absolute', left: 20, right: 20, top: 1225, textAlign: 'center'}}>
      <div style={{display: 'inline-block', fontFamily: sans, fontWeight: 700, fontSize: 28, letterSpacing: 9, color: C.tinta, background: C.creme, padding: '8px 22px'}}>VENDAS × IA</div>
      <div style={{marginTop: 26, fontFamily: serif, fontWeight: 700, fontSize: 96, lineHeight: 1.0, letterSpacing: -1, whiteSpace: 'nowrap', color: C.creme, textShadow: '0 8px 40px rgba(0,0,0,.6)'}}>
        Vendedor de WhatsApp<br />tá com os <span style={{fontStyle: 'italic', color: C.coral}}>dias contados?</span>
      </div>
      <div style={{marginTop: 34, display: 'inline-flex', alignItems: 'center', gap: 18, fontFamily: sans, fontWeight: 700, fontSize: 36, color: C.creme,
        border: `2px solid ${C.brilho}`, borderRadius: 60, padding: '16px 34px', background: 'rgba(47,107,255,.18)'}}>
        Concordo <span style={{color: C.brilho, fontStyle: 'italic'}}>em parte.</span>
      </div>
    </div>
  </AbsoluteFill>
);

const Root: React.FC = () => <Composition id="Capa" component={Capa} durationInFrames={1} fps={30} width={1080} height={1920} />;
registerRoot(Root);
