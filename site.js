const translations={
it:{language:"Lingua",tagline:"Un mondo di giochi inventati dai bambini!",choose:"✨ Scegli un gioco",credit:"Creati con fantasia e amore. 💜",source:"Codice sorgente su GitHub",start:"♫ Avvia musica",pause:"⏸ Pausa musica",retry:"♫ Riprova musica",play:"▶ Gioca!",loading:"Sto preparando i giochi…",empty:"I nuovi giochi arriveranno presto! 🌈",error:"Ops! Non riesco a trovare i giochi. Riprova più tardi."},
en:{language:"Language",tagline:"A world of games invented by children!",choose:"✨ Choose a game",credit:"Made with imagination and love. 💜",source:"Source code on GitHub",start:"♫ Play music",pause:"⏸ Pause music",retry:"♫ Retry music",play:"▶ Play!",loading:"Getting the games ready…",empty:"New games are coming soon! 🌈",error:"Oops! Couldn't find the games. Please try again later."},
ja:{language:"言語",tagline:"子どもたちが考えたゲームの世界！",choose:"✨ ゲームをえらぼう",credit:"想像力と愛をこめて作りました。💜",source:"GitHubでソースコードを見る",start:"♫ 音楽をならす",pause:"⏸ 音楽をとめる",retry:"♫ 音楽をもう一度",play:"▶ あそぶ！",loading:"ゲームを準備しています…",empty:"新しいゲームがもうすぐ登場！🌈",error:"ゲームが見つかりません。もう一度試してね。"}
};
const gamesText={
"babbo-natale":{en:["Santa's Endless Mountain","Slide down the snow and collect lots of presents!"],ja:["サンタさんの終わらない雪山","雪山をすべってプレゼントをたくさん集めよう！"]},
"candy-princess":{en:["The Musical Candy Princess","Collect 15 candies in the princess's magical kingdom, with music and a magic wand!"],ja:["音楽とキャンディのお姫さま","音楽と魔法のつえで、お姫さまの魔法の国のキャンディを15個集めよう！"]},
"cenerentola":{en:["Cinderella and the Magical Ball","Dance with the prince, twirl and collect ten sparkling stars! With magical music and sounds."],ja:["シンデレラと魔法の舞踏会","王子さまと踊って、くるっと回って、きらきら星を10個集めよう！魔法の音楽と効果音つき。"]},
"giardino-fatina":{en:["The Fairy's Garden","Paint flowers with magical watercolors and play with the cat!"],ja:["妖精のお花畑","魔法の水彩絵の具でお花をぬって、ねこと遊ぼう！"]},
"principessa-caramelle":{en:["The Candy Princess","Collect 10 sweets with your magic wand!"],ja:["キャンディのお姫さま","魔法のつえでお菓子を10個集めよう！"]},
"principessa-dottore":{en:["The Princess's Animated Doctor Visit","Watch the doctor walk, examine the princess, give a pretend magical shot and put on a pink bandage. With voices and animations."],ja:["お姫さまとお医者さん","お医者さんが歩いて診察し、魔法の注射ごっこをして、ピンクのばんそうこうを貼るよ。音声とアニメーションつき。"]},
"santa-lucia":{en:["Saint Lucia and the Magical Donkey","Collect 4 presents and 6 candies with the little donkey!"],ja:["聖ルチアと魔法のロバ","ロバさんとプレゼントを4個、キャンディを6個集めよう！"]}
};
let lang;try{lang=localStorage.getItem("kodomo-lang")}catch{}
lang=translations[lang]?lang:(translations[navigator.language.split("-")[0]]?navigator.language.split("-")[0]:"it");
let games=null,failed=false;
function render(){
 const t=translations[lang];window.kodomoText=t;document.documentElement.lang=lang;
 document.getElementById("language").value=lang;
 for(const [id,key] of Object.entries({"language-label":"language",tagline:"tagline",choose:"choose",credit:"credit","source-link":"source"}))document.getElementById(id).textContent=t[key];
 const music=document.getElementById("music");music.textContent=music.getAttribute("aria-pressed")==="true"?t.pause:t.start;
 const root=document.getElementById("games");root.replaceChildren();
 if(failed||!games||!games.length){root.textContent=failed?t.error:!games?t.loading:t.empty;return;}
 for(const game of games){
 const a=document.createElement("a");a.className="game";const url=new URL(game.url,location.href);url.searchParams.set("lang",lang);a.href=url.href;
 const translated=gamesText[game.id]?.[lang];
 const emoji=document.createElement("div");emoji.className="emoji";emoji.textContent=game.emoji;
 const title=document.createElement("h3");title.textContent=translated?.[0]||game.title;
 const desc=document.createElement("p");desc.textContent=translated?.[1]||game.description;
 const play=document.createElement("span");play.className="play";play.textContent=t.play;
 a.append(emoji,title,desc,play);root.append(a);
 }
}
document.getElementById("language").addEventListener("change",e=>{lang=e.target.value;try{localStorage.setItem("kodomo-lang",lang)}catch{}render()});
render();
fetch("games.json").then(r=>{if(!r.ok)throw Error("catalogue unavailable");return r.json()}).then(data=>{games=data;render()}).catch(()=>{failed=true;render()});
