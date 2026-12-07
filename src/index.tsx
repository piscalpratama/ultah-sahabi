import React from 'react';
import {Portrait} from './Portrait';
import {AbsoluteFill, Composition, Html5Audio, Img, Sequence, getStaticFiles, interpolate, registerRoot, spring, staticFile, useCurrentFrame} from 'remotion';

const FPS = 24;
const DURATION = 60 * FPS;
const INK = '#262522';
const PAPER = '#f5f0e8';
const RED = '#a53035';
const photoLabels = ['Masa kecil', 'Tawa kecil', 'Di rumah', 'Bersama keluarga', 'Hari yang seru', 'Momen favorit', 'Bersama sahabat', 'Jalan-jalan', 'Senyum terbaik', 'Hari ini'];
const boundaries = [0, 7, 11.5, 21.5, 32, 42, 52.5, 60];
const available = new Set(getStaticFiles().map((file) => file.name));

function entrance(frame: number, delay = 0) {
  return spring({frame: frame - delay, fps: FPS, config: {damping: 19, stiffness: 110, mass: 0.9}});
}

function Title({children, x, y, size = 100, delay = 0, color = INK, serif = false, rotate = 0, width = 1100}: {children: React.ReactNode; x: number; y: number; size?: number; delay?: number; color?: string; serif?: boolean; rotate?: number; width?: number}) {
  const frame = useCurrentFrame();
  const p = entrance(frame, delay);
  return <div style={{position: 'absolute', left: x, top: y, width, fontSize: size, lineHeight: 0.98, fontWeight: serif ? 400 : 900, fontFamily: serif ? 'Georgia, serif' : 'Arial, sans-serif', letterSpacing: serif ? -3 : -5, whiteSpace: 'pre-line', color, opacity: interpolate(frame - delay, [0, 5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), transform: `translateY(${(1 - p) * 90}px) rotate(${rotate}deg)`, transformOrigin: 'left center'}}>{children}</div>;
}

function Photo({id, x, y, w = 310, h = 340, angle = 0, delay = 0, mono = false, caption = true}: {id: number; x: number; y: number; w?: number; h?: number; angle?: number; delay?: number; mono?: boolean; caption?: boolean}) {
  const frame = useCurrentFrame();
  const p = entrance(frame, delay);
  const filename = `photo-${String(id).padStart(2, '0')}.jpg`;
  const filled = available.has(filename);
  const drift = Math.sin(frame / 75 + id) * 2;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#fffdf8', padding: 13, paddingBottom: caption ? 48 : 13, boxSizing: 'border-box', boxShadow: '6px 11px 18px #26252220', opacity: interpolate(frame - delay, [0, 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), transform: `translate(${(1-p) * (id % 2 ? -100 : 100)}px, ${(1-p) * 220 + drift}px) rotate(${angle + (1-p) * (id % 2 ? -12 : 12)}deg) scale(${0.92 + p * 0.08})`}}>
    <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: mono ? '#d8d5cf' : ['#d4bbaa', '#c4cbbf', '#d8bf99'][id % 3]}}>
      {filled ? <Img src={staticFile(filename)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: mono ? 'grayscale(1)' : 'none', transform: `scale(${1 + frame / 8000})`}}/> : <>
        <div style={{position: 'absolute', inset: 12, border: '1px dashed #26252255'}}/>
        <div style={{position: 'absolute', left: '50%', top: '46%', transform: 'translate(-50%,-50%)', fontFamily: 'Georgia, serif', fontSize: Math.min(w * 0.32, 130), color: '#26252255'}}>{String(id).padStart(2, '0')}</div>
        <div style={{position: 'absolute', bottom: 21, width: '100%', textAlign: 'center', fontSize: 15, fontWeight: 700, letterSpacing: 2, color: INK}}>PLACEHOLDER FOTO</div>
      </>}
    </div>
    {caption && <div style={{position: 'absolute', bottom: 12, left: 15, right: 15, color: INK, fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: Math.min(22, w * 0.07)}}>{photoLabels[id - 1]}</div>}
  </div>;
}

function FilmStrip({y, reverse = false}: {y: number; reverse?: boolean}) {
  const frame = useCurrentFrame();
  return <div style={{position: 'absolute', left: -150 + (reverse ? -frame * 0.45 : frame * 0.45), top: y, width: 1680, height: 190, display: 'flex', gap: 20, background: INK, padding: '20px 24px', boxSizing: 'border-box', transform: `rotate(${reverse ? 5 : -5}deg)`}}>{[1,2,3,4,5,6,7].map(id => <div key={id} style={{position: 'relative', width: 210, height: 150, flexShrink: 0, background: ['#9c9a94','#c2b2a3','#b0b4a9'][id%3], display: 'flex', alignItems: 'center', justifyContent: 'center', color: INK, fontSize: 32, fontFamily: 'Georgia, serif'}}>{available.has(`photo-0${id}.jpg`) ? <Img src={staticFile(`photo-0${id}.jpg`)} style={{height: '100%', width: '100%', objectFit: 'cover', filter: 'grayscale(1)'}}/> : `FOTO 0${id}`}</div>)}</div>;
}

function Scene({index, recipient}: {index: number; recipient: string}) {
  const f = useCurrentFrame();
  if (index === 0) return <>
    <Title x={65} y={94} size={132} width={720}>Hari ini,</Title>
    <Title x={72} y={233} size={92} serif delay={8} width={650}>ceritamu</Title>
    <Title x={67} y={333} size={106} color={RED} delay={15} width={750}>dirayakan.</Title>
    <Photo id={1} x={863} y={120} w={290} h={380} angle={7} delay={10} mono/>
    <Photo id={2} x={765} y={298} w={240} h={290} angle={-9} delay={22} mono/>
    <div style={{position:'absolute',left:76,top:555,fontSize:24,color:INK}}>Satu menit untuk mengenang dan merayakanmu.</div>
  </>;
  if (index === 1) return <>
    <FilmStrip y={35}/><FilmStrip y={495} reverse/>
    <Title x={95} y={265} size={100} serif>Satu perjalanan.</Title>
    <Title x={480} y={365} size={100} color={RED} delay={9} width={750}>Banyak cerita.</Title>
  </>;
  if (index === 2) return <>
    <Title x={66} y={67} size={95}>Dari hari-hari</Title>
    <Title x={740} y={153} size={110} serif color={RED} delay={8} width={520}>biasa...</Title>
    <Photo id={3} x={100} y={274} w={320} h={342} angle={-8} delay={10} mono/>
    <Photo id={4} x={479} y={231} w={335} h={390} angle={5} delay={18}/>
    <Photo id={5} x={899} y={306} w={255} h={320} angle={-5} delay={26}/>
  </>;
  if (index === 3) return <>
    <Photo id={5} x={72} y={101} w={320} h={385} angle={-8} delay={2}/>
    <Photo id={6} x={321} y={271} w={270} h={332} angle={10} delay={12}/>
    <Title x={646} y={115} size={66} width={570}>ke momen yang</Title>
    <Title x={628} y={223} size={104} serif width={600} delay={7}>selalu bikin</Title>
    <Title x={635} y={359} size={98} color={RED} width={605} delay={14}>tersenyum.</Title>
    <div style={{position:'absolute',left:648,top:505,fontSize:26,fontFamily:'Georgia, serif',fontStyle:'italic',color:INK}}>Termasuk hari istimewa ini.</div>
  </>;
  if (index === 4) return <>
    <div style={{position:'absolute',inset:0,background:RED}}/>
    <Title x={65} y={76} size={93} color={PAPER} width={1140}>Bertambah usia,</Title>
    <Title x={250} y={186} size={90} color={PAPER} serif delay={9} width={1000}>bertambah cerita.</Title>
    <Photo id={7} x={85} y={342} w={280} h={300} angle={-8} delay={11}/>
    <Photo id={8} x={508} y={335} w={280} h={305} angle={5} delay={18}/>
    <Photo id={9} x={935} y={347} w={260} h={292} angle={-6} delay={25}/>
  </>;
  if (index === 5) return <>
    <Photo id={8} x={73} y={87} w={340} h={465} angle={-7} delay={2}/>
    <Photo id={9} x={277} y={316} w={235} h={292} angle={9} delay={14}/>
    <Title x={589} y={117} size={73} width={620}>Semoga tahun ini</Title>
    <Title x={573} y={244} size={102} serif width={650} delay={9}>penuh</Title>
    <Title x={576} y={362} size={119} color={RED} width={650} delay={17}>hal baik.</Title>
    <div style={{position:'absolute',left:590,top:535,fontSize:25,color:INK}}>Sehat. Bahagia. Dikelilingi orang tersayang.</div>
  </>;
  return <>
    <Photo id={10} x={864} y={108} w={280} h={400} angle={7} delay={3}/>
    <Title x={67} y={115} size={100} width={810}>Selamat</Title>
    <Title x={63} y={231} size={116} serif color={RED} width={820} delay={7}>ulang tahun,</Title>
    <Title x={68} y={363} size={Math.min(108, 850 / Math.max(recipient.length, 6) * 1.5)} width={820} delay={15}>{recipient}.</Title>
    <div style={{position:'absolute',left:74,top:556,fontSize:27,color:INK,opacity:interpolate(f,[25,42],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>Semoga selalu ada alasan untuk tersenyum.</div>
  </>;
}

function Birthday({recipient = '[NAMA]', withAudio = false, audioStart = 37}: {recipient?: string; withAudio?: boolean; audioStart?: number}) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 10, DURATION - 14, DURATION - 1], [0, 1, 1, 0], {extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <AbsoluteFill style={{backgroundColor:PAPER, color:INK, fontFamily:'Arial, sans-serif'}}>
    <AbsoluteFill style={{opacity}}>
      {boundaries.slice(0,-1).map((start,index) => <Sequence key={index} from={Math.round(start*FPS)} durationInFrames={Math.round((boundaries[index+1]-start)*FPS)}><Scene index={index} recipient={recipient}/></Sequence>)}
      <AbsoluteFill style={{pointerEvents:'none', opacity:0.13, backgroundImage:'url("data:image/svg+xml,%3Csvg viewBox=%270 0 180 180%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%27.8%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 opacity=%27.5%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")'}}/>
    </AbsoluteFill>
    <div style={{position:'absolute',left:30,bottom:21,fontSize:13,letterSpacing:1.3,color:INK,background:PAPER,padding:'7px 10px'}}>DRAFT VISUAL · FOTO PLACEHOLDER · {withAudio ? 'AUDIO DARI FILE LOKAL' : 'TANPA AUDIO'}</div>
    {withAudio && <Html5Audio src={staticFile('monokrom.mp3')} trimBefore={Math.round(audioStart * FPS)} volume={(f) => interpolate(f,[0,12,DURATION-36,DURATION-1],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}/>}
  </AbsoluteFill>;
}

function Root() {
  return <>
    <Composition id="Birthday" component={Birthday} width={1280} height={720} fps={FPS} durationInFrames={DURATION} defaultProps={{recipient:'[NAMA]',withAudio:false,audioStart:37}}/>
    <Composition id="BirthdayPortrait" component={Portrait} width={1080} height={1920} fps={60} durationInFrames={3600} defaultProps={{recipient:'[NAMA]',withAudio:false,audioStart:37}}/>
  </>;
}

registerRoot(Root);
