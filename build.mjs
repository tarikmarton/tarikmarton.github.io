import {profile} from './profile.mjs'
import {details} from './details.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
const tracks=JSON.parse(readFileSync('tracks.json'))
const github='https://github.com/tarikmarton'
const svg=(body,box='0 0 24 24',cls='')=>`<svg class="${cls}" viewBox="${box}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
const arrow=svg('<path d="M5 19 19 5M5 5h14v14"/>')



const photos=['lunar-drift','booth','anbloq-gaming','strike']
const projects=[
['ansount','Ansount','Sound library','A free library for music producers.','I wanted to hear a loop, find its tempo and get it into FL Studio while the idea was still fresh. Ansount lets you audition sounds, download MIDI and explore stems without signing in.','https://ansount.com','Visit Ansount'],
['silverstone','Silverstone','Game studio','An indie studio building its first game.','At Silverstone Entertainment, we start with a familiar game and ask what a single twist could change. For our first title, Spare Me, we put a spiked ceiling over a bowling lane. We build primarily in Godot.','spare-me.html','Explore Spare Me'],
['anbloq','Anbloq','Discussion platform','A place to speak your mind.','I built Anbloq so people could share an opinion without being afraid to disagree. The goal is to make room for a thoughtful reply, even when everyone else seems to see things differently.','https://anbloq.com','Visit anbloq.com'],
['spare-me','Spare Me','Silverstone Entertainment · In development','Bowling under pressure.','You’re on the night shift at Meridian Bowl. Beat the score target on each lane or the spiked ceiling comes down. This single-player bowling roguelite is in development for Windows.','silverstone.html','About Silverstone']]

const shot=(src,caption)=>`<figure><a href="assets/${src}.webp"><img loading="lazy" decoding="async" width="1280" height="${src.startsWith("anbloq-")?900:720}" src="assets/${src}.webp" alt="${caption}"></a><figcaption>${caption}</figcaption></figure>`
const track=t=>`<div class="track"><img src="assets/${t.slug}.webp" alt=""><div><strong>${t.title}</strong><small>${t.genre} · ${t.bpm} BPM</small></div><button aria-label="Play ${t.title}">▶</button><div class="wave">${t.peaks.map(h=>`<i style="height:${h}%"></i>`).join('')}<input type="range" min="0" max="100" value="0" aria-label="Seek ${t.title}"></div><time>0:00</time><audio preload="none" data-duration="${[21,15,25][tracks.indexOf(t)]}" src="assets/${t.slug}.mp3"></audio></div> `
const player=tracks.map(track).join('')
const preview=track(tracks[0]).replace('class="track"','class="track mini"')
const home=profile({projects,photos,github,arrow,preview})
const extras=details({shot,player,github,arrow})
function standardIntro({i,name,type,url,label}){
 const music=i===0
 return `<section class="product"><div><small>${type}</small><h1>${name}</h1>
 <p>${music?'I built a free sound library for FL Studio so I could hear a loop, check its tempo and start working with it while the idea was still fresh.':'Anbloq is a space to speak your mind under a pseudonym. I wanted people to feel comfortable asking questions or disagreeing in public.'}</p>
 <div class="actions"><a class="button" href="${url}">${label} ${arrow}</a><a href="${github}/${name}">Source code ${arrow}</a></div></div>
 ${music?'<div class="visual"><img src="assets/lunar-drift.webp" alt=""></div>':shot('anbloq-home','The public feed shows recent posts across forums, with tags, replies and votes.').replace('loading="lazy"','fetchpriority="high"')}</section>`
}
function chapters(content){
 const [lead,...parts]=content.split('<h2>')
 return lead+parts.map(part=>{
 const [title,body]=part.split('</h2>')
 return `<section class="chapter"><h2>${title}</h2><div>${body}</div></section>`
 }).join('')
}
function next(i){
 const [id,name]=projects[[2,3,1,0][i]]
 return `<a class="next" href="${id}.html"><small>Next project</small>${name} ${arrow}</a>`
}

function studioIntro(i){
 const studio=i===1
 return `<section class="studio"><div>
 <small>${studio?'Independent game studio':'In development · Windows PC'}</small>
 <h1>${studio?'Silverstone<br>Entertainment':'Spare Me'}</h1>
 <p>${studio?'We make roguelites where a single choice can change how you play. Our first game, Spare Me, is in development for PC.':'A first-person bowling roguelite. You’re working the night shift at Meridian Bowl. Miss the score target and the spiked ceiling comes down.'}</p>
 <a class="button" href="${studio?'spare-me.html':'silverstone.html'}">${studio?'Explore Spare Me':'About the studio'} ${arrow}</a></div>
 <img src="assets/print-${studio?'king':'strike'}-small.webp" alt="${studio?'A crowned king pin and two bowling pins':'A bowling ball scattering pins'}" width="880" height="800">
 </section>`
}
for(let i=-1;i<4;i++){
const [id,name,type,goal,desc,url,label]=projects[i]||['index','Tarik Marton','Software developer','English portfolio of Tarik Marton, a software developer building music tools, games and discussion platforms.']
const root=i<0?'':'index.html'
writeFileSync(id+'.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${name} — ${i<0?type:'Tarik Marton'}</title><meta name="description" content="${desc||goal}"><link rel="icon" href="data:,"><link rel="stylesheet" href="style.css"><script defer src="app.js"></script></head>
<body class="${id}-page"><header><a class="identity" href="index.html" aria-label="Tarik Marton home">Tarik Marton</a><nav><a href="${root}#projects">Projects</a><a class="oss" href="${root}#open-source">Open source</a><a href="${root}#stack">Stack</a><a href="${root}#about">About</a></nav><a class="social" href="${github}" aria-label="GitHub">GitHub ${arrow}</a></header>
<main>${i<0?home:`<article><a href="index.html#projects">← All projects</a>${i===1||i===3?studioIntro(i):standardIntro({i,name,type,goal,desc,url,label})}${chapters(extras[i])}${next(i)}</article>`}</main>
<footer><a href="${github}">© Tarik Marton</a><a href="#">Back to top ↑</a></footer></body></html>`)
}
