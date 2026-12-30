/* 牌の図柄（SVG）。筒子＝青い丸、索子＝緑の竹、白＝無地 */
(function(){
const B='#1557a8',R='#c4202b',G='#11793f';
const pin=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r*.62}" fill="none" stroke="#fffdf2" stroke-width="${r*.2}"/><circle cx="${x}" cy="${y}" r="${r*.2}" fill="#fffdf2"/>`;
const sou=(x,y,h,c,w=9,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${w*.38}" fill="${c}"/><rect x="${-w/2-1.2}" y="-2" width="${w+2.4}" height="4" rx="2" fill="${c}"/><path d="M0 ${-h/2+4}V-4M0 4V${h/2-4}" stroke="#fffdf2" stroke-width="1.7" stroke-linecap="round"/></g>`;
const P={
1:()=>`<circle cx="30" cy="40" r="25" fill="${B}"/><circle cx="30" cy="40" r="19.5" fill="#fffdf2"/>${Array.from({length:8},(_,i)=>`<circle cx="${30+13.5*Math.cos(i*Math.PI/4)}" cy="${40+13.5*Math.sin(i*Math.PI/4)}" r="4.2" fill="${B}"/>`).join('')}<circle cx="30" cy="40" r="7.5" fill="${R}"/>`,
2:()=>pin(30,21,15,B)+pin(30,59,15,B),
3:()=>pin(14,15,11.5,B)+pin(30,40,11.5,R)+pin(46,65,11.5,B),
4:()=>[[16,20],[44,20],[16,60],[44,60]].map(p=>pin(...p,12.5,B)).join(''),
5:()=>[[14,16],[46,16],[14,64],[46,64]].map(p=>pin(...p,11.5,B)).join('')+pin(30,40,11.5,R),
6:()=>[[17,15],[43,15]].map(p=>pin(...p,11,B)).join('')+[[17,41],[43,41],[17,66],[43,66]].map(p=>pin(...p,11,R)).join(''),
7:()=>[[12,11],[30,19],[48,27]].map(p=>pin(...p,8.7,B)).join('')+[[18,47],[42,47],[18,68],[42,68]].map(p=>pin(...p,9.6,R)).join(''),
8:()=>[11,30.3,49.6,69].map(y=>pin(17,y,9.2,B)+pin(43,y,9.2,B)).join(''),
9:()=>[13,40,67].map((y,i)=>[11,30,49].map(x=>pin(x,y,8.8,i===1?R:B)).join('')).join('')};
const S={
1:()=>`<path d="M27 50C10 56 8 68 9 76 18 74 27 68 32 58Z" fill="${G}"/><path d="M31 52C22 62 22 71 25 77 33 72 37 64 37 56Z" fill="${B}"/><path d="M36 53C34 63 37 71 42 76 47 68 46 60 42 52Z" fill="${R}"/><path d="M24 24C10 32 12 54 32 58 48 58 53 42 44 31 41 27 38 26 37 20Z" fill="${G}"/><path d="M22 36C24 48 34 52 43 47 38 41 32 36 22 36Z" fill="#fffdf2"/><path d="M26 39C29 45 34 47 39 46" fill="none" stroke="${G}" stroke-width="2.4"/><circle cx="30" cy="18" r="10" fill="${G}"/><path d="M21 15 8 20 21 23Z" fill="${R}"/><circle cx="27" cy="16" r="3" fill="#fffdf2"/><circle cx="26.5" cy="16" r="1.4" fill="#111"/><path d="M31 8C32 3 36 2 39 3M35 10C38 6 42 6 44 8" stroke="${R}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
2:()=>sou(30,21,33,G,11)+sou(30,59,33,G,11),
3:()=>sou(30,21,33,G,11)+sou(16,59,33,G,11)+sou(44,59,33,G,11),
4:()=>[[16,21],[44,21],[16,59],[44,59]].map(p=>sou(...p,33,G,11)).join(''),
5:()=>[[12,21],[48,21],[12,59],[48,59]].map(p=>sou(...p,33,G,10)).join('')+sou(30,40,34,R,10),
6:()=>[21,59].map(y=>[11,30,49].map(x=>sou(x,y,33,G,10)).join('')).join(''),
7:()=>sou(30,14,22,R,10)+[40,66].map(y=>[11,30,49].map(x=>sou(x,y,23,G,10)).join('')).join(''),
8:()=>[0,1].map(k=>{const y=k?59:21,s=k?-1:1;return sou(8,y,33,G,8.5)+sou(52,y,33,G,8.5)+sou(22.5,y,31,G,8.5,s*28)+sou(37.5,y,31,G,8.5,s*-28)}).join(''),
9:()=>[14,40,66].map(y=>sou(11,y,23,G,10)+sou(30,y,23,R,10)+sou(49,y,23,G,10)).join('')};
const F='font-family="Yu Mincho,Hiragino Mincho ProN,Noto Serif CJK JP,Noto Serif JP,serif" font-weight="900" text-anchor="middle"';
let out='';
for(let t=0;t<34;t++){const n=t%9+1;let g='';
 if(t<9)g=`<text x="30" y="35" font-size="36" fill="#17191c" stroke="#17191c" stroke-width=".9" ${F}>${'一二三四五六七八九'[t]}</text><text x="30" y="73" font-size="36" fill="${R}" stroke="${R}" stroke-width=".9" ${F}>萬</text>`;
 else if(t<18)g=P[n]();else if(t<27)g=S[n]();
 else if(t!==31)g=`<text x="30" y="59" font-size="53" fill="${t===32?G:t===33?R:'#17191c'}" stroke="${t===32?G:t===33?R:'#17191c'}" stroke-width="1.2" ${F}>${['東','南','西','北','','發','中'][t-27]}</text>`;
 out+=`<symbol id="pai${t}" viewBox="0 0 60 80">${g}</symbol>`}
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${out}</svg><div id="cutin" aria-hidden="true"></div>`);
})();
