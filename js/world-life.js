// Decorative world layers. No access to stage state, saves, collision or audio.
const WorldLife = (() => {
  const TAU = Math.PI * 2, WIDTH = 1350, HEIGHT = 370;
  const palette = {
    nature:    {hills:['#91bd64','#60a64c','#387f47'],edge:['#4b8728','#66a634','#8ac244','#a6c651'], blooms:['#ffe191','#fff3cd','#f6acb3'],mote:'#ffea9e'},
    graveyard:{hills:['#66637e','#4b4b66','#3a4358'],edge:['#33454c','#526553','#77785c','#9b8c6f'], blooms:['#baadd0','#d7d6b8'],mote:'#a4e6cf'},
    winter:   {hills:['#a9d8e5','#81bbd3','#649cbb'],edge:['#87bdcf','#c6ecf3','#e0f7fc','#98cbdc'], blooms:['#effbff','#c7ebff'],mote:'#f1fcff'},
    desert:   {hills:['#e3af75','#cc8b54','#9c6040'],edge:['#a8793c','#ceaa63','#86904c','#ad985d'], blooms:['#f3d68b','#f3a87c'],mote:'#ffe0ad'}
  };
  const cache=new Map();
  const unit=(n)=>{n=Math.imul(n^n>>>16,0x45d9f3b);n=Math.imul(n^n>>>16,0x45d9f3b);return ((n^n>>>16)>>>0)/4294967296;};
  const wrap=(n,m)=>((n%m)+m)%m;
  const ridge=(x,i)=> HEIGHT*(.36+i*.15)+Math.sin(x/WIDTH*TAU*(2+i)+i*.85)*45/(1+i*.33)+Math.cos(x/WIDTH*TAU*(5-i))*18;
  const ellipse=(c,x,y,w,h,a=0)=>{c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);c.fill();};
  const line=(c,x1,y1,x2,y2)=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();};
  function ridgeArt(theme,i){
    const key=theme+'-'+i;
    if(cache.has(key)) return cache.get(key);
    const a=document.createElement('canvas');a.width=WIDTH;a.height=HEIGHT;
    const c=a.getContext('2d'), p=palette[theme], col=p.hills[i];
    const g=c.createLinearGradient(0,75,0,HEIGHT);
    g.addColorStop(0,i===0?col+'e5':col);g.addColorStop(1,p.hills[Math.min(i+1,2)]);
    c.fillStyle=g;
    c.beginPath();c.moveTo(0,HEIGHT);
    for(let x=0;x<=WIDTH;x+=5)c.lineTo(x,ridge(x,i));
    c.lineTo(WIDTH,HEIGHT);c.closePath();c.fill();
    c.save();c.clip();
    for(let j=1;j<=8;j++){
      c.beginPath();c.moveTo(0,HEIGHT);
      for(let x=0;x<=WIDTH;x+=8)c.lineTo(x,ridge(x,i)+j*(9+i*2)+Math.sin(x/WIDTH*TAU*6+j*.2)*j*2);
      c.lineTo(WIDTH,HEIGHT);c.closePath();
      c.fillStyle=j%2?'#2b4a4220':'#f4dfa31a';c.fill();
    }
    for(let j=0;j<520;j++){
      const x=unit(j*67+i*349)*WIDTH,y=ridge(x,i)+5+unit(j*131+91)*191;
      c.fillStyle=j%4? '#19262116':'#fff3b729';
      ellipse(c,x,y,1+unit(j*63+8)*(j%4?11:20),.5+unit(j*47+13)*1.5,Math.cos(x/WIDTH*TAU*(i+2))*.19);
    }
    c.restore();
    if(i!==2) {
      for(let j=1;j<39;j++){
        const x=14+j*34+(unit(j*37+i*31)-.5)*17,y=ridge(x,i)+1;
        if(unit(j*61+i*43)<.42) continue;
        const h=(12+unit(j*47+i*57)*25)*(i?.85:.68);
        c.fillStyle=col;
        if(theme==='nature'||theme==='winter'){
          c.beginPath();c.moveTo(x-h*.3,y+1);c.lineTo(x-h*.14,y-h*.36);c.lineTo(x-h*.21,y-h*.33);c.lineTo(x,y-h);c.lineTo(x+h*.24,y-h*.36);c.lineTo(x+h*.14,y-h*.39);c.lineTo(x+h*.33,y+2);c.closePath();c.fill();
        } else if(theme==='desert'){
          c.fillRect(x-2,y-h*.7,4,h*.72);c.fillRect(x-8,y-h*.40,16,3);c.fillRect(x-8,y-h*.58,3,h*.2);c.fillRect(x+5,y-h*.53,3,h*.15);
        } else {
          c.strokeStyle=col;c.lineWidth=2;
          line(c,x,y,x+3,y-h);line(c,x+1,y-h*.37,x-9,y-h*.67);line(c,x+2,y-h*.53,x+11,y-h*.8);
        }
      }
    }
    cache.set(key,a);return a;
  }
  function background(c,theme,w,h,camera,t,cave,reduced){
    if(!palette[theme]) return;
    const scale=Math.max(.57,h/570), span=WIDTH*scale;
    c.save();
    for(let i=0;i<3;i++){
      const x=-wrap(camera*(.10+i*.17),span), y=h-HEIGHT*scale+(i===2?15:0);
      c.globalAlpha=(1-cave)*[.66,.82,.93][i];
      const a=ridgeArt(theme,i);
      for(let xx=x;xx<w;xx+=span) c.drawImage(a,xx,y,span+.5,HEIGHT*scale+1);
    }
    c.globalAlpha=1-cave;
    if(theme==='nature' && !reduced){
      // Clouds drift more slowly than the hills; small groups are intentionally asymmetric.
      c.fillStyle='#fff6db43';
      for(let i=0;i<4;i++){
        const x=wrap(i*(w+195)/4 + t*(4+i*.4) - camera*.065,w+195)-90,y=h*(.18+i*.075);
        ellipse(c,x,y,35+i*6,7+i*1.4);
        ellipse(c,x-7,y-5,17+i*2,7+i*.7);
        ellipse(c,x+15,y-2,21,8);
      }

      // Three small flocks stay behind the playable terrain.
      for(let i=0;i<3;i++){
        const x=wrap(t*(15+i*1.8)-camera*.135+i*177,w+105)-40;
        const y=h*(.24+i*.075)+Math.sin(t*.74+i)*6;
        const k=2+Math.sin(t*8+i*1.5)*2.3;
        c.strokeStyle='#354c538c';c.lineWidth=1.15;
        c.beginPath();c.moveTo(x-7,y-k);c.quadraticCurveTo(x-4,y-k-1,x,y);c.quadraticCurveTo(x+3,y-k-1,x+7,y-k);c.stroke();
      }
    }
    c.restore();
  }
  function edgeAndAir(c,ld,tiles,camera,w,h,ts,t,cave,reduced,actor){
    const p=palette[ld?.theme];
    const floor=ld?.cells?.[ld.gndRow], above=ld?.cells?.[ld.gndRow-1];
    if(!p||!floor||!above) return;
    const y=ld.gndRow*ts+1;
    c.save();
    if(y>camera.y-12 && y<camera.y+h+12) {
      const first=Math.max(1,Math.floor(camera.x/ts)-1),last=Math.min(ld.cols-2,Math.ceil((camera.x+w)/ts)+1);
      for(let i=first;i<=last;i++){
        if(floor[i]!==tiles.GND || above[i]!==tiles.AIR || floor[i-1]!==tiles.GND || floor[i+1]!==tiles.GND) continue;
        const seed=i*811+(ld.num||1)*31, x=i*ts;
        if(unit(seed)<.23)continue;
        c.globalAlpha=(ld.theme==='winter' ? 1-cave : 1)*.87;
        const count=ld.theme==='nature'?5:3;
        const near=actor && Math.abs(actor.y+actor.h-y)<18 ? Math.max(0,1-Math.abs(actor.x+actor.w*.5-(x+ts*.5))/45) : 0;
        for(let j=0;j<count;j++){
          const a=seed+j*437, bx=x+3+j*(25/(count-1))+(unit(a+13)-.5)*4;
          let ht=4+unit(a+64)*7; if(ld.theme==='nature')ht+=3;
          const sway=(reduced?0:Math.sin(t*2.35+i*.77+j*.34)*2.4)+(unit(a+9)-.5)*3+(reduced?0:near*Math.sign(actor?.vx||0)*6);
          c.fillStyle=p.edge[j%p.edge.length];
          c.beginPath();c.moveTo(bx-1.4,y+1);
          c.quadraticCurveTo(bx-.2,y-ht*.55,bx+sway,y-ht);
          c.quadraticCurveTo(bx+1.9,y-ht*.43,bx+1.4,y+1);c.fill();
          if(j===1&&unit(seed+911)>.82){
            c.fillStyle=p.blooms[i%p.blooms.length];
            ellipse(c,bx+sway,y-ht,2.25,1.65);
          }
        }
      }
    }
    if(!reduced && ld.theme==='nature'&&y>camera.y && y<camera.y+h+20){
      // Butterflies hover over established safe meadow stretches (never over a pit).
      const span=ts*17, first=Math.floor((camera.x-90)/span), last=Math.ceil((camera.x+w+90)/span);
      for(let j=first;j<=last;j++){
        const x0=j*span+ts*7, px=x0+Math.sin(t*.72+j*3)*38, i=Math.floor(px/ts);
        if(i<2||i>=ld.cols-2||floor[i-1]!==tiles.GND||floor[i]!==tiles.GND||floor[i+1]!==tiles.GND||above[i]!==tiles.AIR)continue;
        const py=y-45+Math.sin(t*1.2+j)*12, flap=.85+Math.abs(Math.sin(t*12+j))*2.5;
        c.globalAlpha=.86;c.fillStyle=j%2?'#ffe4a3':'#ffdcad';
        ellipse(c,px-1.5,py,flap,2.05,.5);
        ellipse(c,px+1.5,py,flap,2.05,-.5);
        c.fillStyle='#82563e';ellipse(c,px,py,.6,1.8);
      }
    }
    if(!reduced) {
      // Airborne accents are deliberately smaller than any collectible.
      for(let i=0;i<14;i++){
        const n=i*379+67, px=wrap(unit(n)*w+t*(ld.theme==='winter'?7:12)+Math.sin(t*.5+i)*19,w)+camera.x;
        const drift=ld.theme==='winter'&&!cave?t*10:Math.sin(t*1.06+i)*16;
        const py=camera.y+h*.13+wrap(unit(n+8)*h*.76+drift,h*.77);
        c.globalAlpha=.25+.28*(.5+.5*Math.sin(t*2.4+i*1.6));
        c.fillStyle=cave>.45?'#8ce8f9':p.mote;
        ellipse(c,px,py,.8+unit(n+78)*1.35,.78+unit(n+6)*.65);
      }
    }
    c.restore();
  }
  return {background,edgeAndAir};
})();
