import {tech} from './profile.mjs'
export function details({shot,player,github,arrow}){
const link=(url,title)=>`<a class="more" href="${url}">${title} ${arrow}</a>`
return [
`${tech('javascript nodedotjs express sqlite')}
<h2>From the browser to the playlist</h2>
<p>When I’m working on a track, a melody can be useful even if the original instrument isn’t right. Ansount lets you audition a preview, then choose the material you need. Import MIDI to change the instrument, take an individual stem for a remix or start from a complete FL Studio project.</p>
<h2>Listen to a few loops</h2>${player}
<p>Try switching between the three loops or jump to a different beat on the waveform. Each preview plays independently of the original project files.</p>
<h2>Inside FL Studio</h2><p>The Windows VST3 plugin brings the library into an instrument channel. Browse sounds, play a sample via MIDI and drag it into an arrangement. You can also send a selection from the website to the plugin when signed in on both sides.</p>
${link('https://ansount.com/plugin','Explore the VST3 plugin')}
<h2>How the library works</h2><p>Node.js and Express serve pages rendered with EJS. SQLite stores the catalog, while the original files, covers and encoded previews live alongside it. Separating the preview from the download means you can listen without fetching an entire project.</p>
<p>The library is free to browse and download from. An account adds favorites and publishing. Each sound has its own license and artist credits.</p>${link(github+'/Ansount','Ansount on GitHub')}`,
`
<h2>Gameplay comes first.</h2>
<p>A first throw should feel good before you’ve picked up a single upgrade. A good upgrade gives you a reason to aim differently on your next throw. By the end of a run, we want you to have another combination in mind.</p>
${shot('booth','Spare Me takes place on the night shift at Meridian Bowl.')}
<h2>Prototyping in Godot</h2>
<p>Bowling gives us a clear starting point for a prototype. You need to read the lane, line up a shot and understand why the pins fell the way they did. We use Godot to test that sequence and tune how the controls respond before adding more ways to change the outcome.</p>
<h2>Our first game</h2>
<p>Spare Me adds a score target, a descending ceiling and a workshop between lanes. You might start with a single ball and finish with a throw that sets off several collisions at once. The game is in development for Windows PC.</p>
${shot('boiler-room','The view beyond the booth in the boiler room.')}
${link('spare-me.html','See how Spare Me plays')}`,
`${tech('python django postgresql sqlite')}
<h2>Speak under a name you choose</h2>
<p>On <a href="https://anbloq.com">anbloq.com</a>, you can post under a pseudonym. The idea is to give people room to share an unpopular view or ask a basic question without attaching their real name to every conversation.</p>
${shot('anbloq-gaming','The gaming forum splits broad subjects into more focused conversations.')}
<h2>Follow an argument over time</h2>
<p>Imagine asking whether a game should let players save in the middle of a run. One person might care about difficulty, another about accessibility. A thread keeps the replies and their history together, so someone arriving later can follow how the discussion developed.</p>
<p>The Gaming forum has 20 sections. Choose Game Development for a design question like this, or browse Mods &amp; Modding to see how players change existing games.</p>
<h2>From discussions to shared knowledge</h2>
<p>Useful references can outlast the thread where they first came up. Anbloq lets contributors maintain knowledge articles and share sources. A private file library gives each account a separate place to keep material.</p>
${shot('anbloq-knowledge','Knowledge lets readers search Anbloq and Wikipedia or browse articles by subject.')}
${shot('anbloq-sources','The source library collects links and lets you search by title, website, note or account.')}
<h2>Behind the platform</h2>
<p>Anbloq is an open-source Django application with eight interface languages and moderation tools. A local instance can run on SQLite, with PostgreSQL available for deployment.</p>
<div class="actions">${link('https://anbloq.com','Open anbloq.com')}${link(github+'/Anbloq','Source code')}</div>`,
`<dl class="facts"><div><dt>Genre</dt><dd>Bowling roguelite</dd></div><div><dt>Platform</dt><dd>Windows PC</dd></div><div><dt>Mode</dt><dd>Single-player</dd></div><div><dt>Languages</dt><dd>English & German</dd></div></dl>
<h2>Line up your first throw</h2>
<p>The pins are familiar. The stakes are different. Each lane has a score target, and a spiked ceiling hangs above you. Read the pin layout, choose your line and send the ball down the lane. A good first hit can carry through the rest of the formation.</p>
${shot('approach','A view down the lane before the first throw.')}
<h2>Build a combination</h2>
<p>Between lanes, the workshop offers three upgrades. Think about how a new effect might interact with the ones you already have. A split ball can reach two groups of pins. Add a chain reaction and each impact becomes another chance to clear the lane.</p>
${shot('workshop','Choose an upgrade for the next lane.')}
${shot('strike','A single impact can trigger a chain reaction.')}
<h2>When the phone rings</h2><p>Sometimes the next decision comes from the other end of the phone. Listen to the caller and decide whether to trust them. You still have to get through the next lane with the choices you make.</p>
${shot('call','An incoming call at Meridian Bowl.')}
<h2>Beyond lane 20</h2><p>Survive all 20 lanes to take your upgrades into endless mode. That’s where you find out how far your combination can carry you. Or start another run and try the upgrade you passed over last time.</p>
${link('silverstone.html','Meet Silverstone Entertainment')}`
]}
