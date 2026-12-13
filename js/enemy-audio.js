// Super Cowboy: original procedural Foley for eight enemy families.
// PCM is generated locally, cached once, and played through the game's mixer.
'use strict';

const EnemyAudio = (() => {
  const RATE = 22050, LIMIT = 4;
  // [delay, length, start Hz, end Hz, mix, roughness, flutter].
  const tone = (at,len,lo,hi,g,rough=0,flutter=0)=>({at,len,lo,hi,g,rough,flutter});
  // A two-pole colored noise band: [delay, length, band Hz, resonance, mix].
  const grit = (at,len,band,q,g)=>({at,len,band,q,g});
  const S = {
    snail:{
      attack:[tone(0,.22,215,112,.68,.22,33),grit(.012,.18,650,.9,.24),tone(.118,.09,310,172,.22,.02,20)],
      defeat:[tone(0,.11,267,123,.42,.12,23),tone(.064,.15,156,61,.64,.17,28),grit(.045,.22,375,.78,.31),tone(.179,.086,122,55,.16)]
    },
    bat:{
      attack:[tone(0,.083,1170,1690,.44,.12,44),tone(.07,.13,1850,740,.66,.19,36),grit(.035,.14,1750,.82,.33)],
      defeat:[tone(0,.145,1680,610,.66,.22,36),tone(.094,.111,950,360,.36,.08,24),grit(.081,.18,920,.94,.34)]
    },
    spikebee:{
      attack:[tone(0,.266,217,384,.73,.52,51),grit(.13,.106,2300,.65,.28),tone(.169,.092,780,347,.26,.28,40)],
      defeat:[tone(0,.214,365,58,.74,.64,43),grit(0,.151,1450,1.2,.26),tone(.113,.13,141,79,.29,.29,47)]
    },
    tuca:{
      attack:[tone(0,.27,102,169,.8,.42,26),grit(.015,.24,505,.83,.42),tone(.082,.111,331,178,.35,.15,19),grit(.17,.09,825,1.3,.22)],
      defeat:[tone(0,.221,134,53,.81,.34,24),grit(.006,.112,530,.76,.45),tone(.132,.2,96,45,.51,.16,14),grit(.186,.185,265,.67,.36)]
    },
    mossRam:{
      attack:[grit(0,.24,1050,.83,.57),tone(.027,.159,139,76,.71,.25,21),tone(.111,.095,270,96,.41,.17),grit(.15,.145,1650,1.1,.38)],
      defeat:[grit(0,.24,1070,1.14,.65),tone(0,.12,215,74,.64,.31),tone(.104,.132,178,68,.43,.17),grit(.103,.20,530,1.2,.4)]
    },
    wickShade:{
      attack:[grit(0,.36,940,.73,.66),tone(.035,.34,530,306,.34,.07,9),tone(.112,.24,840,410,.38,.06,11),grit(.104,.231,2410,.88,.28)],
      defeat:[tone(0,.40,731,268,.49,.12,12),tone(.074,.32,922,445,.34,.10,10),grit(.021,.445,735,1,.53),grit(.214,.22,1520,.83,.23)]
    },
    frostHare:{
      attack:[tone(.012,.118,520,885,.60,.1,17),tone(.098,.112,789,430,.55,.08,24),grit(0,.091,1850,1.19,.57),grit(.139,.125,2350,1.35,.28)],
      defeat:[grit(0,.082,2840,.75,.62),tone(.002,.165,1340,980,.42,.06),tone(.039,.22,1874,1570,.30,.035),tone(.149,.134,1070,689,.36,.04),grit(.14,.164,1160,1.29,.38)]
    },
    duneShell:{
      attack:[grit(0,.31,685,.91,.75),tone(.021,.229,193,91,.30,.45,43),tone(.092,.118,429,199,.23,.34,33),grit(.154,.16,1340,.74,.43)],
      defeat:[tone(0,.156,278,102,.58,.32,29),grit(.009,.16,2200,1.18,.52),tone(.091,.12,207,63,.57,.22,19),grit(.107,.236,970,.95,.66)]
    }
  };
  const invMag = 1 / 4294967296;
  const TWO_PI = 2 * Math.PI;
  const acCache = new WeakMap(), rawCache = new Map(), active = new Set();

  function family(type) {
    const key = typeof type === 'string' ? type : '';
    if (Object.prototype.hasOwnProperty.call(S,key)) return key;
    if (key.startsWith('spikebee')) return 'spikebee';
    if (key.startsWith('snail')) return 'snail';
    if (key.startsWith('tuca')) return 'tuca';
    if (key.startsWith('bat')) return 'bat';
    return null;
  }
  function seedFor(k) {
    let h=2166136261;
    for (let i=0;i<k.length;i++) h=Math.imul(h ^ k.charCodeAt(i),16777619);
    return h>>>0 || 1;
  }
  function makeCue(type,phase) {
    const fam=family(type), profile=fam && S[fam][phase];
    if (!profile || (phase!=='attack'&&phase!=='defeat')) return null;
    const key=fam+':'+phase;
    if (rawCache.has(key)) return rawCache.get(key);
    const out=new Float32Array(Math.ceil((Math.max(...profile.map(l=>l.at+l.len))+.014)*RATE));
    let salt=seedFor(key);
    let peak=.000001;
    for (const l of profile) {
      const offset=Math.floor(l.at*RATE), size=Math.floor(l.len*RATE);
      let osc=0, qz1=0, qz2=0;
      const base=l.band?TWO_PI*l.band/RATE:0;
      const alpha=l.band?Math.sin(base)/(2*l.q):0;
      const beta=alpha/(1+alpha);
      const a1=l.band?-2*Math.cos(base)/(1+alpha):0;
      const a2=(1-alpha)/(1+alpha);
      const seek=l.lo?(l.hi/l.lo):1;
      const attack=l.band ? .006 : .012;
      for(let i=0;i<size;i++) {
        const t=i/RATE, f=i/size;
        const env=Math.min(1,t/attack)*Math.exp(-f*(l.band?1.95:2.65))*Math.min(1,(1-f)*5.5);
        let wave;
        if(l.band) {
          salt ^= salt<<13; salt ^= salt>>>17; salt ^= salt<<5;
          const white=(salt>>>0)*invMag*2-1;
          wave=white*beta+qz1;
          qz1=-a1*wave+qz2;
          qz2=-white*beta-a2*wave;
        }else{
          const pitch=l.lo*Math.pow(seek,f)*(1+(l.flutter ? .036*Math.sin(TWO_PI*l.flutter*t):0));
          osc+=TWO_PI*pitch/RATE;
          wave=Math.sin(osc)+l.rough*(.62*Math.sin(osc*2+.14)+.29*Math.sin(osc*3)+.11*Math.sin(osc*5+.18));
          if(l.flutter) wave*=.88+.12*Math.sin(TWO_PI*l.flutter*t);
        }
        out[offset+i]+=wave*env*l.g;
      }
    }
    for(let i=0;i<out.length;i++){const a=Math.tanh(out[i]*1.12);out[i]=a;peak=Math.max(peak,Math.abs(a));}
    const norm=.75/peak;
    for(let i=0;i<out.length;i++) out[i]*=norm;
    rawCache.set(key,{samples:out,rate:RATE,key});
    return rawCache.get(key);
  }

  function clear(voice) {
    if(!active.delete(voice)) return;
    try {voice.source.stop();}catch(e){}
    try {voice.source.disconnect();voice.gain.disconnect();if(voice.pan)voice.pan.disconnect();}catch(e){}
  }
  function stopAll(ac) {
    for(const voice of [...active]) if(!ac || voice.ac===ac) clear(voice);
  }
  function play(ac,type,phase,volume=.6,position=0) {
    if(!ac || ac.state==='closed' || ac.state==='suspended' || !(volume>0)) return false;
    const cue=makeCue(type,phase);
    if(!cue) return false;
    try {
      let bank=acCache.get(ac);
      if(!bank){bank=new Map(); acCache.set(ac,bank);}
      let buffer=bank.get(cue.key);
      if(!buffer) {
        buffer=ac.createBuffer(1,cue.samples.length,cue.rate);
        buffer.getChannelData(0).set(cue.samples);bank.set(cue.key,buffer);
      }
      const src=ac.createBufferSource(),gain=ac.createGain();
      const voice={ac,source:src,gain,pan:null,phase};
      src.buffer=buffer;
      gain.gain.value=Math.min(1,Math.max(0,volume))*(phase==='defeat' ? .34 : .30)/(1+active.size*.11);
      src.connect(gain);
      if(typeof ac.createStereoPanner==='function'){
        voice.pan=ac.createStereoPanner();
        voice.pan.pan.value=Math.min(.82,Math.max(-.82,position));
        gain.connect(voice.pan);voice.pan.connect(ac.destination);
      }else gain.connect(ac.destination);
      if(active.size>=LIMIT){
        const expendable=[...active].find(v=>v.phase==='attack') || active.values().next().value;
        clear(expendable);
      }
      src.onended=()=>clear(voice);
      active.add(voice);
      try {src.start();} catch(error){clear(voice);return false;}
      return true;
    } catch(error) {return false;}
  }
  return Object.freeze({play,stopAll,makeCue,family});
})();
