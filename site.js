fetch("games.json").then(r=>{if(!r.ok)throw Error("catalogue unavailable");return r.json()}).then(games=>{
const root=document.getElementById("games");root.replaceChildren();
if(!games.length){root.textContent="I nuovi giochi arriveranno presto! 🌈";return;}
for(const game of games){
const a=document.createElement("a");a.className="game";a.href=game.url;
const emoji=document.createElement("div");emoji.className="emoji";emoji.textContent=game.emoji;
const title=document.createElement("h3");title.textContent=game.title;
const desc=document.createElement("p");desc.textContent=game.description;
const play=document.createElement("span");play.className="play";play.textContent="▶ Gioca!";
a.append(emoji,title,desc,play);root.append(a);
}
}).catch(()=>{document.getElementById("games").textContent="Ops! Non riesco a trovare i giochi. Riprova più tardi.";});
