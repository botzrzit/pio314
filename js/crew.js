// Optional cosmetics funded only by collected stage stars. Never invokes Pi Wallet.
const Crew = (() => {
  const catalog = Object.freeze([
    {id:'classic', cost:0, name:'Classic Cowboy', ar:'الكاوبوي الأصلي', color:'#dcb069'},
    {id:'flint', cost:6, name:'Flint', ar:'فلينت', color:'#ed9a71', file:'flint.webp'},
    {id:'mara', cost:12, name:'Mara', ar:'مارا', color:'#8ad4c4', file:'mara.webp'},
    {id:'sage', cost:20, name:'Sage', ar:'سايج', color:'#abcdf3', file:'sage.webp'}
  ]);
  const anims = {idle:[0,10],run:[10,8],jump:[18,10],shoot:[28,3],dead:[31,10]};
  const key='spio_crew_v1', dir='assets/character/crew/';
  const cache = new Map();
  const cleanId = (id) => catalog.some(h=>h.id===id) ? id : 'classic';
  const has = (data,id) => id==='classic'||data.owned.includes(id);
  function state() {
    try {
      const v=JSON.parse(localStorage.getItem(key)||'{}');
      const owned=Array.isArray(v.owned)?[...new Set(v.owned.filter(id=>id!=='classic'&&cleanId(id)===id))]:[];
      return {owned,selected:owned.includes(v.selected)?v.selected:'classic'};
    } catch { return {owned:[],selected:'classic'}; }
  }
  function credits(stars,data=state()) {
    const earned=Object.entries(stars||{}).reduce((sum,[n,v])=>{
      if(!/^\d+$/.test(n) || +n<1 || +n>100 || !Number.isInteger(v) || v<0 || v>7) return sum;
      return sum+((v&1)?1:0)+((v&2)?1:0)+((v&4)?1:0);
    },0);
    const spent=catalog.reduce((sum,h)=>sum+(data.owned.includes(h.id)?h.cost:0),0);
    return Math.max(0,earned-spent);
  }
  function choose(id,stars,unlock=false) {
    const hero=catalog.find(h=>h.id===id), data=state();
    if(!hero) return {status:'invalid',...data};
    if(!has(data,id)) {
      if(!unlock || credits(stars,data)<hero.cost) return {status:'insufficient',...data};
      if(!cache.get(id)?.ok) return {status:'unavailable',...data};
      data.owned.push(id);
    } else if(hero.file && !cache.get(id)?.ok) return {status:'unavailable',...data};
    data.selected=id;
    try { localStorage.setItem(key,JSON.stringify(data)); }
    catch { return {status:'storage',...state()}; }
    return {status:'ok',...data};
  }
  function load(id) {
    const hero=catalog.find(h=>h.id===id);
    if(!hero?.file) return Promise.resolve(id==='classic');
    const old=cache.get(id);
    if(old?.ok||old?.pending) return old.ready;
    const img=new Image();
    const entry={img,ok:false,pending:true,ready:null};
    cache.set(id,entry);
    entry.ready=new Promise(resolve=>{
      const done=()=>{
        entry.pending=false;
        entry.ok=img.naturalWidth===2048 && img.naturalHeight===1296;
        resolve(entry.ok);
      };
      img.onload=done;
      img.onerror=done;
      img.src=dir+hero.file;
    });
    return entry.ready;
  }
  function portraitURL(id) { return id==='classic'?'assets/character/idle1.png':dir+id+'-portrait.webp'; }
  function draw(ctx,id,anim,frame,x,y,w,h) {
    const item=cache.get(id);
    if(!item?.ok) return false;
    const [start,count]=anims[anim]||anims.idle;
    const i=start+Math.max(0,Math.min(count-1,Math.floor(frame)||0));
    ctx.drawImage(item.img,(i%8)*256,Math.floor(i/8)*216,256,216,x,y,w,h);
    return true;
  }
  return {catalog,state,credits,choose,load,portraitURL,draw,has};
})();
