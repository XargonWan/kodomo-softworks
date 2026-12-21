/* Original melody and sound effects, synthesized locally with the Web Audio API. */
(() => {
  const $ = id => document.getElementById(id);
  const melody = [72,76,79,76,74,77,81,77,76,79,84,79,77,74,72,67,69,72,76,72,71,74,79,74,72,76,79,76,74,71,72,72];
  const phrases = ["Un passo magico!", "Che bel ballo!", "Gira, Cenerentola!", "Brilla come una stella!", "Il principe sorride!", "Che magia!", "Uno, due, tre!", "Balla ancora!", "Manca una stellina!"];
  let points = 0, offset = 0, ctx, musicOn = false, interval, beat = 0;
  function enableAudio() {
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
    } catch (e) { /* Gameplay is still available without sound. */ }
  }
  function tone(n, duration = .3, delay = 0, volume = .045) {
    if (!ctx) return;
    try {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + delay;
      o.type = "sine";
      o.frequency.value = 440 * Math.pow(2, (n - 69) / 12);
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(volume, t + .025);
      g.gain.exponentialRampToValueAtTime(.0001, t + duration);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + duration + .03);
    } catch(e) { /* Ignore unsupported audio features. */ }
  }
  function playBeat() {
    tone(melody[beat % melody.length], .38, 0, .032);
    if (beat % 4 === 0) tone(melody[beat % melody.length] - 24, .65, 0, .02);
    beat++;
  }
  function musicButton() {
    $("music").textContent = musicOn ? "🔇 Musica: ON" : "🎵 Musica: OFF";
    $("music").setAttribute("aria-pressed", String(musicOn));
  }
  $("music").addEventListener("click", () => {
    enableAudio();
    musicOn = !musicOn;
    clearInterval(interval);
    if (musicOn) { playBeat(); interval = setInterval(playBeat, 420); }
    musicButton();
  });
  function dance(direction) {
    if (points >= 10) return;
    enableAudio();
    tone(88, .22, 0, .075); tone(95, .34, .12, .06);
    points++;
    offset = Math.max(-28, Math.min(28, offset + direction * 12));
    $("position").setAttribute("transform", "translate(" + offset + " 0)");
    const dancers = $("dancers");
    dancers.classList.remove("spin", "bounce");
    void dancers.getBoundingClientRect();
    dancers.classList.add(direction === 0 ? "spin" : "bounce");
    $("score").textContent = "⭐ " + points + "/10";
    $("message").textContent = points === 10 ? "👑 Evviva, regina del ballo!" : phrases[points - 1];
    const star = document.createElementNS("http://www.w3.org/2000/svg", "text");
    star.setAttribute("x", 25 + (points * 73) % 290);
    star.setAttribute("y", 65 + (points * 31) % 170);
    star.setAttribute("font-size", "24");
    star.textContent = "✨";
    $("sparkles").appendChild(star);
    if (points === 10) {
      [72,76,79,84].forEach((n, i) => tone(n, .5, .3 + i * .15, .06));
      $("restart").style.display = "block";
    }
  }
  $("left").addEventListener("click", () => dance(-1));
  $("twirl").addEventListener("click", () => dance(0));
  $("right").addEventListener("click", () => dance(1));
  $("restart").addEventListener("click", () => {
    points = 0; offset = 0;
    $("sparkles").replaceChildren();
    $("position").setAttribute("transform", "translate(0 0)");
    $("score").textContent = "⭐ 0/10";
    $("message").textContent = "Balla con il principe! 🩵";
    $("restart").style.display = "none";
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && musicOn) {
      musicOn = false; clearInterval(interval); musicButton();
    }
  });
})();
