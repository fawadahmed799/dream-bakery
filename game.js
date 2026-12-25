(() => {
  'use strict';
  const levels = [
    {name:'CUPCAKE CORNER',title:'A sweet start!',treat:'🧁',orders:[['strawberry','pink frosting','sprinkles'],['blueberry','vanilla frosting','star sprinkles'],['chocolate','pink frosting','cherry']]},
    {name:'COOKIE CARNIVAL',title:'Cookie celebration!',treat:'🍪',orders:[['chocolate chip','heart icing'],['rainbow','vanilla icing','sprinkles'],['double chocolate','pink icing']]},
    {name:'DONUT WONDERLAND',title:'Donut dreams!',treat:'🍩',orders:[['strawberry glaze','rainbow sprinkles'],['chocolate glaze','star sprinkles'],['vanilla glaze','blueberry']]},
    {name:'CAKE STUDIO',title:'Make it memorable!',treat:'🎂',orders:[['vanilla cake','pink frosting','strawberry'],['chocolate cake','vanilla frosting','cherry'],['rainbow cake','pink frosting','star sprinkles']]},
    {name:'ROYAL DESSERT PALACE',title:'The grand finale!',treat:'🍰',orders:[['rainbow cake','pink frosting','rainbow sprinkles'],['chocolate cake','vanilla frosting','strawberry','star sprinkles'],['vanilla cake','pink frosting','cherry','heart icing']]}
  ];
  const customers=[['🐰','Rosie'],['🐻','Benny'],['🦊','Poppy'],['🐼','Mochi'],['🐱','Luna'],['🐸','Minty']];
  const ingredients=[
    {name:'chocolate',emoji:'🍫',group:'base'},
    {name:'vanilla icing',emoji:'🍦',group:'frosting'},
    {name:'pink icing',emoji:'🌸',group:'frosting'},
    {name:'rainbow sprinkles',emoji:'🌈',group:'topping'},
    {name:'strawberry',emoji:'🍓',group:'fruit'},{name:'blueberry',emoji:'🫐',group:'fruit'},{name:'cherry',emoji:'🍒',group:'fruit'},
    {name:'pink frosting',emoji:'🌸',group:'frosting'},{name:'vanilla frosting',emoji:'🍦',group:'frosting'},{name:'chocolate frosting',emoji:'🍫',group:'frosting'},
    {name:'sprinkles',emoji:'🌈',group:'topping'},{name:'star sprinkles',emoji:'⭐',group:'topping'},{name:'heart icing',emoji:'💖',group:'topping'},
    {name:'chocolate chip',emoji:'🍫',group:'base'},{name:'rainbow',emoji:'🌈',group:'base'},{name:'double chocolate',emoji:'🍩',group:'base'},
    {name:'strawberry glaze',emoji:'🍓',group:'glaze'},{name:'chocolate glaze',emoji:'🍫',group:'glaze'},{name:'vanilla glaze',emoji:'🍦',group:'glaze'},
    {name:'vanilla cake',emoji:'🍰',group:'base'},{name:'chocolate cake',emoji:'🍫',group:'base'},{name:'rainbow cake',emoji:'🌈',group:'base'}
  ];
  const st=load();
  let level=Math.min(st.level,4), orderIndex=st.orderIndex||0, coins=st.coins||0, selection=[], phase='idle', sound=true, currentOrder=[];
  const $=id=>document.getElementById(id);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function load(){try{return JSON.parse(localStorage.getItem('dreamBakerySave'))||{level:0,orderIndex:0,coins:0,decor:[]}}catch{return{level:0,orderIndex:0,coins:0,decor:[]}}}
  function save(){localStorage.setItem('dreamBakerySave',JSON.stringify({level,orderIndex,coins,decor:st.decor||[]}))}
  function order(){const lv=levels[level];currentOrder=lv.orders[orderIndex%lv.orders.length];return currentOrder}
  function render(){const lv=levels[level],need=order(),c=customers[(level*3+orderIndex)%customers.length];$('coins').textContent=coins;$('levelKicker').textContent=`LEVEL ${level+1} · ${lv.name}`;$('welcome').textContent=lv.title;$('customerEmoji').textContent=c[0];$('customerName').textContent=`${c[1]} wants...`;$('orderText').textContent='a '+need.join(' + ');$('orderTags').innerHTML=need.map(x=>`<span class="tag">${esc(x)}</span>`).join('');$('progressFill').style.width=`${Math.round(orderIndex/lv.orders.length*100)}%`;$('dessert').textContent=lv.treat;
    const groups=[['Mix','🥣'],['Bake','🔥'],['Decorate','✨'],['Serve','💌']];$('steps').innerHTML=groups.map((x,i)=>`<span class="step ${phase===['mix','bake','decorate','serve'][i]?'active':(['mix','bake','decorate','serve'].indexOf(phase)>i?'done':'')}">${x[1]} ${x[0]}</span>`).join('');
    const avail=ingredients.filter(i=>need.some(n=>n===i.name)||(['mix','bake','decorate'].includes(phase)&&i.group==='base'));
    $('choices').innerHTML=(phase==='idle'?avail:avail).map(i=>`<button class="choice ${selection.includes(i.name)?'selected':''}" data-ingredient="${esc(i.name)}"><span>${i.emoji}</span><small>${esc(i.name)}</small></button>`).join('');$('dessert').textContent=ingredientEmoji(selection);
    $('actionBtn').innerHTML=phase==='idle'?'Start baking <span>→</span>':phase==='mix'?'Mix it up <span>🥣</span>':phase==='bake'?'Bake dessert <span>🔥</span>':phase==='decorate'?'Finish decorating <span>✨</span>':'Serve customer <span>💌</span>';
    $('tip').textContent=phase==='idle'?'Tap Start baking, then choose ingredients for the order.':phase==='mix'?'Choose the base or ingredients, then mix!':phase==='bake'?'Your batter is ready. Tap Bake dessert!':phase==='decorate'?'Pick every decoration from the customer’s order.':'Check your creation, then serve!';$('skipBtn').classList.toggle('hidden',phase==='idle');
  }
  function toast(s){const t=$('toast');t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1900)}
  function chime(freq=660){if(!sound)return;try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.frequency.value=freq;o.type='sine';g.gain.setValueAtTime(.07,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.22);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.23)}catch{}}
  function showModal(html){$('modal').innerHTML=html;$('modalBackdrop').classList.remove('hidden')}
  function closeModal(){$('modalBackdrop').classList.add('hidden')}
  function start(){phase='mix';selection=[];render()}
  function nextPhase(){if(phase==='idle'){start();return}if(phase==='mix'){phase='bake';$('dessert').classList.add('pop');setTimeout(()=>$('dessert').classList.remove('pop'),500);chime(520)}else if(phase==='bake'){phase='decorate';chime(600)}else if(phase==='decorate'){phase='serve';chime(740)}else if(phase==='serve'){serve()}render()}
  function serve(){const want=order(),correct=want.every(x=>selection.includes(x));if(!correct){toast('A couple of order items are missing!');chime(250);phase='decorate';render();return}const reward=18+level*7;coins+=reward;orderIndex++;save();chime(880);if(orderIndex>=levels[level].orders.length){if(level<levels.length-1){level++;orderIndex=0;save();showModal(`<div class="hero-emoji">🎉</div><h2>Level complete!</h2><p>You earned <b>${reward} coins</b> and unlocked<br>${esc(levels[level].name.toLowerCase())}!</p><button class="primary-btn" id="modalGo">Open my new bakery ✨</button>`);$('modalGo').onclick=()=>{closeModal();render()}}else{orderIndex=0;save();showModal(`<div class="hero-emoji">👑</div><h2>Bakery superstar!</h2><p>You served every level and made the Royal Dessert Palace shine!</p><button class="primary-btn" id="modalGo">Bake another treat 🧁</button>`);$('modalGo').onclick=()=>{closeModal();render()}}}else{showModal(`<div class="hero-emoji">${customers[(level*3+orderIndex-1)%customers.length][0]}</div><h2>Yum! Perfect!</h2><p>${reward} coins added to your purse.<br>Your customer loves the dessert!</p><button class="primary-btn" id="modalGo">Next order →</button>`);$('modalGo').onclick=()=>{closeModal();phase='idle';selection=[];render()}}}
  document.addEventListener('click',e=>{const b=e.target.closest('[data-ingredient]');if(b){const n=b.dataset.ingredient;selection=selection.includes(n)?selection.filter(x=>x!==n):[...selection,n];$('dessert').textContent=ingredientEmoji(selection);render();chime(490);return}const nav=e.target.closest('.nav-item');if(nav){document.querySelectorAll('.nav-item').forEach(x=>x.classList.toggle('active',x===nav));if(nav.dataset.tab==='shop')shop();if(nav.dataset.tab==='menu')recipeBook();return}});
  function ingredientEmoji(selected){const all=selected.map(n=>ingredients.find(x=>x.name===n)?.emoji).filter(Boolean);return all.length?all.slice(-2).join('')+levels[level].treat:levels[level].treat}
  $('actionBtn').onclick=nextPhase;$('skipBtn').onclick=()=>{phase='idle';selection=[];render()};$('soundBtn').onclick=()=>{sound=!sound;$('soundBtn').textContent=sound?'♫':'🔇';toast(sound?'Sound on':'Sound off')};$('bookBtn').onclick=recipeBook;
  function recipeBook(){const items=levels.map((l,i)=>`<li>${l.treat} ${l.name}<span>${i<=level?'🔓':'🔒'}</span></li>`).join('');showModal(`<button class="modal-close" data-close>×</button><div class="hero-emoji">📖</div><h2>Recipe book</h2><p>Finish each bakery to unlock the next one.</p><ul class="modal-list">${items}</ul><button class="primary-btn" data-close>Back to baking</button>`)}
  function shop(){const decor=[['🌷','Tulip table','45'],['🎀','Pink ribbons','55'],['🪟','Sunny windows','70'],['✨','Sparkle lights','85']];showModal(`<button class="modal-close" data-close>×</button><div class="hero-emoji">🛍️</div><h2>Bakery decor</h2><p>Make your shop extra cozy with your baking coins!</p><div class="shop-grid">${decor.map((d,i)=>`<button class="shop-item" data-buy="${i}">${d[0]}<br>${d[1]}<b>${st.decor?.includes(i)?'Owned ✓':`🪙 ${d[2]}`}</b></button>`).join('')}</div><button class="primary-btn" data-close>Back to bakery</button>`)}
  $('modal').addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeModal();const buy=e.target.closest('[data-buy]');if(buy){const i=+buy.dataset.buy,cost=[45,55,70,85][i];if(st.decor?.includes(i)){toast('You already have this decor!');return}if(coins<cost){toast('Bake a few treats to earn more coins!');return}coins-=cost;st.decor=st.decor||[];st.decor.push(i);save();$('coins').textContent=coins;shop();toast('Decor added to your bakery!')}});
  $('modalBackdrop').addEventListener('click',e=>{if(e.target===$('modalBackdrop'))closeModal()});
  render();if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
})();
