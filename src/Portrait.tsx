import React from 'react';
import {AbsoluteFill, Html5Audio, Img, getStaticFiles, interpolate, interpolateColors, staticFile, useCurrentFrame} from 'remotion';
import {boundaries, poseAt, redAt, smooth} from './portrait-motion.mjs';

const FPS = 60;
const PAPER = '#f5f0e8';
const INK = '#262522';
const RED = '#a53035';
const labels = ['Masa kecil', 'Tawa kecil', 'Di rumah', 'Bersama keluarga', 'Hari yang seru', 'Momen favorit', 'Bersama sahabat', 'Jalan-jalan', 'Senyum terbaik', 'Hari ini'];
const files = new Set(getStaticFiles().map(file => file.name));
const grain = 'url("data:image/svg+xml,%3Csvg viewBox=%270 0 180 180%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%27.8%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 opacity=%27.5%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")';

function MovingPhoto({id, time}: {id: number; time: number}) {
  const pose = poseAt(time, id);
  const filename = `photo-${String(id).padStart(2, '0')}.jpg`;
  const floatX = Math.sin(time * 0.42 + id * 1.7) * 9;
  const floatY = Math.cos(time * 0.34 + id * 1.3) * 12;
  const tilt = Math.sin(time * 0.29 + id) * 1.1;
  const mono = 1 - smooth((time - 12 - id * .2) / 8);
  return <div style={{position:'absolute',left:0,top:0,width:pose.w,height:pose.h,padding:'12px 12px 43px',boxSizing:'border-box',background:'#fffdf8',boxShadow:'4px 13px 26px #26252225',opacity:pose.opacity,transform:`translate3d(${pose.x+floatX}px,${pose.y+floatY}px,0) rotate(${pose.angle+tilt}deg)`,willChange:'transform',zIndex:id}}>
    <div style={{height:'100%',width:'100%',position:'relative',overflow:'hidden',background:interpolateColors(mono,[0,1],[['#d4bbaa','#c4cbbf','#d8bf99'][id%3],'#d8d5cf'])}}>
      {files.has(filename) ? <Img src={staticFile(filename)} style={{height:'100%',width:'100%',objectFit:'cover',filter:`grayscale(${mono})`,transform:`scale(${1.04+Math.sin(time*.16+id)*.025}) translateY(${Math.cos(time*.2+id)*4}px)`}}/> : <>
        <div style={{position:'absolute',inset:12,border:'1px dashed #26252250'}}/>
        <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'Georgia,serif',fontSize:Math.min(pose.w*.34,150),color:'#26252266'}}>{String(id).padStart(2,'0')}</div>
        <div style={{position:'absolute',bottom:23,width:'100%',textAlign:'center',fontSize:Math.min(13,pose.w*.055),letterSpacing:1.5,fontWeight:700,color:INK}}>PLACEHOLDER FOTO</div>
      </>}
    </div>
    <div style={{position:'absolute',bottom:12,left:14,right:14,fontFamily:'Georgia,serif',fontStyle:'italic',fontSize:Math.min(22,pose.w*.065),color:INK}}>{labels[id-1]}</div>
  </div>;
}

function Line({children,time,start,end,x,y,size,delay=0,serif=false,accent=false,light=false,width=610}: {children:React.ReactNode;time:number;start:number;end:number;x:number;y:number;size:number;delay?:number;serif?:boolean;accent?:boolean;light?:boolean;width?:number}) {
  const entry = smooth((time-start-delay)/1.05);
  const exit = smooth((time-end+.9-delay*.2)/.9);
  if (entry <= 0 || exit >= 1) return null;
  const reveal = entry * (1-exit);
  return <div style={{position:'absolute',left:x,top:y,width,overflow:'hidden',paddingBottom:14,paddingTop:5,zIndex:20,opacity:reveal,transform:`translate3d(${Math.sin(time*.15)*3}px,${Math.cos(time*.19)*4}px,0)`}}>
    <div style={{fontSize:size,fontFamily:serif?'Georgia,serif':'Arial,sans-serif',fontWeight:serif?400:900,lineHeight:1.02,letterSpacing:serif?-2.8:-4,whiteSpace:'pre-line',color:light?PAPER:accent?RED:INK,transform:`translateY(${(1-entry)*100-exit*60}%) scale(${1+(1-entry)*.035})`,transformOrigin:'left center'}}>{children}</div>
  </div>;
}

function Copy({time,recipient}: {time:number;recipient:string}) {
  const rows: Array<Array<{text:string;x:number;y:number;size:number;serif?:boolean;accent?:boolean;light?:boolean;width?:number}>> = [
    [{text:'Hari ini,',x:57,y:130,size:103},{text:'ceritamu',x:61,y:244,size:98,serif:true},{text:'dirayakan.',x:53,y:357,size:98,accent:true}],
    [{text:'Satu',x:64,y:500,size:99,serif:true},{text:'perjalanan.',x:59,y:611,size:91,serif:true},{text:'Banyak cerita.',x:65,y:755,size:72,accent:true}],
    [{text:'Dari hari-hari',x:58,y:153,size:70},{text:'biasa...',x:59,y:245,size:110,serif:true,accent:true}],
    [{text:'yang selalu',x:59,y:125,size:80},{text:'bikin',x:59,y:228,size:98,serif:true},{text:'tersenyum.',x:52,y:340,size:94,accent:true}],
    [{text:'Bertambah',x:58,y:140,size:90,light:true},{text:'usia,',x:58,y:243,size:120,light:true},{text:'bertambah cerita.',x:60,y:405,size:63,serif:true,light:true}],
    [{text:'Semoga',x:59,y:125,size:97},{text:'tahun ini',x:61,y:236,size:103,serif:true},{text:'penuh',x:55,y:925,size:100,width:370},{text:'hal baik.',x:55,y:1038,size:95,accent:true,width:510}],
    [{text:'Selamat',x:60,y:740,size:94},{text:'ulang tahun,',x:59,y:848,size:86,serif:true,accent:true},{text:`${recipient}.`,x:58,y:958,size:Math.min(96,980/Math.max(recipient.length,7)),width:610}],
  ];
  return <>{rows.map((lines,index) => lines.map((line,j) => <Line key={`${index}-${j}`} time={time} start={boundaries[index]+.15} end={boundaries[index+1]} delay={j*.17} {...line}>{line.text}</Line>))}</>;
}

export function Portrait({recipient='[NAMA]',withAudio=false,audioStart=37}: {recipient?:string;withAudio?:boolean;audioStart?:number}) {
  const f = useCurrentFrame();
  const time = f / FPS;
  const red = redAt(time);
  const cameraScale = 1.012+Math.sin(time*.23)*.011;
  const cameraX = Math.sin(time*.13)*5;
  const cameraY = Math.cos(time*.17)*7;
  const fade = smooth(time/.65)*(1-smooth((time-59.1)/.9));
  const phase = boundaries.slice(1).findIndex(end=>time<end);
  const footers = ['Satu menit untuk merayakanmu.','','','Termasuk hari istimewa ini.','','Sehat. Bahagia. Dikelilingi orang tersayang.','Semoga selalu ada alasan untuk tersenyum.'];
  const footerOpacity = smooth((time-boundaries[phase]-.8)/.8)*(1-smooth((time-boundaries[phase+1]+.8)/.8));
  return <AbsoluteFill style={{backgroundColor:interpolateColors(red,[0,1],[PAPER,RED]),overflow:'hidden'}}>
    <div style={{position:'absolute',left:0,top:0,width:720,height:1280,transform:'scale(1.5)',transformOrigin:'top left',fontFamily:'Arial,sans-serif'}}>
      <AbsoluteFill style={{opacity:fade,transform:`translate3d(${cameraX}px,${cameraY}px,0) scale(${cameraScale})`,transformOrigin:'center center'}}>
        {Array.from({length:10},(_,i)=><MovingPhoto key={i+1} id={i+1} time={time}/>)}
        <Copy time={time} recipient={recipient}/>
      </AbsoluteFill>
      <div style={{position:'absolute',left:62,right:62,top:phase===5?1160:1125,textAlign:'left',fontSize:phase===5?19:23,lineHeight:1.35,color:interpolateColors(red,[0,1],[INK,PAPER]),opacity:footerOpacity*fade,zIndex:25}}>{footers[phase]}</div>
      <AbsoluteFill style={{pointerEvents:'none',backgroundImage:grain,opacity:.11,zIndex:30}}/>
      <div style={{position:'absolute',left:43,bottom:40,fontSize:12,letterSpacing:1.25,color:interpolateColors(red,[0,1],[INK,PAPER]),zIndex:31}}>DRAFT · FOTO PLACEHOLDER · {withAudio?'AUDIO LOKAL':'TANPA AUDIO'}</div>
    </div>
    {withAudio&&<Html5Audio src={staticFile('monokrom.mp3')} trimBefore={Math.round(audioStart*FPS)} volume={frame=>interpolate(frame,[0,30,3540,3599],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}/>}
  </AbsoluteFill>;
}
