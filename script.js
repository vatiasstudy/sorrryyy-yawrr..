function go(n){
    document.querySelectorAll('.page').forEach(p=>{
        p.classList.remove('active');
    });
    document.getElementById('page'+n).classList.add('active');
}

/* Full Screen Sprinkling */
const emojis = ['😭','😔','💔','🌹','🥀','😢','💧','❤️','SORRY','💔','🥀'];

setInterval(()=>{
    const el = document.createElement('div');
    el.className = 'fall';
    el.innerText = emojis[Math.floor(Math.random()*emojis.length)];
    
    el.style.left = Math.random()*100 + 'vw';  // FULL WIDTH
    el.style.animationDuration = (3 + Math.random()*4) + 's';
    el.style.fontSize = (20 + Math.random()*20) + 'px';

    document.getElementById('sprinkle-layer').appendChild(el);

    setTimeout(()=>{el.remove();},7000);
},120);
