// Super Cowboy: the Expedition campaign.
// A compact set of designed route graphs, not the original stretched level dump.
// Stage numbers (including the 25-level world boundaries) are permanent save IDs.
'use strict';

const TILE_VARIANTS = (() => {
  const ids = {gnd_top_left:2,gnd_top_mid:3,gnd_top_right:4,gnd_mid_left:5,gnd_mid_fill:6,gnd_mid_right:7,gnd_bot_left:8,gnd_bot_mid:9,gnd_bot_right:10,plat_left:15,plat_mid:14,plat_right:13,breakable:18};
  return {nature:{...ids},graveyard:{...ids},winter:{...ids},desert:{...ids}};
})();

const LEVELS = (() => {
  const C = {AIR:0,GROUND:1,PLATFORM:2,COIN:3,SPRING:10,CRUMBLE:11};
  const G = 9, ROWS = 14;
  const BIOMES = [
    {
      theme:'nature', name:'Enchanted Forest', ar:'الغابة المسحورة', seconds:135,
      foot:'snail1', heavy:'tuca1', flight:'bat1', swarm:'spikebee4', move:0.94,
      keys:['Ancient_Totem.png','Forest_Waterfall.png','Glowing_Flower.png','Wooden_Barrel.png'],
      parts:[
        ['Fern Gate','بوابة السرخس','cprav'],
        ['Creek Steps','درجات الجدول','gpur'],
        ['A Canopy of Coins','عملات تحت الأغصان','ucwr'],
        ['The Bramble Bend','منعطف العلّيق','vwbp'],
        ['Moss Ferry','عَبّارة الطحالب','flrp'],
        ['Whispering Roots','جذور تهمس','rvbc'],
        ['Fork of the Old Oak','مفترق السنديانة','uvwp'],
        ['The Hollow Stair','درج الجذع المجوّف','rpkv'],
        ['Sunbeam Orchard','بستان أشعة الشمس','fucp'],
        ['Three Falling Leaves','الأوراق الثلاث','kvrw'],
        ['Totem Lookout','مرصد الطوطم','upfr'],
        ['Beyond the Tall Grass','ما وراء العشب العالي','wvbc'],
        ['Rootbridge Crossing','معبر جسر الجذور','rlpuk'],
        ['Firefly Islets','جزر اليراعات','gpvfc'],
        ['Clifftop Storehouse','مخزن قمة الجرف','bruch'],
        ['Spiderwood Trail','درب غابة العناكب','wcgub'],
        ['The Spring of Echoes','نبع الأصداء','suprg'],
        ['Rain on the Leaves','مطر فوق الأوراق','fkbvr'],
        ['The Burnished Trunk','الجذع المصقول','vrusw'],
        ['A Pause by the Brook','استراحة عند الجدول','glcku'],
        ['Bramble Crown','تاج العلّيق','wskrpf'],
        ['The Last Rope Ferry','آخر عَبّارة حبلية','lufkrv'],
        ['Off the Woodland Path','خارج درب الغابة','vgubrw'],
        ['Three Ways Through','ثلاثة طرق للعبور','swrkfl'],
        ['Crown of the Canopy','تاج الغابة','urlksf']
      ],
      signature:{
        1:['Learn the safe line, then try the first upper route.','اتبع الطريق الآمن ثم جرّب المسار العلوي الأول.'],
        5:['Ride the crossing or leap across its stone steps.','اركب العَبّارة أو اقفز فوق درجاتها الحجرية.'],
        13:['Cross an exposed root ridge, drop into a ford, then climb back out.','اعبر حافة الجذور ثم انزل إلى الجدول واصعد من الضفة الأخرى.'],
        21:['Thorns, spring launches and crumbling bridges test your timing.','اختبر توقيتك بين الأشواك والنوابض والجسور المتداعية.'],
        25:['Use what you learned in the forest: climb, ferry, and spring over the canopy.','استخدم ما تعلمته في الغابة: تسلّق واعبر واقفز فوق الأغصان.']
      }
    },
    {
      theme:'graveyard', name:'Haunted Cemetery', ar:'المقبرة المسكونة', seconds:146,
      foot:'snail2', heavy:'tuca1', flight:'bat2', swarm:'spikebee1', move:1.03,
      keys:['Cursed_Lantern.png','Gargoyle_Statue.png','Broken_Coffin.png','Ghost_Altar.png'],
      parts:[
        ['Lanterns at the Gate','فوانيس عند البوابة','vfwpk'],
        ['Lower Crypt','السرداب السفلي','dvbw'],
        ['The Crooked Headstones','شواهد مائلة','prfw'],
        ['High Vigil','الحراسة فوق السور','ucfb'],
        ['Gravebell Crossing','معبر جرس المقبرة','lfkvd'],
        ['The Unlit Hall','القاعة المظلمة','wvfd'],
        ['Across the Ossuary','عبور بيت العظام','gpkf'],
        ['The Gargoyle Watch','مراقبة التمثال الحجري','urvf'],
        ['The Ashen Vault','القبو الرمادي','bwkr'],
        ['Beneath the Stair','أسفل الدرج','dbup'],
        ['The Wailing Gallery','رواق الأنين','fclw'],
        ['Candle and Stone','شمعة وحجر','wvrk'],
        ['The Crypt Below','السرداب العميق','dbvlk'],
        ['The Mausoleum Roof','سطح الضريح','rufs'],
        ['Thirteen Tombs','ثلاثة عشر ضريحًا','vfdb'],
        ['Graven Steps','درجات منقوشة','rwkpf'],
        ['Lanternfall','سقوط الفوانيس','kldpv'],
        ['A Quiet Procession','الموكب الهادئ','wcdbu'],
        ['Coffin Gallery','رواق التوابيت','brufw'],
        ['Bridge of Cinders','جسر الجمر','lgkrf'],
        ['The Watchers Waken','استيقاظ الحراس','fbskvd'],
        ['The Vaulted Grave','المدفن المقبّب','dvkubp'],
        ['Moon Behind the Bell','القمر خلف الجرس','ulrfkb'],
        ['The Cursed Procession','الموكب الملعون','wpfkbv'],
        ['The Last Bell','الجرس الأخير','dlfksb']
      ],
      signature:{
        1:['Watch the lanterns above and choose the lower or upper crossing.','راقب الفوانيس واختر المعبر السفلي أو العلوي.'],
        5:['Time the ferry, then clear the stones before they fall.','راقب توقيت العَبّارة ثم اعبر الحجارة قبل سقوطها.'],
        13:['Drop into the crypt and use its side chambers to find the way back up.','انزل السرداب واستعمل حجراته الجانبية للعودة إلى الأعلى.'],
        21:['The flyers crowd the high line; the vault below is slower and safer.','الطائرون يملؤون الطريق العلوي؛ القبو أبطأ لكنه أكثر أمانًا.'],
        25:['The crypt routes join beneath the bell at a timed breakaway crossing.','تلتقي طرق السرداب أسفل الجرس عند معبر يتداعى.']
      }
    },
    {
      theme:'winter', name:'Frostbite Peaks', ar:'قمم الصقيع', seconds:152,
      foot:'snail3', heavy:'tuca2', flight:'bat3', swarm:'spikebee2', move:1.10,
      keys:['Frozen_Pillar.png','Ice_Lantern.png','Snow_Fortress.png','Mammoth_Tusk.png'],
      parts:[
        ['First Snowline','خط الثلج الأول','rtgku'],
        ['Under the Drift','تحت الكومة الثلجية','dtrg'],
        ['Ice Lantern Steps','درجات فانوس الجليد','rtf'],
        ['Lookout in the Clouds','مرصد في الغيوم','uflt'],
        ['Shatterglass Traverse','معبر البلور المتكسّر','ktlsp'],
        ['The Blue Pilings','الأعمدة الزرقاء','pugr'],
        ['Beneath the Glacier','تحت النهر الجليدي','dkbg'],
        ['Frozen Switchback','منعطف متجمّد','trut'],
        ['Snowshoe Hops','قفزات فوق الثلج','spkr'],
        ['Mammoth Hollow','جوف الماموث','drtv'],
        ['An Ice Ferry','عبّارة الجليد','lgfu'],
        ['Shelf Above the Storm','رفّ فوق العاصفة','uktr'],
        ['The Twin Ice Lifts','عَبّارتا الجليد','ltlgk'],
        ['Crystalline Footpath','ممر البلورات','gkbs'],
        ['The Frost Terrace','مصطبة الصقيع','rutf'],
        ['Cathedral of Snow','كاتدرائية الثلج','dtukb'],
        ['North Face Leap','قفزة المنحدر الشمالي','sltrf'],
        ['The Frost Hare’s Run','درب أرنب الصقيع','tfkpr'],
        ['Winter Causeway','جسر الشتاء','lkugt'],
        ['Hidden Under Ice','مخبأ تحت الجليد','bdtsu'],
        ['The Avalanche Line','خط الانهيار الثلجي','ksktrf'],
        ['Lanterns of the Deep','فوانيس الأعماق','dtlgku'],
        ['Across the Frozen Teeth','عبور الأنياب الجليدية','wpktls'],
        ['Whitewind Refuge','ملجأ الريح البيضاء','drsukt'],
        ['Above the Whiteout','فوق العاصفة البيضاء','tlksgt']
      ],
      signature:{
        1:['Short steps teach the climb before the first breakaway snow shelf.','ابدأ بدرجات قصيرة قبل الرف الثلجي المتداعي الأول.'],
        5:['Keep moving across thin ice; pause only on the stone ledges.','واصل الحركة فوق الجليد الرقيق وتوقف على الرفوف الحجرية فقط.'],
        13:['Two moving crossings have different rhythms; both have fixed escape ledges.','لكل من المعبرين المتحركين إيقاع مختلف، ولكليهما حواف ثابتة للنجاة.'],
        21:['The broken shelves and launch pads reward committing to the next landing.','تتطلب الرفوف المتكسّرة والنوابض اختيار الهبوط التالي مبكرًا.'],
        25:['Climb above the storm, cross the ice, and finish with a controlled descent.','اصعد فوق العاصفة واعبر الجليد ثم انزل بحذر.']
      }
    },
    {
      theme:'desert', name:'Scorching Dunes', ar:'الكثبان الحارقة', seconds:160,
      foot:'snail3', heavy:'tuca3', flight:'bat1', swarm:'spikebee3', move:1.15,
      keys:['Ancient_Obelisk.png','Golden_Sphinx.png','Oasis_Palm.png','Sand_Urn.png'],
      parts:[
        ['The Obelisk Road','طريق المسلّة','ovwls'],
        ['The Evening Market','سوق المساء','bvop'],
        ['Paths Around the Cactus','طرق حول الصبّار','wpgr'],
        ['The Dry Aqueduct','القناة الجافة','drvq'],
        ['Oasis Overpass','معبر الواحة العلوي','odluv'],
        ['Sand Urn Chase','مطاردة جِرار الرمل','pqwf'],
        ['The Three Wells','الآبار الثلاثة','opgd'],
        ['Buried Courtyard','ساحة مدفونة','dbrw'],
        ['Above the Canyon','فوق الوادي','ulgf'],
        ['Caravan Switchback','منعطف القافلة','vrqo'],
        ['Shade of the Sphinx','ظل أبو الهول','qoud'],
        ['The Quarry Rim','حافة المحجر','rkpw'],
        ['Caravan Canyon','وادي القافلة','dqplb'],
        ['A Lantern in the Sand','فانوس في الرمل','dovk'],
        ['The Fire Road','طريق النار','wsqg'],
        ['Eight Empty Urns','ثماني جرار فارغة','boqpl'],
        ['By the Golden Face','بجانب الوجه الذهبي','qurdb'],
        ['Sand Shell Sprint','سباق قوقعة الرمال','pqwrf'],
        ['Oasis After Dark','الواحة في الظلام','ofdlp'],
        ['The Half-Buried Gate','البوابة نصف المدفونة','rbwog'],
        ['The Sphinx Gauntlet','اختبار أبو الهول','qswlpk'],
        ['Crosswind Crossing','معبر الريح الجانبية','lgdfqv'],
        ['Sands of the Lower Hall','رمال القاعة السفلية','dbskoq'],
        ['The Obelisk Shadow','ظل المسلّة','vrqlsw'],
        ['The Sunken Citadel','القلعة الغارقة في الرمل','odqklw']
      ],
      signature:{
        1:['Take the shaded lower route or chase coins along the walls.','اسلك الممر المظلل أو اجمع العملات فوق السور.'],
        5:['Take the upper oasis route for rewards or stay low to avoid flyers.','اختر طريق الواحة العلوي للمكافآت أو ابقَ في الأسفل لتفادي الطائرين.'],
        13:['Cross the rim of a canyon and find a stone stair back to the road.','اعبر حافة الوادي وابحث عن درج حجري يعيدك إلى الطريق.'],
        21:['The Sphinx route chains dunes, spring launches, and short landings.','يربط طريق أبي الهول بين الكثبان والنوابض والهبوط الضيق.'],
        25:['Follow the sunken walls through the final desert crossing.','اتبع الجدران الغارقة في الرمل عبر المعبر الصحراوي الأخير.']
      }
    }
  ];

  // The maps below describe traversal decisions. Each section owns its ground,
  // air route, hazards, rewards, and the quiet approach/exit that links it.
  const SECTION_WIDTH = {c:23,p:24,r:26,a:21,v:25,g:24,u:27,w:25,b:23,f:24,l:27,k:24,h:22,s:27,d:27,t:26,o:28,q:26};
  function build(id,b,stage,[name,nameAr,recipe]) {
    const signature = Boolean(b.signature[stage]), tier = stage>=18?3:stage>=8?2:stage>=3?1:0;
    const startCol=3, cols=12+[...recipe].reduce((sum,k)=>sum+SECTION_WIDTH[k],0)+17;
    const cells=Array.from({length:ROWS},(_,r)=>Array(cols).fill(r>=G?C.GROUND:C.AIR));
    const gaps=[], breakables=[], decos=[], enemies=[], ammos=[], spikeGroups=[], movers=[], items=[], scenes=[];
    const stars=[];
    let cursor=12, section=0, x=0, theme=b.theme;
    const field = (r,c,count,kind) => {for(let i=0;i<count;i++) if(c+i>=0&&c+i<cols&&r>=0&&r<ROWS) cells[r][c+i]=kind;};
    const flat=(s,n,r=G)=>{for(let i=0;i<ROWS;i++)field(i,x+s,n,i>=r?C.GROUND:C.AIR);};
    const plat=(s,n,r)=>field(r,x+s,n,C.PLATFORM);
    const drops=(s,n,r=G)=>flat(s,n,r);
    const pit=(s,n)=>{flat(s,n,ROWS);gaps.push({c:x+s,len:n});};
    const coins=(points)=>points.forEach(([c,r])=>{if(cells[r][x+c]===C.AIR)cells[r][x+c]=C.COIN});
    const trail=(start,end,r,interval=2)=>coins(Array.from({length:Math.floor((end-start)/interval)+1},(_,i)=>[start+i*interval,r]));
    const spring=(s,r)=>field(r-1,x+s,1,C.SPRING);
    const crumb=(s,n,r=G)=>{field(r,x+s,n,C.CRUMBLE);for(let i=r+1;i<ROWS;i++)field(i,x+s,n,C.AIR);};
    const spikes=(s,n,v=1)=>spikeGroups.push({c:x+s,w:n,v});
    const supply=(s,r=7)=>ammos.push({c:x+s,r});
    const prop=(s,key,base=G)=>decos.push({c:x+s,r:base-1,img:b.keys[key]});
    const box=(s,r,kind='coin')=>breakables.push({c:x+s,r,hasHeart:kind==='heart',hasCoin:kind==='coin',hasItem:['shield','magnet','gem'].includes(kind)?kind:null});
    const item=(s,r,type)=>items.push({c:x+s,r,type});
    const foe=(s,type=b.foot,r=G-2,fly=false,dir=-1)=>enemies.push({c:x+s,r,type,fly,dir});
    const airFoe=(s,r=4,heavy=false)=>foe(s,heavy?b.swarm:b.flight,r,true);
    const raft=(s,r,n,span,phase)=>movers.push({c:x+s,r,len:n,span,speed:b.move,phase});
    const star=(s,base)=>stars.push({c:x+s,r:base-2,section});
    const mood=(name,ar)=>scenes.push({c:x+4,start:x,end:x+SECTION_WIDTH[recipe[section]],name,nameAr:ar});
    const shifted=(n)=>n+((stage+section)%3===0?1:0);
    const stronger=()=>tier>=2 && (stage+section)%2===0;
    // Normal run-up, a distinctive entrance landmark, and no spawn enemies.
    trail(5,11,7); supply(9); prop(4,0);
    for(const code of recipe) {
      x=cursor;
      switch(code) {
        case 'c': // Early safe instruction: stand below, or discover the canopy stair.
          mood('The Fern Stair','درج السرخس');
          plat(4,5,7);plat(10,5,5);plat(16,4,6);
          coins([[4,5],[6,5],[9,4],[11,3],[13,3],[16,4],[18,4]]);
          prop(1,2); star(12,5); supply(19);
          if(tier) foe(16);
          break;
        case 'a': // A calm release beat after several short jumps.
          mood('Sheltered Glade','فسحة آمنة');
          plat(7,8,7);plat(8,5,5);trail(4,16,7,3);trail(8,12,3,2);
          prop(15,3);box(11,8,'heart');star(10,5);
          break;
        case 'p': // Two gaps with a broad, flat rescue island between them.
          mood('Twin Steps','الدرج المزدوج');
          pit(5,4+(tier>=2?1:0));pit(15,4+(tier>=3?1:0));
          plat(6,2,7);plat(16,2,7);plat(10,4,7);
          coins([[4,7],[6,5],[8,6],[11,5],[13,5],[15,6],[17,5],[19,7]]);
          star(12,7);prop(20,2);
          break;
        case 'r': // Solid terrain with tangible one-tile steps, not levitating obstacles.
          mood('Terraced Ridge','حافة المدرّجات');
          drops(5,4,8);drops(9,4,7);drops(13,4,6);drops(17,4,7);drops(21,3,8);
          plat(11,4,4);trail(5,11,6);trail(13,18,4);trail(19,23,6);
          prop(14,0,6);star(12,4);supply(24);
          break;
        case 'v': // Low vault + optional upper gallery: two parallel paths.
          mood('The Forked Gallery','الرواق ذو الطريقين');
          drops(5,15,G+1);plat(4,5,8);plat(10,5,7);plat(16,5,8);
          trail(6,17,8,2);trail(6,19,5,3);item(14,5,stronger()?'magnet':'gem');
          foe(12,b.foot,G-1);prop(21,3);star(12,7);
          break;
        case 'g': // Creek crossings: precise contour and position-marking coin arcs.
          mood('Stone Ford','المخاضة الحجرية');
          pit(5,8+(tier>=2?1:0));flat(8,3,G+1);
          plat(6,2,7);plat(10,3,7);trail(4,15,7,2);
          coins([[7,5],[9,6],[11,5]]);prop(17,1);
          star(11,7);supply(19);
          break;
        case 'u': // Pick the broad lower road or upper rope walk.
          mood('High Walk','الممر العالي');
          plat(4,5,7);plat(10,7,5);plat(18,5,6);
          trail(5,9,5);trail(11,17,3);trail(19,23,4);
          if(tier) foe(14,b.foot);
          if(stronger()) airFoe(20,3);
          prop(23,2);item(15,3,'gem');star(13,5);
          break;
        case 'w': // Short bramble beds have a readable dry ledge above each.
          mood('The Thorn Passage','ممرّ الأشواك');
          spikes(5,shifted(2));spikes(16,stronger()?4:3,2);
          plat(5,4,7);plat(10,4,6);plat(16,5,7);
          coins([[4,7],[6,5],[8,5],[11,4],[13,4],[16,5],[19,5],[22,7]]);
          star(12,6);supply(22);prop(22,0);
          break;
        case 'b': // Crates offer prizes but never require bullets to continue.
          mood('The Supply Vault','مخزن المؤن');
          plat(5,5,7);plat(11,5,6);plat(17,3,7);
          box(8,7,'heart');box(12,6,tier?'shield':'coin');box(14,6,'coin');
          trail(5,18,5,3);supply(4);supply(19);prop(19,3);
          star(14,6);if(tier>=2) foe(17);
          break;
        case 'f': // Patrol silhouettes are readable from a safe approach on the ground.
          mood('The Sentry Line','خط الحراسة');
          plat(4,5,7);plat(10,5,6);plat(16,4,7);
          airFoe(11,4);if(tier>=2) airFoe(18,2,true);
          if(tier && (stage+section)%2) foe(17,b.heavy);
          trail(4,19,5,3);supply(3);supply(21);prop(3,2);
          star(12,6);
          break;
        case 'l': // Moving crossing, with fixed one-way stepping stones as bailout.
          mood('The Rope Ferry','العَبّارة الحبلية');
          pit(6,tier>=2?11:10);
          plat(7,3,8);plat(13,3,8);
          raft(7,7,3,9,(stage%3)*0.85);
          coins([[5,7],[8,5],[10,4],[12,4],[14,5],[17,7]]);
          prop(2,0);prop(19,1);star(14,8);supply(23);
          break;
        case 'k': // Thin breakaway bridge, supported by a lower island and upper route.
          mood('Breakaway Bridge','الجسر المتداعي');
          pit(5,tier>=2?12:10);
          // Maximum consecutive crumble run stays bridgeable at default speed.
          crumb(5,4);flat(9,3,G);crumb(12,tier>=2?5:3);
          plat(6,3,7);plat(10,3,6);plat(14,3,7);
          trail(5,17,7);coins([[7,5],[11,4],[15,5]]);
          prop(2,3);star(11,6);supply(21);
          break;
        case 'h': // Last room before a landmark: respite and a visible cache.
          mood('The Old Camp','المخيم القديم');
          plat(8,7,7);trail(7,15,5);box(12,8,'heart');item(10,5,'shield');
          prop(4,3);prop(16,2);star(10,7);supply(18);
          break;
        case 's': // Launch line vs a more deliberate set of fixed ledges.
          mood('Spring Launch','وثبة النابض');
          spring(5,G);pit(7,11+(tier>=3?1:0));plat(8,3,7);plat(13,3,6);plat(17,3,7);
          coins([[6,5],[8,3],[10,2],[12,2],[14,3],[17,5],[20,7]]);
          star(14,6);prop(2,1);supply(23);
          break;
        case 'd': // Descend and climb a two-tier crypt or fissure.
          mood('The Lower Hall','القاعة السفلية');
          drops(5,4,G+1);drops(9,9,G+2);drops(18,4,G+1);
          plat(6,5,8);plat(12,5,7);plat(18,5,8);
          trail(6,21,8,3);trail(7,21,5,3);
          item(13,5,'gem');prop(10,1,G+2);star(14,7);supply(24);
          if(tier) foe(13,b.foot,G);
          break;
        case 't': // Climb a glacier shoulder then take the descending short ledges.
          mood('The Snow Switchback','منعطف الثلج');
          drops(5,5,8);drops(10,5,7);drops(15,4,6);drops(19,3,7);drops(22,3,8);
          plat(10,4,5);plat(16,4,4);trail(6,23,6,3);trail(11,19,3,3);
          prop(16,2,6);star(17,4);
          if(tier>=2) airFoe(12,2);
          break;
        case 'o': // Dry aqueduct with a broad oasis floor and optional wall promenade.
          mood('The Oasis Garden','حديقة الواحة');
          drops(6,14,G+1);plat(5,5,7);plat(11,6,6);plat(18,5,7);
          trail(6,20,5,2);trail(8,17,8,3);prop(10,2,G+1);prop(23,3);
          box(19,7,'heart');item(14,4,'magnet');star(13,6);
          if(tier) foe(16,b.foot,G-1);
          break;
        case 'q': // Dune arena: a distinct optional high dodge route with sparse cover.
          mood('The Sphinx Court','باحة أبو الهول');
          drops(5,5,8);drops(10,8,G);drops(18,5,8);
          plat(6,4,6);plat(12,5,5);plat(19,4,6);
          foe(13,b.heavy);if(tier>=2) airFoe(19,3,true);
          coins([[7,4],[9,4],[13,3],[15,3],[20,4],[22,4]]);
          star(14,5);prop(11,1);supply(3);supply(23);
          break;
      }
      // Offset each signature encounter very slightly while keeping hazards,
      // landmarks and star landmarks independent of procedural random state.
      cursor+=SECTION_WIDTH[code];section++;
    }

    x=cursor;
    const goal={c:x+6,r:G-1}, castle={c:x+12};
    prop(1,0);trail(1,5,7,2);

    // Every biome introduces its exclusive foe on an authored section's broad
    // flank. Reserve a clear patrol strip so the gameplay engine's stricter
    // habitat checks never need to place a walker on a pit or a flyer in a roof.
    const flyer = theme==='graveyard', enemyRow = flyer?4:G-2;
    const clear=(r,c)=>cells[r]?.[c]===C.AIR||cells[r]?.[c]===C.COIN;
    const hazard=(c,r)=>spikeGroups.some(s=>c>=s.c-1&&c<=s.c+s.w) ||
      breakables.some(k=>k.c===c&&k.r>=r-1&&k.r<=r+2) ||
      movers.some(m=>c>=m.c&&c<m.c+m.span&&Math.abs(m.r-r)<=1);
    const habitat=(c)=>{
      if(c<startCol+15||c>goal.c-16||enemies.some(e=>Math.abs(e.c-c)<6&&Math.abs(e.r-enemyRow)<3)) return false;
      for(let q=c-2;q<=c+3;q++){
        if(flyer){for(let r=enemyRow-1;r<=enemyRow+3;r++) if(!clear(r,q)||hazard(q,r)) return false;}
        else if(cells[G][q]!==C.GROUND||!clear(G-1,q)||!clear(G-2,q)||hazard(q,G-1)) return false;
      }
      return true;
    };
    const order = [...scenes.slice(0,Math.min(3,scenes.length)),...scenes.slice(3)];
    let habitatC = -1;
    for(const sc of order) {
      for(let c=sc.end-4;c>=sc.start+4;c--) if(habitat(c)){habitatC=c;break;}
      if(habitatC!==-1)break;
    }
    if(habitatC<0) for(let c=startCol+15;c<goal.c-16;c++) if(habitat(c)){habitatC=c;break;}
    if(habitatC>=0) enemies.unshift({c:habitatC,r:enemyRow,type:flyer?b.flight:b.foot,fly:flyer,dir:-1});
    // Select three different room rewards. Their bit positions are always
    // in left-to-right order, matching saved star-mask conventions.
    const picked=[stars[Math.min(1,stars.length-3)],stars[Math.floor(stars.length/2)],stars[stars.length-1]];
    const seen=new Set();
    const openStars=picked.filter(s=>s&&!seen.has(s.c)&&seen.add(s.c)).map(({c,r})=>({c,r}));
    for(const s of stars) if(openStars.length<3&&!seen.has(s.c)){openStars.push({c:s.c,r:s.r});seen.add(s.c);}
    openStars.sort((a,z)=>a.c-z.c);
    for(const s of openStars) if(cells[s.r][s.c]===C.COIN) cells[s.r][s.c]=C.AIR;
    const secrets=openStars.map(s=>({kind:'open',c:s.c,r:s.r,w:1,h:1,starC:s.c,starR:s.r,coins:[]}));
    // _openStars and _ext deliberately mark the author layout as finalized.
    // The original engine won't stretch a room or reposition its rewards.
    const notes=b.signature[stage]||['Follow the route signs and find three hidden stars.','اتبع معالم الطريق واعثر على النجوم الثلاث المخفية.'];
    return {id,world:Math.ceil(id/25),worldName:b.name,worldNameAr:b.ar,
      theme,name,nameAr,signature,intro:notes[0],introAr:notes[1],archetype:'expedition-'+recipe,recipe,scenes,
      cols,rows:ROWS,gndRow:G,startCol,time:Math.round(b.seconds+stage*1.4+(recipe.length-4)*5),
      cells,gaps,breakables,decos,enemies,ammos,spikeGroups,movers,items,secrets,goal,castle,
      _ext:true,_openStars:openStars};
  }
  return Object.fromEntries(BIOMES.flatMap((b,world)=>b.parts.map((p,s)=> {
    const id=world*25+s+1;return [id,build(id,b,s+1,p)];
  })));
})();
