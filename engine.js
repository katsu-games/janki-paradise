/* Original riichi-style mahjong engine. Tile IDs 0–33; duplicate IDs represent physical copies. */
(function(root){
const honors=['東','南','西','北','白','發','中'], nums=['一','二','三','四','五','六','七','八','九'];
const name=t=>t<9?nums[t]+'萬':t<18?(t-8)+'筒':t<27?(t-17)+'索':honors[t-27];
const terminal=t=>t>=27||t%9===0||t%9===8;
const allowed=n=>Array.from({length:34},(_,i)=>i).filter(i=>n!==3||i===0||i>=8);
const counts=h=>{let c=Array(34).fill(0);h.forEach(t=>c[t]++);return c};
const shuffle=a=>{for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const makeWall=n=>shuffle(allowed(n).flatMap(t=>[t,t,t,t]));
const dora=(t,n)=>t<27?(n===3&&t===0?8:n===3&&t===8?0:Math.floor(t/9)*9+(t%9+1)%9):t<31?27+(t-26)%4:31+(t-30)%3;
const sort=h=>h.slice().sort((a,b)=>a-b);
const remove=(h,ts)=>{for(const t of ts){let i=h.indexOf(t);if(i<0)throw Error('missing tile');h.splice(i,1)}return h};
function forms(hand,melds=[]){
 let expected=14-3*melds.length;if(hand.length!==expected)return [];
 const c=counts(hand), out=[], uniq=c.filter(x=>x>0).length;
 if(!melds.length){
  if(c.filter(x=>x===2).length===7)out.push({special:'七対子',pair:-1,groups:[]});
  const ya=[0,8,9,17,18,26,27,28,29,30,31,32,33];if(uniq===13&&ya.every(x=>c[x]))out.push({special:'国士無双',pair:-1,groups:[]});
 }
 function go(pair,groups){
  let i=c.findIndex(x=>x>0);
  if(i===-1){if(groups.length+melds.length===4)out.push({pair,groups:[...groups,...melds]});return}
  if(groups.length+melds.length>=4)return;
  if(c[i]>=3){c[i]-=3;go(pair,[...groups,{type:'pon',tiles:[i,i,i],open:false}]);c[i]+=3}
  if(i<27&&i%9<=6&&c[i+1]&&c[i+2]){c[i]--;c[i+1]--;c[i+2]--;go(pair,[...groups,{type:'chi',tiles:[i,i+1,i+2],open:false}]);c[i]++;c[i+1]++;c[i+2]++}
 }
 for(let i=0;i<34;i++)if(c[i]>=2){c[i]-=2;go(i,[]);c[i]+=2}
 return out;
}
const waits=(h,m,n)=>allowed(n).filter(t=>counts(h.concat(m.flatMap(x=>x.tiles)))[t]<4&&forms([...h,t],m).length);
function shanten(hand,melds=[]){
 let c=counts(hand),best=8; const m=melds.length;
 function rec(i,g,ta,p){
  while(i<34&&!c[i])i++;let gg=g+m;
  if(i===34){best=Math.min(best,8-2*gg-Math.min(ta,4-gg)-p);return}
  if(g+m>4||ta>4)return;
  if(c[i]>=3){c[i]-=3;rec(i,g+1,ta,p);c[i]+=3}
  if(i<27&&i%9<=6&&c[i+1]&&c[i+2]){c[i]--;c[i+1]--;c[i+2]--;rec(i,g+1,ta,p);c[i]++;c[i+1]++;c[i+2]++}
  if(c[i]>=2){c[i]-=2;if(!p)rec(i,g,ta,1);rec(i,g,ta+1,p);c[i]+=2}
  if(i<27&&i%9<8&&c[i+1]){c[i]--;c[i+1]--;rec(i,g,ta+1,p);c[i]++;c[i+1]++}
  if(i<27&&i%9<7&&c[i+2]){c[i]--;c[i+2]--;rec(i,g,ta+1,p);c[i]++;c[i+2]++}
  c[i]--;rec(i,g,ta,p);c[i]++;
 }
 rec(0,0,0,0);
 if(!m){let pairs=c.filter(x=>x>=2).length,unique=c.filter(Boolean).length;best=Math.min(best,6-pairs+Math.max(0,7-unique));const y=[0,8,9,17,18,26,27,28,29,30,31,32,33];best=Math.min(best,13-y.filter(t=>c[t]).length-(y.some(t=>c[t]>=2)?1:0))}
 return best;
}
const ceil100=x=>Math.ceil(x/100)*100;
// A winning tile can complete more than one group in a valid decomposition.
// Evaluate each legal placement separately and choose the highest-paying interpretation.
function placements(f,win){
 if(f.special)return [{kind:'special',index:-1}];
 let ret=[];
 if(f.pair===win)ret.push({kind:'pair',index:-1});
 f.groups.forEach((g,i)=>{if(!g.open&&g.type!=='kan'&&g.tiles.includes(win))ret.push({kind:g.type==='chi'?'seq':'tri',index:i})});
 return ret;
}
function paymentBreakdown(base,n,dealer,winner,from,tsumo,honba=0,sanmaRule='loss'){
 const basePay=Array(n).fill(0),honbaPay=Array(n).fill(0),opponents=Array.from({length:n},(_,i)=>i).filter(i=>i!==winner);
 if(!tsumo){basePay[from]=ceil100(base*(winner===dealer?6:4));honbaPay[from]=300*honba;}
 else if(n===2){basePay[opponents[0]]=ceil100(base*(winner===dealer?6:4));honbaPay[opponents[0]]=300*honba;}
 else {
  for(const k of opponents){basePay[k]=ceil100(base*(winner===dealer||k===dealer?2:1));honbaPay[k]=100*honba;}
  // For no-loss sanma preserve the rounded four-player total, splitting the missing share.
  if(n===3&&sanmaRule==='full'){
   const missing=ceil100(base*(winner===dealer?2:1)),preferred=opponents.includes(dealer)?dealer:opponents[0],other=opponents.find(k=>k!==preferred);
   const upper=Math.ceil(missing/200)*100;
   basePay[preferred]+=upper;basePay[other]+=missing-upper;
   const extra=100*honba,half=Math.ceil(extra/200)*100;
   honbaPay[preferred]+=half;honbaPay[other]+=extra-half;
  }
 }
 const sum=a=>a.reduce((x,y)=>x+y,0);
 return {basePay,honbaPay,baseTotal:sum(basePay),honbaTotal:sum(honbaPay),total:sum(basePay)+sum(honbaPay)};
}
function score(hand,melds,ctx){
 const all=hand.concat(melds.flatMap(x=>x.tiles)),closed=!melds.some(x=>x.open);
 let best=null;
 for(const f of forms(hand,melds))for(const placement of placements(f,ctx.winTile)){
  const gs=f.groups, seq=gs.filter(g=>g.type==='chi'),tri=gs.filter(g=>g.type!=='chi'),y=[],add=(n,h)=>y.push({name:n,han:h});
  const yak=[];const ym=n=>yak.push(n);const c=counts(all),win=ctx.winTile;
  if(f.special==='国士無双')ym('国士無双');
  if(all.every(t=>t>=27))ym('字一色');
  if(all.every(t=>t<27&&terminal(t)))ym('清老頭');
  if([31,32,33].every(t=>c[t]>=3))ym('大三元');
  let wind=[27,28,29,30].filter(t=>c[t]>=3).length;if(wind===4)ym('大四喜');else if(wind===3&&f.pair>=27&&f.pair<=30)ym('小四喜');
  if(gs.length&&tri.length===4&&tri.every(g=>!g.open)&&(ctx.tsumo||placement.kind==='pair'))ym('四暗刻');
  if(all.every(t=>[19,20,21,23,25,32].includes(t)))ym('緑一色');
  if(gs.filter(g=>g.type==='kan').length===4)ym('四槓子');
  if(!melds.length){const s0=Math.floor(all[0]/9)*9;if(all.every(t=>t<27&&Math.floor(t/9)*9===s0)&&[3,1,1,1,1,1,1,1,3].every((k,i)=>c[s0+i]>=k))ym('九蓮宝燈')}
  if(yak.length){let base=8000*yak.length;let res={yaku:yak.map(n=>({name:n,han:13})),han:13*yak.length,fu:0,base,limit:yak.length>1?'複数役満':'役満'};if(!best||res.base>best.base)best=res;continue}
  if(ctx.riichi&&closed)ctx.double?add('ダブル立直',2):add('立直',1);
  if(ctx.ippatsu&&ctx.riichi&&closed)add('一発',1);
  if(ctx.tsumo&&closed)add('門前清自摸和',1);
  if(ctx.last)add(ctx.tsumo?'海底摸月':'河底撈魚',1);
  if(ctx.rinshan&&ctx.tsumo)add('嶺上開花',1);
  if(all.every(t=>!terminal(t)))add('断么九',1);
  if(f.special==='七対子')add('七対子',2);
  for(const t of [31,32,33,ctx.seat,ctx.round])if(tri.some(g=>g.tiles[0]===t))add('役牌 '+name(t),1);
  let valuable=f.pair>=31||f.pair===ctx.seat||f.pair===ctx.round;
  let ryanmen=placement.kind==='seq'&&(()=>{let s=gs[placement.index].tiles[0];return win===s&&s%9!==6||win===s+2&&s%9!==0})();
  const pinfu=closed&&seq.length===4&&!valuable&&ryanmen;
  const pairWait=placement.kind==='pair';if(pinfu)add('平和',1);
  const seqIds=seq.filter(g=>!g.open).map(g=>g.tiles[0]);if(closed){let pairs=0;for(let i=0;i<27;i++)pairs+=Math.floor(seqIds.filter(t=>t===i).length/2);if(pairs>=2)add('二盃口',3);else if(pairs===1)add('一盃口',1)}
  if(tri.length===4)add('対々和',2);
  let concealed=tri.filter(g=>!g.open).length;if(!ctx.tsumo&&placement.kind==='tri')concealed--;if(concealed>=3)add('三暗刻',2);
  if(gs.filter(g=>g.type==='kan').length>=3)add('三槓子',2);
  if([31,32,33].filter(t=>c[t]>=3).length===2&&f.pair>=31)add('小三元',2);
  if(all.every(terminal)&&!all.every(t=>t>=27))add('混老頭',2);
  for(let i=0;i<7;i++)if([i,i+9,i+18].every(t=>seq.some(g=>g.tiles[0]===t))){add('三色同順',closed?2:1);break}
  for(let i=0;i<9;i++)if([i,i+9,i+18].every(t=>tri.some(g=>g.tiles[0]===t))){add('三色同刻',2);break}
  for(let s=0;s<27;s+=9)if([s,s+3,s+6].every(t=>seq.some(g=>g.tiles[0]===t))){add('一気通貫',closed?2:1);break}
  if(seq.length&&terminal(f.pair)&&gs.every(g=>g.tiles.some(terminal))){if(all.every(t=>t<27))add('純全帯么九',closed?3:2);else add('混全帯么九',closed?2:1)}
  const suits=new Set(all.filter(t=>t<27).map(t=>Math.floor(t/9)));if(suits.size===1)add(all.some(t=>t>=27)?'混一色':'清一色',all.some(t=>t>=27)?(closed?3:2):(closed?6:5));
  if(!y.length)continue;
  let bonus=(ctx.doras||[]).reduce((v,t)=>v+c[t],0)+(ctx.nuki||0)*(1+(ctx.doras||[]).filter(t=>t===30).length);if(bonus)add('ドラ・抜きドラ',bonus);
  let han=y.reduce((a,b)=>a+b.han,0),fu=f.special==='七対子'?25:20;
  if(f.special!=='七対子'&&!(pinfu&&ctx.tsumo)){
    if(closed&&!ctx.tsumo)fu+=10;if(ctx.tsumo)fu+=2;
    if(f.pair>=31)fu+=2;if(f.pair===ctx.seat)fu+=2;if(f.pair===ctx.round)fu+=2;
    if(pairWait||placement.kind==='seq'&&!ryanmen)fu+=2;
    for(const g of tri){let open=g.open||(!ctx.tsumo&&placement.kind==='tri'&&gs[placement.index]===g);let z=g.type==='kan'?8:2;fu+=z*(open?1:2)*(terminal(g.tiles[0])?2:1)}
    fu=Math.max(30,Math.ceil(fu/10)*10);
  }
  let base=fu*2**(han+2),limit='';if(han>=13){base=8000;limit='数え役満'}else if(han>=11){base=6000;limit='三倍満'}else if(han>=8){base=4000;limit='倍満'}else if(han>=6){base=3000;limit='跳満'}else if(han>=5||base>=2000){base=2000;limit='満貫'}
  const r={yaku:y,han,fu,base,limit};if(!best||r.base>best.base||r.base===best.base&&r.han>best.han)best=r;
 }
 return best;
}
function choose(hand,melds,n,difficulty='normal',visible=[],danger=[],trait='balance'){
 let best=null;let c=counts(hand),v=counts(visible), seen=new Set();
 for(let i=0;i<hand.length;i++){
  let t=hand[i];if(seen.has(t))continue;seen.add(t);let h=hand.slice();h.splice(i,1);let s=shanten(h,melds);let w=s===0?waits(h,melds,n).reduce((a,k)=>a+Math.max(0,4-v[k]-counts(h)[k]),0):0;
  let neighbor=t<27?[-2,-1,1,2].filter(d=>t+d>=0&&t+d<27&&Math.floor((t+d)/9)===Math.floor(t/9)).reduce((a,d)=>a+c[t+d]/Math.abs(d),0):0;
  let dangerPenalty=danger.length&&!danger.includes(t)?(trait==='defense'?70:difficulty==='hard'?12:2):0;let stylePenalty=trait==='power'&&t>=31&&c[t]>=2?4:trait==='speed'&&terminal(t)?-2:0;
  let val=s*100-w*5+(c[t]-1)*1.7+neighbor*0.8+dangerPenalty+stylePenalty+Math.random()*(difficulty==='easy'?12:0.5);
  if(!best||val<best.v)best={i,t,s,w,v:val};
 }
 return best;
}
root.MJ={name,terminal,allowed,counts,shuffle,makeWall,dora,sort,remove,forms,waits,shanten,score,choose,ceil100,paymentBreakdown};
if(typeof module!=='undefined')module.exports=root.MJ;
})(typeof window==='undefined'?globalThis:window);
