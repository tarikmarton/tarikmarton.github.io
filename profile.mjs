const tools = {
  cplusplus:'C++', rust:'Rust', python:'Python', typescript:'TypeScript',
  javascript:'JavaScript', go:'Go', html5:'HTML', css:'CSS',
  react:'React', tauri:'Tauri', codemirror:'CodeMirror', vite:'Vite',
  nodedotjs:'Node.js', express:'Express', django:'Django', postgresql:'PostgreSQL', sqlite:'SQLite',
  godotengine:'Godot',  git:'Git', docker:'Docker', githubactions:'GitHub Actions'
}
export function tech(ids){
  return '<ul class="tech">'+ids.split(' ').map(id=>{
    const label=tools[id]
    return `<li>${label}</li>`
  }).join('')+'</ul>'
}
const summaries=[
  'Preview loops, explore stems and bring sounds straight into FL Studio with a Windows VST3 plugin.',
  'An independent game studio exploring how a single upgrade can change an entire run.',
  'A place to share opinions under a pseudonym, follow discussions and build a shared collection of sources.',
  'A single-player bowling roguelite. Hit the score target before the ceiling comes down.'
]
const projectTools=['javascript nodedotjs sqlite','godotengine','python django postgresql','godotengine']
const repos=[
 ['kshg-wiiu-engine','KSHG Wii U Engine','A C++20 homebrew engine for the Wii U. Load models from an SD card, inspect skeletal animation and move the camera with the GamePad.','cplusplus python'],
 ['Simlex','Simlex','A local LaTeX editor for Windows. Edit multi-file documents beside a live PDF preview and compile with a local TeX installation.','typescript rust tauri'],
 ['Godot-MCP','Godot MCP for Windows','A bridge between the Godot editor and MCP clients such as Codex. Check GDScript, run a project and inspect live scene nodes.','godotengine go python']
]
export function profile({projects,photos,github,arrow}){
 const cards=[0,2,1,3].map(i=>{
   const [id,name,type]=projects[i]
   const thumb=i===1?'print-king-small':photos[i]+(i===3?'-small':'')
   return `<a href="${id}.html" class="card ${id}"><img loading="lazy" decoding="async" src="assets/${thumb}.webp" alt=""><div><small>${i===3?'PC game · In development':type}</small><h3>${name}${arrow}</h3><p>${summaries[i]}</p>${tech(projectTools[i])}</div></a>`
 }).join('')
 return `<section class="hero"><div class="photo"><img src="assets/tarik.webp" width="920" height="920" fetchpriority="high" alt="Tarik in a dark coat, seen from behind in a concrete courtyard"></div><div class="copy">
 <div class="eyebrow">Software developer</div><h1>Tarik Marton</h1>
 <p>I build developer tools, web applications and games. I love taking on new projects, especially when they give me a reason to learn how something works under the hood.</p>
 ${tech('cplusplus rust python typescript')}
 <div class="actions"><a class="button" href="#projects">View projects</a><a href="${github}">GitHub ${arrow}</a></div></div></section>
 <section id="projects"><h2>Selected projects</h2><div class="grid">${cards}</div></section>
 <section class="block"><h2>Open source</h2>
 ${repos.map(([slug,name,desc,stack])=>`<a class="repo" href="${github}/${slug}"><div><h3>${name}</h3><p>${desc}</p></div>${tech(stack)}${arrow}</a>`).join('')}
 <a class="more" href="${github}?tab=repositories">All repositories ${arrow}</a></section>
 <section class="block" id="stack"><h2>Technology stack</h2>
 <p>C++, Rust, Python and TypeScript are the languages I use most. The tools I reach for depend on what needs to run, and where.</p>
 ${[['Languages & web standards','cplusplus rust python typescript javascript go html5 css'],['Desktop & frontend','tauri react codemirror vite'],['Backend & data','django nodedotjs express sqlite postgresql'],['Game development & tooling','godotengine git docker githubactions']].map(([label,ids])=>`<div class="stackrow"><h3>${label}</h3>${tech(ids)}</div>`).join('')}
 <p class="formats">I also work with GLSL shaders, GDScript, SQL, shell scripts, LaTeX, MIDI and VST3.</p></section>
 <section id="about"><h2>About me</h2><p>I’m Tarik, a software developer interested in systems programming, graphics and the tools people use to create things. I like projects where I can follow an action all the way through the software, from a key press to a rendered frame or a note playing in a track.</p>
 <div class="interests">
 <div><h3>Computer graphics</h3><p>On the Wii U, I’m exploring how mesh data, textures and bone transforms come together to animate a model in real time.</p></div>
 <div><h3>Reverse engineering</h3><p>I like figuring out unfamiliar file formats. A good test of my understanding is whether I can read the data back and display it correctly in a viewer.</p></div>
 <div><h3>Machine learning</h3><p>One question I’m interested in is how a model represents similarity. In a sound library, what makes two loops feel related even when their tempos differ?</p></div>
 <div><h3>Developer experience</h3><p>With Simlex and Godot MCP, I’m interested in shortening the time between making a change and seeing what it did.</p></div></div>
 <a href="${github}">Find me on GitHub ${arrow}</a></section>`
}

