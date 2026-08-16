
const prompts = [
  "Just like I did every day, I…",
  "But then, something happened. You’re never going to believe this, but…",
  "And because of this…",
  "Why this story is so Punks & Pinstripes is because…",
  "The part nobody expected was…",
  "Years later, the only thing we still argued about was…"
];

const seedStories = [
  {
    id:"seed-1", title:"The Tuesday Everything Broke", created:"Playtest archive",
    parts:[
      "Just like I did every day, I showed up early, fixed the coffee machine, and pretended the board meeting mattered more than the person crying in the elevator.",
      "But then, something happened. You’re never going to believe this, but the elevator stopped between floors and the person crying turned out to be the CEO of our biggest competitor.",
      "And because of this, we spent forty minutes talking honestly, missed both of our meetings, and launched a company together six months later.",
      "Why this story is so Punks & Pinstripes is because the real opportunity appeared only after the impressive plans failed."
    ],
    comments:[
      {name:"Punk #17",text:"The broken elevator is the best networking platform I have ever heard of."},
      {name:"Punk #9",text:"This feels true because nobody exchanged a pitch deck."}
    ],tags:["surprising","true"]
  },
  {
    id:"seed-2", title:"The Name Tag Rebellion", created:"Playtest archive",
    parts:[
      "Just like I did every day, I wrote my title beneath my name because it seemed easier than explaining who I was becoming.",
      "But then, something happened. You’re never going to believe this, but every name tag at the event was accidentally printed with the same title: INTERN.",
      "And because of this, the room stopped sorting itself by rank and started asking better questions.",
      "Why this story is so Punks & Pinstripes is because the most useful thing in the room was a printing error that made everyone equal."
    ],
    comments:[{name:"Punk #31",text:"Please make INTERN the official dress code."}],tags:["surprising"]
  }
];

function loadStories(){
  const saved = JSON.parse(localStorage.getItem("ppStories") || "[]");
  return [...saved, ...seedStories];
}
function saveUserStories(stories){ localStorage.setItem("ppStories", JSON.stringify(stories)); }
function showToast(message){
  const t=document.getElementById("toast"); if(!t)return;
  t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);
}
function escapeHtml(str=""){
  return str.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
}

function initDashboard(){
  const startBtn=document.getElementById("startBtn"); if(!startBtn)return;
  let total=4,current=0,parts=[],title="";
  const setup=document.getElementById("setupCard"),write=document.getElementById("writeCard"),
        pass=document.getElementById("passCard"),reveal=document.getElementById("revealCard"),
        entry=document.getElementById("storyEntry");
  function draw(){
    const progress=document.getElementById("progressRow"),avatars=document.getElementById("avatarRow");
    progress.innerHTML="";avatars.innerHTML="";
    for(let i=0;i<total;i++){
      if(i>0){const line=document.createElement("div");line.className="progress-line";progress.appendChild(line)}
      const dot=document.createElement("div");dot.className="progress-dot "+(i<current?"done":i===current?"current":"");dot.textContent=i+1;progress.appendChild(dot);
      const card=document.createElement("div");card.className="avatar-card "+(i<current?"done":i===current?"current":"");
      card.innerHTML=`<div class="avatar-art"></div><div class="avatar-status">${i<current?"DONE":i===current?"YOUR TURN":"WAITING"}<br>PUNK #${i+1}</div>`;
      avatars.appendChild(card);
    }
  }
  function begin(){
    total=+document.getElementById("punkCount").value;title=document.getElementById("storyTitle").value.trim()||"Untitled Collision";
    current=0;parts=[];setup.hidden=true;write.hidden=false;pass.hidden=true;reveal.hidden=true;
    document.getElementById("statusText").textContent="IN PROGRESS";loadTurn();draw();
  }
  function loadTurn(){
    document.getElementById("turnLabel").textContent=`YOUR TURN, PUNK #${current+1}`;
    document.getElementById("promptText").textContent=prompts[current]||"Add the final complication…";
    entry.value="";document.getElementById("charCount").textContent="0";entry.focus();
  }
  function submit(){
    const text=entry.value.trim();if(!text){showToast("Give the story something to work with.");return}
    parts.push(text);current++;write.hidden=true;
    if(current>=total){revealStory()}else{pass.hidden=false;draw()}
  }
  let completedStoryId=null;
  function persistCompletedStory(){
    if(completedStoryId) return completedStoryId;
    const story={id:`story-${Date.now()}`,title,created:new Date().toLocaleString(),parts:[...parts],comments:[],tags:["new"]};
    let saved=[];
    try{ saved=JSON.parse(localStorage.getItem("ppStories")||"[]"); if(!Array.isArray(saved)) saved=[]; }catch(e){ saved=[]; }
    saved.unshift(story);saveUserStories(saved);completedStoryId=story.id;
    return completedStoryId;
  }
  function revealStory(){
    draw();document.getElementById("statusText").textContent="COMPLETE";
    persistCompletedStory();
    reveal.hidden=false;
    reveal.innerHTML=`<div class="story-card"><div class="kicker">THE COLLISION</div><h3>${escapeHtml(title)}</h3>
      <div class="story-text">${parts.map((p,i)=>`<p><strong>${escapeHtml(prompts[i]||"Then…")}</strong><br>${escapeHtml(p)}</p>`).join("")}</div>
      <div class="actions"><button class="btn yellow" id="publishBtn">SEE IT ON THE WALL →</button><button class="btn ghost" id="againBtn">START ANOTHER</button></div></div>`;
    document.getElementById("publishBtn").onclick=publish;
    document.getElementById("againBtn").onclick=reset;
  }
  function publish(){
    persistCompletedStory();
    showToast("Story pinned to the wall.");setTimeout(()=>location.href="stories.html",350);
  }
  function reset(){setup.hidden=false;write.hidden=true;pass.hidden=true;reveal.hidden=true;document.getElementById("statusText").textContent="READY";current=0;parts=[];completedStoryId=null;draw()}
  startBtn.onclick=begin;document.getElementById("submitPartBtn").onclick=submit;
  document.getElementById("nextPunkBtn").onclick=()=>{pass.hidden=true;write.hidden=false;loadTurn();draw()};
  entry.oninput=()=>document.getElementById("charCount").textContent=entry.value.length;
  draw();
}

function storyCard(story){
  const complete = story.parts.map((p,i)=>`<p><strong>${escapeHtml(prompts[i]||"Then…")}</strong><br>${escapeHtml(p)}</p>`).join("");
  const comments=(story.comments||[]).map((c,i)=>`<div class="comment"><div class="comment-avatar" aria-hidden="true"></div><div><strong>${escapeHtml(c.name)}</strong><p>${escapeHtml(c.text)}</p></div></div>`).join("");
  return `<article class="story-card" data-tags="${(story.tags||[]).join(" ")}">
    <div class="kicker">${escapeHtml(story.created||"")}</div><h3>${escapeHtml(story.title)}</h3>
    <div class="story-text">${complete}</div>
    ${story.parts[3]?`<div class="story-reflection">${escapeHtml(story.parts[3])}</div>`:""}
    <h4 style="font-family:'Courier New',monospace">MEMBER COMMENTS (${(story.comments||[]).length})</h4>
    <div id="comments-${story.id}">${comments||'<p class="help">No comments yet. Be the first Punk to answer back.</p>'}</div>
    <div class="field"><label for="name-${story.id}">YOUR NAME</label><input id="name-${story.id}" placeholder="Punk #..."></div>
    <div class="field"><label for="comment-${story.id}">ADD A COMMENT</label><textarea id="comment-${story.id}" style="min-height:90px" placeholder="What surprised you, felt true, or needs to be challenged?"></textarea></div>
    <button class="btn" data-comment="${story.id}">POST IT →</button></article>`;
}
function initStories(){
  const wall=document.getElementById("storyWall");if(!wall)return;
  let filter="all";
  function render(){
    const stories=loadStories().filter(s=>filter==="all"||(s.tags||[]).includes(filter));
    wall.innerHTML=stories.length?stories.map(storyCard).join(""):'<div class="empty-state">Nothing here yet. Go start trouble in the Story Circle.</div>';
    wall.querySelectorAll("[data-comment]").forEach(btn=>btn.onclick=()=>addComment(btn.dataset.comment));
  }
  function addComment(id){
    const text=document.getElementById(`comment-${id}`).value.trim();if(!text){showToast("Write the comment first.");return}
    const name=document.getElementById(`name-${id}`).value.trim()||"Anonymous Punk";
    let saved=JSON.parse(localStorage.getItem("ppStories")||"[]");
    let story=saved.find(s=>s.id===id);
    if(!story){
      const seed=seedStories.find(s=>s.id===id);story={...seed,comments:[...(seed.comments||[])]};saved.unshift(story);
    }
    story.comments=story.comments||[];story.comments.push({name,text});saveUserStories(saved);showToast("Comment posted.");render();
  }
  document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("active",x===b));render()});
  render();
}


document.addEventListener("DOMContentLoaded",()=>{initDashboard();initStories();});

/* V4.3 presentation-state hook only. Gameplay remains unchanged. */
(function(){
  function syncArtState(){
    var write=document.getElementById('writeCard');
    var pass=document.getElementById('passCard');
    var reveal=document.getElementById('revealCard');
    var active=(write && !write.hidden)||(pass && !pass.hidden)||(reveal && !reveal.hidden);
    document.body.classList.toggle('circle-active',!!active);
  }
  document.addEventListener('click',function(){setTimeout(syncArtState,0)});
  document.addEventListener('DOMContentLoaded',syncArtState);
})();
