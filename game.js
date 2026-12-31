'use strict';
const M=window.MJ,$=id=>document.getElementById(id),app=$('app'),modal=$('modal');
const chars=[
 {name:'朝比奈 ひまり',age:23,style:'素朴・速攻型',color:'#65cbb5',x:0,line:'一緒に楽しもうね！',win:'やった！ 次も真剣勝負だよ！',lose:'うわぁ、強いね！',trait:'speed',thinking:'うーん、この牌にしようかな。',ready:'よし、ちょっと勇気を出して！',intro:'お茶でも飲みながら打とうね。'},
 {name:'小鳥遊 ゆい',age:24,style:'お茶目・守備型',color:'#eac472',x:1,line:'じっくり考えて、勝ちにいくよ。',win:'落ち着いて打てたね。',lose:'次は負けないからね！',trait:'defense',thinking:'ふふ、まだ勝負はこれから。',ready:'ここは慎重に……でも、いくよ。',intro:'今日も楽しい勝負にしよう。'},
 {name:'七瀬 みお',age:25,style:'儚げ・高打点型',color:'#a997e7',x:2,line:'大きな役、狙っちゃおうかな。',win:'決まった！ うれしいな。',lose:'ナイスな一手だったね。',trait:'power',thinking:'……もう少し、待ってみよう。',ready:'静かに、大きな役を。',intro:'よろしくね。ゆっくり打とう。'},
 {name:'橘 りん',age:24,style:'元気・バランス型',color:'#ed9f90',x:3,line:'本気で勝負しよう！',win:'よしっ！ 絶好調！',lose:'これは参った！',trait:'balance',thinking:'よーし、ここで攻めるぞ！',ready:'きたきた！ 勝負だっ！',intro:'さあ、どんどん打とうよ！'},
 {name:'花咲 こはる',age:23,style:'快活・攻撃型',color:'#f1cd74',x:0,line:'楽しいことは全力で！',win:'やったぁ、これで一杯お茶飲もう！',lose:'くやしい〜！ もう一局っ！',trait:'speed',thinking:'ここは攻めちゃう？',ready:'いっくよー！',intro:'今日は絶好調な予感！'},
 {name:'白雪 しずく',age:25,style:'静穏・守備型',color:'#b4dcf1',x:1,line:'静かな勝負も、好きです。',win:'ふふ、うまくいきました。',lose:'あなたの打ち方、素敵ですね。',trait:'defense',thinking:'少し考えさせてください。',ready:'……ここで決めます。',intro:'よろしくお願いします。'},
 {name:'紅坂 あかね',age:24,style:'勝気・高打点型',color:'#e58576',x:2,line:'手加減なんてしないから。',win:'どう？ 私の勝ち！',lose:'なかなかやるじゃない。',trait:'power',thinking:'大物を狙ってみるわ。',ready:'勝負はここからよ！',intro:'本気でかかってきなさい。'},
 {name:'水瀬 なぎさ',age:24,style:'穏やか・自在型',color:'#73d5c5',x:3,line:'のんびり、でも負けないよ。',win:'やったね！ 一緒にお祝いしよ。',lose:'ふふ、きれいな和了だったね。',trait:'balance',thinking:'この牌、どうしようかな。',ready:'ここは思い切って！',intro:'お茶を用意したよ。'}
];
const TOTAL=chars.length;
const ALBUMS=[
 {name:'四季の便り',titles:['雪の帰り道','夏の夕涼み','秋の果樹園','花の下で読書','紅葉の散歩道','冬の温もり']},
 {name:'街角の日常',titles:['珈琲の香り','小さな書店','ベランダの緑','川沿いのサイクリング','焼きたてのパン','雨の街灯']},
 {name:'東洋幻想',titles:['薬草の香り','月下の琴','朝の剣舞','刺繍のひととき','湖の折り鶴','茶器の店']},
 {name:'夏の旅',titles:['浜辺の貝殻','海辺のジェラート','潮風の散歩','プールサイド','岬のカメラ','紫陽花の小径']},
 {name:'淡い物語',titles:['花咲く草原','猫との午後','湖の小舟','温室の朝','風車の絵','窓辺の旋律']},
 {name:'祭りと伝承',titles:['灯籠の橋','鯉の池','祭りの舞','静かな筆','竹林の夜明け','茶屋の笑顔']}
];
const COLLECTION=ALBUMS.flatMap((album,a)=>album.titles.map((title,b)=>({title,album:a,cell:b})));
const PHOTO_ALBUMS=[
 {name:'渚の休日',titles:['朝の波打ち際','水しぶき','岬の展望','ビーチバレー','プールサイドの読書','二人で自撮り','海の見えるテラス','夕暮れの散歩','木陰の一冊','ビーチボール']},
 {name:'青い海へ',titles:['パドルボードの準備','パラソルの下','サンゴの海','サーフボードと','南国ドリンク','ジャンプサーブ','夜明けの浜','浮き輪でのんびり','静かな入り江','夕日の語らい']},
 {name:'楽園めぐり',titles:['岩場の潮風','はじめてのSUP','滝のほとり','泳いだあとに','遠浅の海','みんなで自撮り','波とかけっこ','麦わら帽子','空と水の境目','ナイスキャッチ']},
 {name:'夏の思い出',titles:['ヤシの小径','フリスビー','午後のひと休み','シュノーケル日和','寄せる波','海辺のカフェ','木漏れ日のプール','海へダッシュ','水面に浮かんで','夕映えの帰り道']}
];
const PHOTOS=PHOTO_ALBUMS.flatMap((album,a)=>album.titles.map((title,b)=>({title,album:a,cell:b})));
// 追加写真（gallery-data.js）。カテゴリごとにアルバムを作る。
const PHOTO2_ALBUMS=[];const PHOTOS2=window.PHOTO_ADD2.map(p=>{let a=PHOTO2_ALBUMS.findIndex(x=>x.key===p.category);if(a<0)a=PHOTO2_ALBUMS.push({key:p.category,name:p.label,titles:[]})-1;const cell=PHOTO2_ALBUMS[a].titles.push(p.title)-1;return {title:p.title,album:a,cell,id:p.id}});
const SETS={collection:{items:COLLECTION,albums:ALBUMS},photo:{items:PHOTOS,albums:PHOTO_ALBUMS},photo2:{items:PHOTOS2,albums:PHOTO2_ALBUMS}};
const isPhoto=k=>k==='photo'||k==='photo2';
const photoSrc=(kind,idx)=>kind==='photo2'?`assets/reward_photos_v2/${PHOTOS2[idx].id}.webp`:`reward_photos/reward_photo_${String(idx+1).padStart(3,'0')}.webp`;
const COLLECTION_TOTAL=TOTAL*2+COLLECTION.length+PHOTOS.length+PHOTOS2.length;
const photoArt=(kind,idx,extra='')=>`<div class="photo-art ${extra}"><img src="${photoSrc(kind,idx)}" alt="" loading="lazy" decoding="async"></div>`;
const collectionArt=(idx,extra='')=>{const c=COLLECTION[idx];return `<div class="portrait collectible ${extra}" style="--art:url('collection-${c.album+1}.webp');--x:${c.cell%3*50}%;--row:${c.cell>=3?100:0}%"></div>`};
function rewardList(kind){return kind==='photo'?saved.photos:kind==='photo2'?saved.photos2:kind==='event'?saved.events:kind==='collection'?saved.collection:saved.unlocks}
const pieceCount=o=>rewardList(o.kind).includes(o.idx)?PIECES_NEEDED:saved.pieces[o.kind+':'+o.idx]||0;
const pieceMark=n=>`<span class="pieces" aria-label="ピース${n}/${PIECES_NEEDED}">${'◆'.repeat(n)}${'◇'.repeat(PIECES_NEEDED-n)}</span>`;
const bigWin=()=>game.result.s.base>=2000;
function rewardTitle(o){return SETS[o.kind]?SETS[o.kind].items[o.idx].title:chars[o.idx].name}
function rewardArt(o,extra=''){return isPhoto(o.kind)?photoArt(o.kind,o.idx,extra):o.kind==='collection'?collectionArt(o.idx,extra):art(chars[o.idx],o.kind==='event'?'event':true,extra)}
const albumCount=(kind,a)=>rewardList(kind).filter(i=>SETS[kind].items[i]?.album===a).length;

let prefs={n:3,mode:'arcade',length:'east',difficulty:'normal',opponent:0,tileMode:'assist',input:'auto',sanmaRule:'loss',callHint:true,autoDiscard:true,autoWin:false,intro:'auto',handRows:'auto'};try{const q=JSON.parse(localStorage.getItem('janki-paradise-prefs')||'{}'),ok={n:[2,3,4],mode:['arcade','classic'],length:['east','single'],difficulty:['easy','normal','hard'],opponent:Array.from({length:TOTAL},(_,i)=>i),tileMode:['assist','classic','text'],input:['auto','tap','confirm'],sanmaRule:['loss','full'],callHint:[true,false],autoDiscard:[true,false],autoWin:[true,false],intro:['auto','manual','off'],handRows:['auto','1','2']};for(const k in ok)if(ok[k].includes(q[k]))prefs[k]=q[k]}catch{}
let game=null, view='home',timer=0,token=0,panelState=null,toastTimer;
const SAVE_KEY='janki-paradise-v1';
const saveFields=[['unlocks',TOTAL],['events',TOTAL],['collection',COLLECTION.length],['photos',PHOTOS.length],['photos2',PHOTOS2.length]];
const statFields=['wins','games','best','handWins','skills'];
// パネルマッチの設定：ここの数字だけで解放の早さを調整できます。
const PIECES_NEEDED=3,PANEL={normal:{pairs:6,limit:11,pieces:1},hard:{pairs:8,limit:15,pieces:2}};
const pieceKinds=[['resort','unlocks',TOTAL],['event','events',TOTAL],['collection','collection',COLLECTION.length],['photo','photos',PHOTOS.length],['photo2','photos2',PHOTOS2.length]];
function normalizeSave(q={}){
 const r={};
 for(const [k,len] of saveFields)r[k]=Array.isArray(q[k])?[...new Set(q[k].filter(i=>Number.isInteger(i)&&i>=0&&i<len))]:[];
 for(const k of statFields)r[k]=Number.isSafeInteger(q[k])&&q[k]>=0?q[k]:0;
 r.pieces={};if(q.pieces&&typeof q.pieces==='object')for(const [kind,field,len] of pieceKinds)for(let i=0;i<len;i++){const v=q.pieces[kind+':'+i];if(!r[field].includes(i)&&Number.isInteger(v)&&v>0)r.pieces[kind+':'+i]=Math.min(v,PIECES_NEEDED-1)}
 return r;
}
function readProgress(){return normalizeSave(JSON.parse(localStorage.getItem(SAVE_KEY)||'{}')||{})}
function combineProgress(a,b){
 const r={...a};
 for(const [k] of saveFields)r[k]=[...new Set([...a[k],...b[k]])].sort((x,y)=>x-y);
 for(const k of statFields)r[k]=Math.max(a[k],b[k]);
 r.pieces={};for(const k of new Set([...Object.keys(a.pieces),...Object.keys(b.pieces)]))r.pieces[k]=Math.max(a.pieces[k]||0,b.pieces[k]||0);
 return normalizeSave(r);
}
let saved=normalizeSave();try{saved=readProgress()}catch{}
function save(){try{let merged=combineProgress(normalizeSave(saved),readProgress());localStorage.setItem(SAVE_KEY,JSON.stringify(merged));saved=merged;return true}catch{return false}}
function backupText(){return JSON.stringify({format:'janki-paradise-save',version:1,progress:normalizeSave(saved)},null,2)}
function mergeProgress(text){
 let q=JSON.parse(text);
 if(!q||typeof q!=='object'||Array.isArray(q))throw Error('セーブデータの形式が違います。');
 if(q.format!==undefined){if(q.format!=='janki-paradise-save'||q.version!==1)throw Error('対応していないセーブ形式です。');q=q.progress;}
 if(!q||typeof q!=='object'||!saveFields.some(([k])=>Array.isArray(q[k])))throw Error('解放記録が見つかりません。');
 const imported=normalizeSave(q),prior=combineProgress(normalizeSave(saved),readProgress()),merged=combineProgress(prior,imported);
 const added=saveFields.reduce((n,[k])=>n+merged[k].length-prior[k].length,0);
 // Commit to storage before replacing live state. A write failure cannot wipe progress.
 localStorage.setItem(SAVE_KEY,JSON.stringify(merged));saved=merged;
 return added;
}
function showSaveData(){
 dialog(`<h2>セーブ引き継ぎ</h2><p>解放済み ${totalUnlocked()} / ${COLLECTION_TOTAL} 枚。今の記録を残したまま、別端末の解放記録も追加できます。</p><div class="save-section"><h3>バックアップ</h3><p class="muted">保存ファイルを保管するか、下のコードをコピーしてください。</p><textarea id="saveExport" readonly rows="4" aria-label="バックアップコード"></textarea><div class="actions"><button id="copySave">コードをコピー</button><button id="downloadSave" class="primary">保存ファイルを作成</button></div></div><div class="save-section"><h3>解放記録を引き継ぐ</h3><p class="muted">復元で既に解放したイラストが消えることはありません。</p><label class="save-file">保存ファイルを選択<input type="file" id="saveFile" accept=".json,application/json,text/plain"></label><textarea id="saveImport" rows="4" placeholder="バックアップコードを貼り付け" aria-label="引き継ぎコード"></textarea><div class="actions"><button id="restoreSave" class="primary">記録を追加・復元</button></div><p id="saveStatus" role="status"></p></div><div class="actions"><button data-close>閉じる</button></div>`,()=>{
  $('saveExport').value=backupText();
  $('copySave').onclick=async()=>{const field=$('saveExport');try{await navigator.clipboard.writeText(field.value);$('saveStatus').textContent='コピーしました。'}catch{field.focus();field.select();$('saveStatus').textContent='コードを選択しました。手動でコピーしてください。'}};
  $('downloadSave').onclick=()=>{const blob=new Blob([backupText()],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='雀姫パラダイス_セーブ_'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
  $('saveFile').onchange=async()=>{let f=$('saveFile').files[0];if(!f)return;if(f.size>100000){$('saveStatus').textContent='ファイルが大きすぎます。';return}try{$('saveImport').value=await f.text();$('saveStatus').textContent='ファイルを読み込みました。復元ボタンを押してください。'}catch{$('saveStatus').textContent='ファイルの読み込みに失敗しました。'}};
  $('restoreSave').onclick=()=>{try{let added=mergeProgress($('saveImport').value);home();showSaveData();$('saveStatus').textContent=added?'新しく '+added+' 枚の記録を追加しました。':'解放記録を維持しました。新しく増えた画像はありません。'}catch(e){$('saveStatus').textContent='復元できませんでした。正しいコードか保存ファイルを確認してください。既存の記録は変更していません。'}};
 });
}
function savePrefs(){try{localStorage.setItem('janki-paradise-prefs',JSON.stringify(prefs))}catch{}}
function toast(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2600)}
const art=(c,resort=false,extra='')=>{let i=chars.indexOf(c),ev=resort==='event',file=ev?'events.webp':i>=4?'cast-b.webp':'cast-a.webp';return `<div class="portrait ${ev?'event':resort?'resort':''} ${extra}" style="--art:url('${file}');--x:${c.x*100/3}%;--row:${i>=4?100:0}%"></div>`};
const totalUnlocked=()=>saved.unlocks.length+saved.events.length+saved.collection.length+saved.photos.length+saved.photos2.length;
function confirmMode(){return prefs.input==='confirm'||prefs.input==='auto'&&typeof window.matchMedia==='function'&&window.matchMedia('(pointer:coarse)').matches}
function handRows(){return prefs.handRows==='auto'?(innerWidth<=760&&innerHeight>innerWidth?'2':'1'):prefs.handRows}
function applyLayout(){document.body.dataset.handRows=handRows()}
function setTileClass(){document.body.dataset.tileMode=prefs.tileMode;applyLayout()}
const SETTINGS=[
 ['input','打牌のタップ',[['auto','自動（スマホは2タップ・PCは1クリック）'],['tap','1タップ打牌'],['confirm','2タップ打牌（選んでからもう一度）']]],
 ['handRows','手牌の並び',[['auto','自動（スマホ縦は2列）'],['1','1列'],['2','2列']]],
 ['tileMode','牌の表示',[['assist','実牌＋読みやすい数字'],['classic','実牌のみ'],['text','大きな文字']]],
 ['callHint','鳴きヒント',[[true,'ON'],[false,'OFF']],'ポン・チー・カンの前に、手の進み方と役を案内します。'],
 ['autoDiscard','リーチ後の自動ツモ切り',[[true,'ON'],[false,'OFF']],'和了・北抜き・決め牌が使えるときは止まります。'],
 ['autoWin','リーチ後の自動和了',[[true,'ON'],[false,'OFF']],'ONにすると、ツモもロンも自動で和了します。'],
 ['intro','対局開始の案内',[['auto','数秒で自動開始'],['manual','「開始」を押すまで待つ'],['off','表示しない']]]
];
function showSettings(){dialog(`<h2>設定</h2><p class="muted">変更はすぐに反映され、この端末に保存されます。</p><div class="settinglist">${SETTINGS.map(([k,label,opts,note])=>`<label><span><b>${label}</b>${note?`<small>${note}</small>`:''}</span><select data-setting="${k}">${opts.map(([v,t])=>`<option value="${v}" ${prefs[k]===v?'selected':''}>${t}</option>`).join('')}</select></label>`).join('')}</div><div class="actions"><button class="primary" data-close>閉じる</button></div>`,()=>modal.querySelectorAll('[data-setting]').forEach(s=>s.onchange=()=>setPref(s.dataset.setting,SETTINGS.find(x=>x[0]===s.dataset.setting)[2][s.selectedIndex][0])))}
function setPref(k,v){prefs[k]=v;savePrefs();setTileClass();if(game&&view==='game'){if(k==='input')game.selected=null;render();if(k==='autoDiscard'||k==='autoWin')autoStep()}}
function skillLabel(n){return n===-1?'和了形':n===0?'テンパイ':n+'シャンテン'}
function header(){return `<header class="topbar"><div class="brand"><span class="brand-mark">雀</span><div>雀姫パラダイス<small>JANKI PARADISE</small></div></div><aside>${view==='game'?'<button id="back">メニュー</button>':''}<button id="settings">設定</button><button id="rules">ルール</button><button id="gallery">ギャラリー</button></aside></header>`}
function bindHeader(){ $('rules').onclick=showRules;$('settings').onclick=showSettings;$('gallery').onclick=showGallery;if($('back'))$('back').onclick=()=>{if(game&&!game.ended)dialog('<h2>対局を中断しますか？</h2><p>現在の対局は終了します。戦績・解放済みの衣装は保存されます。</p><div class="actions"><button data-close>戻る</button><button id="abandon" class="danger">中断する</button></div>',()=>{$('abandon').onclick=()=>{stop();game=null;closeDialog();home()}});else home()};}
function home(){stop();view='home';game=null;setTileClass();app.innerHTML=header()+`<main class="home"><section class="hero"><div class="hero-copy"><div class="eyebrow">ORIGINAL MAHJONG ARCADE</div><h1>雀姫<em>パラダイス</em></h1><p>個性豊かな雀士たちと、リゾートラウンジで真剣勝負。<br>あなたの一打が、物語を動かす。</p></div><div class="hero-art">${Array.from({length:4},(_,i)=>chars[(prefs.opponent+i)%TOTAL]).map(c=>`<div class="hero-person">${art(c)}<span>${c.name.split(' ')[1]}</span></div>`).join('')}</div></section>
<div class="section-head"><h2>対局設定</h2><span class="muted tiny">勝利 ${saved.wins} 回　イラスト ${totalUnlocked()}/${COLLECTION_TOTAL}</span></div><div class="settings"><section class="setup"><h3>人数</h3><div class="choice">${[[2,'二人打ち','一対一の勝負'],[3,'三人打ち','北抜きドラ'],[4,'四人打ち','スタンダード']].map(([n,label,desc])=>`<button data-pref="n" data-value="${n}" class="${prefs.n===n?'active':''}"><b>${label}</b><small>${desc}</small></button>`).join('')}</div><div class="selects"><label>対局<select id="length"><option value="east">東風戦</option><option value="single">一局勝負</option></select></label><label>難易度<select id="difficulty"><option value="easy">入門</option><option value="normal">標準</option><option value="hard">上級</option></select></label></div>${prefs.n===3?'<div class="selects"><label>三麻ツモ点<select id="sanmaRule"><option value="loss">ツモ損あり（従来）</option><option value="full">ツモ損なし（均等加算）</option></select></label></div>':prefs.n===2?'<p class="muted tiny">二人打ち：ロンと同じ満額を相手が支払います。</p>':''}</section>
<section class="setup"><h3>ゲームモード</h3><div class="choice two"><button data-pref="mode" data-value="arcade" class="${prefs.mode==='arcade'?'active':''}"><b>アーケード</b><small>特殊能力あり</small></button><button data-pref="mode" data-value="classic" class="${prefs.mode==='classic'?'active':''}"><b>本格麻雀</b><small>特殊能力なし</small></button></div><p class="skillnote">${prefs.mode==='arcade'?'気をためて必殺技：<b>選択ツモ</b>・<b>引き寄せ</b>・<b>まとめて交換</b>・<b>危険察知</b>':'必殺技なしの真剣勝負です。'}</p><button id="homeSettings" class="homeset">操作と表示の設定<small>タップ方式・手牌の列・鳴きヒント・リーチ後の自動化など</small></button></section></div>
<div class="section-head"><h2>対戦相手 · 8人</h2><span class="muted tiny">選択した雀士が最初の相手になります</span></div><div class="char-select">${chars.map((c,i)=>`<button class="char-card ${i===prefs.opponent?'active':''}" data-pref="opponent" data-value="${i}" aria-pressed="${i===prefs.opponent}">${art(c)}<span class="txt"><b>${c.name.split(' ')[1]}　${c.age}歳</b><small>${c.style}</small></span></button>`).join('')}</div>
<div class="startline"><span class="muted tiny">初心者ヒント・局ごとの得点計算・パネルマッチ</span><button id="start" class="primary">対局開始</button></div><div class="savebar"><span>解放済み ${totalUnlocked()} / ${COLLECTION_TOTAL} 枚・この端末に保存</span><button id="saveData">セーブ引き継ぎ</button></div><div class="foot">雀姫パラダイス v1.0 · オリジナル作品</div></main>`;
 bindHeader();for(const b of app.querySelectorAll('[data-pref]'))b.onclick=()=>{let k=b.dataset.pref;prefs[k]=['n','opponent'].includes(k)?Number(b.dataset.value):b.dataset.value;savePrefs();const y=scrollY;home();scrollTo(0,y)};
 for(const k of ['length','difficulty','sanmaRule']){if(!$(k))continue;$(k).value=prefs[k];$(k).onchange=e=>{prefs[k]=e.target.value;savePrefs();setTileClass()}}
 $('start').onclick=start;$('homeSettings').onclick=showSettings;$('saveData').onclick=showSaveData;
}
function stop(){clearTimeout(timer);token++}
function later(fn,ms=500){clearTimeout(timer);let k=token;const run=()=>{if(k!==token||!game||game.ended)return;if(!modal.hidden||viewer){timer=setTimeout(run,200);return}fn()};timer=setTimeout(run,ms)}
function player(i,n,cid){return{name:i===0?'あなた':chars[cid].name.split(' ')[1],cid,points:n===3?35000:25000,hand:[],melds:[],river:[],riichi:false,riichiTile:null,ippatsu:false,nuki:0,furiten:false}}
function start(){stop();closeDialog();view='game';const n=prefs.n;game={...prefs,n,players:Array.from({length:n},(_,i)=>player(i,n,(prefs.opponent+i-1+TOTAL)%TOTAL)),dealer:0,round:0,honba:0,sticks:0,phase:'',ended:false,history:[],hint:false,result:null};game.players[0].cid=-1;newRound();scrollTo(0,0)}
function seat(i){return 27+(i-game.dealer+game.n)%game.n}
function log(s){game.history.unshift(s);if(game.history.length>50)game.history.pop()}
function newRound(){stop();let g=game;g.wall=M.makeWall(g.n);g.dead=g.wall.splice(-14);g.indicators=[g.dead[0]];g.ura=[g.dead[1]];g.kans=0;g.rinshan=false;g.last=null;g.call=null;g.riichiMode=false;g.ki=3;g.finishUsed=false;g.pick=null;g.danger=null;g.selected=null;g.skillSpent=false;g.tenpaiReward=false;g.shapeToken=0;g.pullCache=null;g.result=null;g.hint=false;g.history=[];g.status='配牌中…';g.turn=g.dealer;g.phase='draw';for(const p of g.players){Object.assign(p,{hand:[],melds:[],river:[],riichi:false,doubleRiichi:false,riichiTile:null,ippatsu:false,nuki:0,furiten:false,lastDraw:null,ki:2,usedSkill:false})}
 for(let j=0;j<13;j++)for(const p of g.players)p.hand.push(g.wall.pop());g.players.forEach(p=>p.hand=M.sort(p.hand));log(`東${g.round+1}局 開始`);roundIntro(()=>draw(g.dealer))}
function roundIntro(go){let g=game;if(prefs.intro==='off'){go();return}
 g.phase='intro';g.status='まもなく開始…';render();const first=g.round===0&&g.honba===0,k=token,names=['東','南','西','北'];let done=false;
 const begin=()=>{if(done||k!==token||game!==g||g.phase!=='intro')return;done=true;clearTimeout(timer);closeDialog();go()};
 const rule=[g.n+'人打ち',g.mode==='arcade'?'アーケード':'本格麻雀',g.length==='single'?'一局勝負':'東風戦',g.n===3?(g.sanmaRule==='full'?'ツモ損なし':'ツモ損あり'):''].filter(Boolean).join('・');
 dialog(`<div class="intro"><div class="eyebrow">${first?'対戦開始':'次の局'}</div><h2 class="result-title">東${'一二三四'[g.round]}局${g.honba?`<small>${g.honba}本場</small>`:''}</h2><div class="intro-players">${g.players.map((p,i)=>`<div class="${i===g.dealer?'dealer':''}">${i?art(chars[p.cid],false,'avatar'):'<div class="avatar player-avatar">雀</div>'}<b>${p.name}</b><span>${names[seat(i)-27]}家${i===g.dealer?'（親）':''}</span><small>${p.points.toLocaleString()}点</small></div>`).join('')}</div><p>${rule}</p><div class="dora result-dora">ドラ表示 ${g.indicators.map(t=>tile(t)).join('')}</div><div class="actions"><button id="introGo" class="primary">開始</button></div><p class="muted tiny">${prefs.intro==='manual'?'画面のどこかをタップしても始まります':'タップですぐ始まります'}</p></div>`,()=>{modal.firstElementChild.classList.add('introbox')},false);
 modal.onclick=begin;if(prefs.intro==='auto')timer=setTimeout(begin,first?2600:1600)}
function context(i,t,tsumo,rinshan=false){let g=game,p=g.players[i];return {riichi:p.riichi,double:p.doubleRiichi,ippatsu:p.ippatsu,tsumo,winTile:t,seat:seat(i),round:27,doras:[...g.indicators,...(p.riichi?g.ura:[])].map(t=>M.dora(t,g.n)),nuki:p.nuki,last:!g.wall.length&&!rinshan,rinshan}}
function winScore(i,t,tsumo,rinshan=false){let p=game.players[i];return M.score(tsumo?p.hand:[...p.hand,t],p.melds,context(i,t,tsumo,rinshan))}
function isFuriten(i){let p=game.players[i];if(p.furiten)return true;let w=M.waits(p.hand,p.melds,game.n);return p.river.some(r=>w.includes(r.t))}
function visible(){return game.players.flatMap(p=>p.river.filter(r=>!r.called).map(r=>r.t).concat(p.melds.flatMap(m=>m.tiles))).concat(game.indicators)}
function draw(i,rinshan=false){let g=game,p=g.players[i];if(!g.wall.length){drawEnd();return}
 g.turn=i;g.last=null;g.call=null;g.rinshan=rinshan;g.phase=i===0?'discard':'ai';g.riichiMode=false;g.selected=null;if(i===0){g.skillSpent=false;g.shapeToken++;g.pullCache=null;}else if(g.mode==='arcade'){p.ki=Math.min(KI_MAX,p.ki+1)}if(!p.riichi)p.furiten=false;p.lastDraw=g.wall.pop();p.hand=M.sort(p.hand);p.hand.push(p.lastDraw);g.status=i===0?'あなたの番：捨てる牌を選択':p.name+' が思考中…';
 if(i===0){if(p.riichi)g.status=winScore(0,p.lastDraw,true,rinshan)?'和了できます！ 「ツモ」を選択':canFinish()?'決め牌を引き寄せるチャンス！（使わないときは右端を捨てる）':prefs.autoDiscard&&!riichiStop()?'リーチ中：自動でツモ切りします':'リーチ中：右端の牌を捨てる';render();autoStep()}
 else {render();later(()=>aiTurn(i),prefs.difficulty==='easy'?700:420)}}
// リーチ後、自分で選ぶ必要がある場面か（北抜き・カン・決め牌）
function riichiStop(){let g=game,p=g.players[0];return g.n===3&&p.lastDraw===30&&g.wall.length>0||ownKan().length>0||canFinish()}
function autoStep(){let g=game;if(!g||g.turn!==0||g.phase!=='discard')return;let p=g.players[0];if(!p.riichi||p.lastDraw===null)return;clearTimeout(timer);
 if(winScore(0,p.lastDraw,true,g.rinshan)){if(prefs.autoWin)later(()=>{if(prefs.autoWin)settle(0,null,true,p.lastDraw)},700);return}
 if(prefs.autoDiscard&&!riichiStop())later(()=>{if(prefs.autoDiscard&&g.phase==='discard'&&g.turn===0)discard(0,p.hand.length-1)},900)}
function canRiichi(i){let p=game.players[i];if(p.riichi||p.points<1000||p.melds.some(m=>m.open)||game.wall.length<4)return [];let out=[];for(let j=0;j<p.hand.length;j++){let h=p.hand.slice();h.splice(j,1);if(M.waits(h,p.melds,game.n).length)out.push(j)}return out}
function ownKan(){let p=game.players[0];if(game.kans>=4||!game.wall.length||p.riichi)return [];let c=M.counts(p.hand),a=[];for(let t=0;t<34;t++){if(c[t]===4)a.push({kind:'ankan',t});else if(c[t]&&p.melds.some(m=>m.type==='pon'&&m.tiles[0]===t))a.push({kind:'kakan',t})}return a}
function nuki(i){let p=game.players[i];if(game.n!==3||!p.hand.includes(30)||!game.wall.length||(p.riichi&&p.lastDraw!==30))return;M.remove(p.hand,[30]);p.nuki++;p.lastDraw=null;p.hand=M.sort(p.hand);for(const a of game.players)a.ippatsu=false;log(p.name+'：北抜き');draw(i)}
function kan(i,opt){let p=game.players[i],g=game;if(g.kans>=4||!g.wall.length)return;if(opt.kind==='ankan'){M.remove(p.hand,[opt.t,opt.t,opt.t,opt.t]);p.melds.push({type:'kan',tiles:[opt.t,opt.t,opt.t,opt.t],open:false})}else{M.remove(p.hand,[opt.t]);let m=p.melds.find(x=>x.type==='pon'&&x.tiles[0]===opt.t);m.type='kan';m.tiles.push(opt.t)}
 p.hand=M.sort(p.hand);g.kans++;g.indicators.push(g.dead[g.kans*2]);g.ura.push(g.dead[g.kans*2+1]);g.players.forEach(a=>a.ippatsu=false);log(p.name+'：カン');draw(i,true)}
function aiTurn(i){let p=game.players[i];if(winScore(i,p.lastDraw,true,game.rinshan)){settle(i,null,true,p.lastDraw);return}
 if(game.n===3&&p.hand.includes(30)&&(!p.riichi||p.lastDraw===30)&&game.wall.length){nuki(i);return}
 if(game.mode==='arcade'&&game.difficulty!=='easy'&&!p.usedSkill&&p.ki>=6&&!p.riichi&&Math.random()<(game.difficulty==='hard'?.50:.22)){
  let base=p.hand.slice(0,-1),before=M.shanten(p.hand,p.melds),at=-1,best=before;
  for(const t of [...new Set(game.wall.slice(-14))]){let a=M.shanten([...base,t],p.melds);if(a<best){best=a;at=game.wall.lastIndexOf(t)}}
  if(at>=0){let t=game.wall.splice(at,1)[0],old=p.hand.pop();game.wall.splice(Math.floor(Math.random()*(game.wall.length+1)),0,old);p.hand.push(t);p.lastDraw=t;p.ki-=6;p.usedSkill=true;game.rinshan=false;log(p.name+'：必殺技・好機招来');if(winScore(i,t,true,game.rinshan)){settle(i,null,true,t);return}}
 }
 if(p.riichi){discard(i,p.hand.length-1);return}
 let danger=game.players.filter(q=>q.riichi).flatMap(q=>q.river.map(r=>r.t));let trait=chars[p.cid].trait;let chosen=M.choose(p.hand,p.melds,game.n,game.difficulty,visible(),danger,trait);let ri=canRiichi(i);if(ri.includes(chosen.i)&&Math.random()>(chars[p.cid].trait==='defense'?.25:.06)){declare(i,chosen.i);return}
 discard(i,chosen.i)}
function declare(i,index){let p=game.players[i];if(!canRiichi(i).includes(index))return;p.points-=1000;p.doubleRiichi=!p.river.length&&game.players.every(q=>!q.melds.length&&!q.nuki);p.riichi=true;game.sticks++;p.ippatsu=true;p.riichiTile=p.hand[index];log(p.name+'：リーチ！');discard(i,index,true)}
function discard(i,index,newRiichi=false){let g=game,p=g.players[i];if(g.turn!==i||!['ai','discard','callDiscard'].includes(g.phase)||index<0||index>=p.hand.length)return;if(p.riichi&&!newRiichi&&index!==p.hand.length-1)return;if(p.riichi&&!newRiichi&&p.lastDraw!==null&&winScore(i,p.lastDraw,true,g.rinshan))p.furiten=true;let t=p.hand.splice(index,1)[0];p.hand=M.sort(p.hand);p.lastDraw=null;if(!newRiichi)p.ippatsu=false;let r={t,called:false,riichi:newRiichi};p.river.push(r);if(i===0){g.ki=Math.min(KI_MAX,g.ki+1);g.danger=null;g.pick=null;g.selected=null;g.pullCache=null;if(g.mode==='arcade'&&!g.tenpaiReward&&M.waits(p.hand,p.melds,g.n).length){g.tenpaiReward=true;g.ki=Math.min(KI_MAX,g.ki+2);log('テンパイ達成：気 +2')}}g.last={i,t,r};g.riichiMode=false;g.rinshan=false;g.phase='resolve';log(p.name+'：'+M.name(t));
 let winners=[];for(let d=1;d<g.n;d++){let k=(i+d)%g.n;if(!isFuriten(k)&&winScore(k,t,false))winners.push(k)}
 if(winners[0]!==undefined&&(winners[0]!==0||g.players[0].riichi&&prefs.autoWin)){settle(winners[0],i,false,t);return}
 if(i!==0){let q=g.players[0],c=M.counts(q.hand),options=[];if(winners.includes(0))options.push({type:'ron',label:'ロン'});if(!q.riichi&&g.wall.length){if(c[t]>=2)options.push({type:'pon',tiles:[t,t],label:'ポン'});if(c[t]>=3&&g.kans<4&&g.wall.length)options.push({type:'kan',tiles:[t,t,t],label:'カン'});if(g.n!==3&&(i+1)%g.n===0&&t<27){for(let s=t-2;s<=t;s++)if(s>=0&&s%9<=6&&Math.floor(s/9)===Math.floor(t/9)){let need=[s,s+1,s+2].filter(k=>k!==t);if(need.every(k=>c[k]))options.push({type:'chi',tiles:need,label:'チー '+[s,s+1,s+2].map(M.name).join('・')})}}}
 if(options.length){g.phase='reaction';g.call={options,winners};g.status='鳴き・和了を選択';render();return}}
 g.status=p.name+'：'+M.name(t);render();later(()=>advance(i),220)}
function advance(i){if(!game.wall.length){drawEnd();return}draw((i+1)%game.n)}
function react(ix){let g=game;if(g.phase!=='reaction')return;let p=g.players[0],{i,t,r}=g.last;let option=g.call.options[ix];if(option?.type==='ron'){settle(0,i,false,t);return}if(g.call.options.some(o=>o.type==='ron'))p.furiten=true;
 let other=g.call.winners.find(k=>k!==0);if(other!==undefined){settle(other,i,false,t);return}if(!option){g.call=null;advance(i);return}
 M.remove(p.hand,option.tiles);let ts=M.sort([...option.tiles,t]);p.melds.push({type:option.type,tiles:ts,open:true});r.called=true;g.players.forEach(a=>a.ippatsu=false);g.call=null;g.turn=0;g.last=null;p.lastDraw=null;log('あなた：'+option.label);
 if(option.type==='kan'){g.kans++;g.indicators.push(g.dead[g.kans*2]);g.ura.push(g.dead[g.kans*2+1]);draw(0,true);return}g.phase='callDiscard';g.status=prefs.callHint?'鳴きました。光っている牌がおすすめの打牌です':'鳴きました。捨てる牌を選択';render()}
const KI_MAX=8,COST={choice:2,exchange:3,sense:2,pull:4,finish:7};
function skillReady(){let g=game,p=g.players[0];return g.mode==='arcade'&&g.turn===0&&g.phase==='discard'&&p.lastDraw!==null&&g.wall.length>0}
function pullInfo(){
 let g=game,p=g.players[0],key=p.hand.join(',')+'|'+g.wall.length+'|'+g.shapeToken;
 if(g.pullCache?.key===key)return g.pullCache.value;
 let base=p.hand.slice(0,-1),st=M.shanten(base,p.melds),now=M.shanten(p.hand,p.melds),inWall=new Set(g.wall),all=M.allowed(g.n),value;
 if(st===0){let w=M.waits(base,p.melds,g.n);value={finish:true,list:w.filter(t=>t!==p.lastDraw&&inWall.has(t)&&M.score([...base,t],p.melds,context(0,t,true))),now};}
 else if(p.riichi)value={finish:false,list:[],now};
 else value={finish:false,list:all.filter(t=>t!==p.lastDraw&&inWall.has(t)&&M.shanten([...base,t],p.melds)<now),now};
 g.pullCache={key,value};return value
}
function applySkillDraw(t,at,cost,label){let g=game,p=g.players[0];if(!skillReady()||g.skillSpent||g.ki<cost||g.wall[at]!==t)return false;g.ki-=cost;g.wall.splice(at,1);let old=p.hand.pop();g.wall.splice(Math.floor(Math.random()*(g.wall.length+1)),0,old);p.hand.push(t);p.lastDraw=t;g.skillSpent=true;g.selected=null;g.pullCache=null;g.riichiMode=false;g.rinshan=false;saved.skills++;save();log('必殺技：'+label+'（'+M.name(t)+'）');if(g.danger)g.danger=dangerTiles();return true}
function choiceDraw(){let g=game,p=g.players[0];if(!skillReady()||p.riichi||g.skillSpent||g.ki<COST.choice)return;
 let base=p.hand.slice(0,-1),now=M.shanten(p.hand,p.melds),options=[...new Set(g.wall.slice(-4).reverse())].filter(t=>t!==p.lastDraw);
 if(!options.length){toast('今のツモと同じ牌しかありません');return}
 dialog(`<h2>選択ツモ</h2><p>山の先頭4枚から、次に引く牌を選択。気を2消費し、現在のツモ牌を山に戻します。</p><p class="muted">現在：${skillLabel(now)}</p><div class="skilloptions">${options.map(t=>{let n=M.shanten([...base,t],p.melds),v=M.score([...base,t],p.melds,context(0,t,true));return `<button data-choice="${t}" class="skilloption ${n<now||v?'better':''}"><span>${tile(t)}</span><b>${v?'ツモ可能':skillLabel(n)}</b><small>${n<now?'手が進む':n===now?'同じ向聴数':'慎重に'}</small></button>`}).join('')}</div><div class="actions"><button data-close>キャンセル（消費なし）</button></div>`,()=>modal.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{let t=+b.dataset.choice,at=g.wall.lastIndexOf(t);closeDialog();if(applySkillDraw(t,at,COST.choice,'選択ツモ')){g.status='選択ツモ成功：'+M.name(t);render();cutin('選択ツモ！');flash()}}))
}
function canFinish(){let g=game;if(!skillReady()||g.skillSpent||g.finishUsed||g.ki<COST.finish)return false;let i=pullInfo();return i.finish&&i.list.length>0}
function cutin(text){let e=$('cutin');e.textContent=text;e.classList.remove('go');void e.offsetWidth;e.classList.add('go')}
function pull(){let g=game,p=g.players[0];if(!skillReady()||g.skillSpent||winScore(0,p.lastDraw,true,g.rinshan))return;let info=pullInfo(),cost=info.finish?COST.finish:COST.pull;
 if(!info.list.length){toast('引き寄せられる牌が山に残っていません');return}
 if(info.finish&&g.finishUsed){toast('決め牌の引き寄せは1局に1回までです');return}
 if(g.ki<cost){toast(`${info.finish?'決め牌の引き寄せ':'引き寄せ'}には気が${cost}必要です`);return}
 dialog(`<h2>${info.finish?'決め牌を引き寄せる':'引き寄せる牌を選ぶ'}</h2><p>${info.finish?'選んだ牌でツモ和了できます。':'選ぶと手が一歩進みます。'}今ツモった牌は山に戻ります。</p><div class="pullgrid">${info.list.map(t=>tile(t,'',t)).join('')}</div><p class="muted tiny">消費する気：${cost}</p>`,()=>modal.querySelectorAll('[data-tile]').forEach(b=>b.onclick=()=>{
  let t=+b.dataset.tile,at=g.wall.lastIndexOf(t);closeDialog();if(at<0||!applySkillDraw(t,at,cost,info.finish?'決め牌引き寄せ':'引き寄せ'))return;if(info.finish)g.finishUsed=true;g.status=info.finish?'決め牌が来た！ ツモ！':'引き寄せ成功：捨てる牌を選択';render();cutin('引き寄せ！');flash();autoStep()}))}
function dangerTiles(){let g=game;return [...new Set(g.players[0].hand)].filter(t=>g.players.some((q,k)=>k&&!isFuriten(k)&&winScore(k,t,false)))}
function sense(){let g=game;if(!skillReady()||g.danger||g.ki<COST.sense)return;g.ki-=COST.sense;saved.skills++;save();g.danger=dangerTiles();log('必殺技：危険察知');g.status=g.danger.length?'「危」の牌を捨てるとロンされます':'今はどの牌を捨てても安全です';render();cutin('危険察知！')}
function exchange(){let g=game;if(!skillReady()||g.skillSpent||g.players[0].riichi||g.ki<COST.exchange||g.wall.length<1)return;g.riichiMode=false;g.selected=null;g.pick=[];g.status='交換する牌を3枚まで選択';render()}
function togglePick(i){let g=game,at=g.pick.indexOf(i);if(at>=0)g.pick.splice(at,1);else if(g.pick.length<Math.min(3,g.wall.length))g.pick.push(i);else toast('交換は3枚までです');render()}
function doExchange(){let g=game,p=g.players[0],ix=g.pick;if(!ix||!ix.length||!skillReady()||g.skillSpent||g.ki<COST.exchange||ix.length>g.wall.length)return;g.ki-=COST.exchange;g.skillSpent=true;g.pullCache=null;g.selected=null;saved.skills++;save();let old=ix.map(i=>p.hand[i]),keep=p.hand.filter((_,i)=>!ix.includes(i)),fresh=ix.map(()=>g.wall.pop());
 for(const t of old)g.wall.splice(Math.floor(Math.random()*(g.wall.length+1)),0,t);let last=fresh.pop();p.hand=[...M.sort([...keep,...fresh]),last];p.lastDraw=last;g.rinshan=false;g.pick=null;if(g.danger)g.danger=dangerTiles();
 log(`必殺技：まとめて交換（${old.length}枚）`);g.status='交換しました。捨てる牌を選択';render();cutin('まとめて交換！')}
function settle(i,from,tsumo,t){if(!game||['result','end','intro'].includes(game.phase))return;stop();let g=game,p=g.players[i],s=winScore(i,t,tsumo,g.rinshan);if(!s)return;
 if(!tsumo&&g.last?.r.riichi&&g.sticks>0){g.players[from].points+=1000;g.sticks--}
 let before=g.players.map(a=>a.points),pay=M.paymentBreakdown(s.base,g.n,g.dealer,i,from,tsumo,g.honba,g.sanmaRule),kyotaku=1000*g.sticks;
 for(let k=0;k<g.n;k++)if(k!==i)g.players[k].points-=pay.basePay[k]+pay.honbaPay[k];
 p.points+=pay.total+kyotaku;g.sticks=0;g.phase='result';g.result={i,from,tsumo,t,s,total:pay.total,pay,kyotaku,before,hand:tsumo?p.hand.slice():M.sort([...p.hand,t])};g.status=p.name+(tsumo?' ツモ！':' ロン！');if(i===0){saved.best=Math.max(saved.best,pay.total);saved.handWins++;save()}render();flash();resultDialog();if(s.limit)cutin(s.limit+'！')}
function drawEnd(){stop();let g=game;const ten=g.players.map(p=>M.waits(p.hand,p.melds,g.n).length>0);let before=g.players.map(p=>p.points);let nt=ten.filter(Boolean).length;if(nt&&nt<g.n){let pool=g.n===2?1000:g.n===3?2000:3000;g.players.forEach((p,i)=>p.points+=ten[i]?pool/nt:-pool/(g.n-nt))}
 g.phase='result';g.result={draw:true,ten,before};g.status='流局';render();resultDialog()}
function resultDialog(){let g=game,r=g.result;
 let result=r.draw?`<h2 class="result-title">流局</h2><p>テンパイ：${r.ten.map((t,i)=>t?g.players[i].name:null).filter(Boolean).join('・')||'なし'}</p>`:`<div class="eyebrow">和了　${g.players[r.i].name}</div><h2 class="result-title">${r.tsumo?'ツモ':'ロン'}！</h2><div class="winbanner ${r.s.limit?'big':''}"><b>${r.s.limit||r.s.fu+'符 '+r.s.han+'翻'}</b><strong>${r.pay.baseTotal.toLocaleString()}点</strong><small>${r.i===g.dealer?'親':'子'}・${r.tsumo?'ツモ':'ロン'}${r.s.limit&&r.s.fu?`・${r.s.fu}符 ${r.s.han}翻`:''}</small></div><div class="tiles">${r.hand.map(t=>tile(t)).join('')}</div>${meldMarkup(g.players[r.i])}<div class="dora result-dora">ドラ表示 ${g.indicators.map(t=>tile(t)).join('')}${g.players[r.i].riichi?'　裏ドラ表示 '+g.ura.map(t=>tile(t)).join(''):''}</div><div class="result-grid">${r.s.yaku.map(y=>`<span>${y.name}</span><span>${r.s.fu?y.han+'翻':'役満'}</span>`).join('')}<strong>${r.s.limit?'和了点（'+r.s.limit+'）':'和了点（'+r.s.han+'翻 '+r.s.fu+'符）'}</strong><strong>${r.pay.baseTotal.toLocaleString()} 点</strong>${r.pay.honbaTotal?`<span>本場加算</span><span>+${r.pay.honbaTotal.toLocaleString()} 点</span>`:''}${r.kyotaku?`<span>供託リーチ棒</span><span>+${r.kyotaku.toLocaleString()} 点</span>`:''}<strong>獲得合計</strong><strong>${(r.total+r.kyotaku).toLocaleString()} 点</strong></div><p class="muted score-payment">${r.tsumo?'ツモ支払い：':'ロン支払い：'} ${g.players.map((p,k)=>k!==r.i&&r.pay.basePay[k]>0?`${p.name} ${(r.pay.basePay[k]+r.pay.honbaPay[k]).toLocaleString()}点`:null).filter(Boolean).join(' ／ ')}${r.tsumo&&g.n===3?'（ツモ損'+(g.sanmaRule==='full'?'なし':'あり')+'）':''}</p>`;
 result+=`<div class="result-grid">${g.players.map((p,i)=>`<span>${p.name}　${p.points.toLocaleString()}</span><span>${p.points-r.before[i]>0?'+':''}${(p.points-r.before[i]).toLocaleString()}</span>`).join('')}</div><div class="actions">${!r.draw&&r.i===0&&!r.bonusUsed&&totalUnlocked()<COLLECTION_TOTAL?'<button id="bonus" class="call">パネルマッチ</button>':''}<button id="next" class="primary">次へ</button></div>`;
 dialog(result,()=>{if($('bonus'))$('bonus').onclick=()=>memoryStart();$('next').onclick=nextRound},false)}
function nextRound(){let g=game,r=g.result;closeDialog();let repeat=r.draw?r.ten[g.dealer]:r.i===g.dealer;g.honba=r.draw||repeat?g.honba+1:0;if(!repeat){g.round++;g.dealer=(g.dealer+1)%g.n}if(g.length==='single'||g.round>=g.n||g.players.some(p=>p.points<0)){endGame();return}newRound()}
function endGame(){let g=game;g.ended=true;stop();if(g.sticks){let lead=g.players.reduce((a,b)=>a.points>=b.points?a:b);lead.points+=g.sticks*1000;g.sticks=0}let ranks=g.players.map((p,i)=>({...p,i})).sort((a,b)=>b.points-a.points||a.i-b.i);let won=ranks[0].i===0;saved.games++;if(won)saved.wins++;save();g.status='対局終了';g.phase='end';render();dialog(`<h2 class="result-title">${won?'優勝！':'対局終了'}</h2><p>${won?'おめでとうございます！':'次の対局に挑戦しましょう。'}</p><div class="result-grid">${ranks.map((p,i)=>`<span>${i+1}位　${p.name}</span><span>${p.points.toLocaleString()} 点</span>`).join('')}</div><div class="actions"><button id="again">再対局</button><button id="endhome" class="primary">メニューへ</button></div>`,()=>{$('again').onclick=start;$('endhome').onclick=()=>{closeDialog();home()}},false)}
function tile(t,cls='',handIndex=null,disabled=false){
 const n=t%9+1,L=t<9?(n+'萬'):t<18?(n+'筒'):t<27?(n+'索'):['東','南','西','北','白','發','中'][t-27],suit=t<9?'man':t<18?'pin':t<27?'sou':t===32?'green':t===33?'red':'honor';
 const content=`<svg class="face" aria-hidden="true"><use href="#pai${t}"/></svg><span class="tile-caption ${suit}" aria-hidden="true">${L}</span><span class="tile-text ${suit}" aria-hidden="true"><b>${t<27?n:L}</b>${t<27?'<small>'+L.slice(-1)+'</small>':''}</span>`;
 let tag=handIndex===null?'span':'button';return `<${tag} class="tile ${handIndex===null?'mini':'handtile'} ${cls}" ${handIndex===null?'':`data-tile="${handIndex}" ${disabled?'disabled':''}`} title="${M.name(t)}" aria-label="${M.name(t)}">${content}</${tag}>`
}
let tapDown=0,tapSelect=0;
document.addEventListener('pointerdown',()=>{tapDown=performance.now()},true);
document.addEventListener('contextmenu',e=>{if(e.target.closest?.('.handtile'))e.preventDefault()});
function selectDiscard(i){let g=game,now=performance.now();if(tapDown&&now-tapDown>700){tapDown=0;return} // 長押しは打牌にしない
 if(g.pick){togglePick(i);return}
 if(g.turn!==0||!['discard','callDiscard'].includes(g.phase))return;
 const commit=()=>g.riichiMode?declare(0,i):discard(0,i);
 if(!confirmMode()||g.players[0].riichi){commit();return}
 if(g.selected===i){if(now-tapSelect<180)return;commit();return} // 二重発火で確定しない
 tapSelect=now;g.selected=i;g.status=M.name(g.players[0].hand[i])+' を選択中。もう一度タップか「打牌」';render()
}
app.addEventListener('click',e=>{let g=game;if(!g||g.selected===null||g.selected===undefined||e.target.closest('button'))return;g.selected=null;if(g.turn===0)g.status=g.riichiMode?'リーチする捨牌を選択':'あなたの番：捨てる牌を選択';render()});
function meldMarkup(p){return `<div class="melds">${p.melds.map(m=>`<div class="meld">${m.tiles.map(t=>tile(t)).join('')}</div>`).join('')}${p.nuki?`<div class="meld">${tile(30)} ×${p.nuki}</div>`:''}</div>`}
function flash(){const el=document.querySelector('.table');if(el){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}}
// 鳴きヒント：自分の手牌と、見えている牌だけから計算する。
function yakuOutlook(hand,melds){
 const me=seat(0),yh=[...new Set([31,32,33,me,27])],c=M.counts(hand),sure=[],may=[];
 const label=t=>'役牌 '+M.name(t)+(t===27&&me===27?'（ダブ東）':'');
 for(const t of yh){if(melds.some(m=>m.type!=='chi'&&m.tiles[0]===t)||c[t]>=3)sure.push(label(t));else if(c[t]===2)may.push(label(t)+'（あと1枚）')}
 const mt=melds.flatMap(m=>m.tiles),yao=hand.filter(M.terminal).length;
 if(mt.every(t=>!M.terminal(t))&&yao<=3)may.push(yao?`断么九（么九牌あと${yao}枚を整理）`:'断么九');
 if(melds.length&&melds.every(m=>m.type!=='chi')&&c.filter(x=>x>=2).length>=4-melds.length)may.push('対々和');
 const suits=[...new Set(mt.filter(t=>t<27).map(t=>Math.floor(t/9)))];
 for(const s of suits.length?suits.slice(0,1):[0,1,2]){if(suits.length>1)break;const off=hand.filter(t=>t<27&&Math.floor(t/9)!==s).length;if(off<=3)may.push(([...hand,...mt].some(t=>t>=27)?'混一色':'清一色')+(off?`（他の色あと${off}枚）`:''))}
 return {sure,may};
}
function bestAfter(hand,melds){let best=99,list=[];for(const t of new Set(hand)){const h=hand.slice();h.splice(h.indexOf(t),1);const s=M.shanten(h,melds);if(s<best){best=s;list=[t]}else if(s===best)list.push(t)}return {st:best,list}}
function waitInfo(hand,melds){const w=M.waits(hand,melds,game.n);const ok=w.filter(t=>M.score([...hand,t],melds,{...context(0,t,false),riichi:false,ippatsu:false,double:false,last:false}));return {w,ok}}
function callHints(){let g=game,p=g.players[0],{t}=g.last,closed=!p.melds.some(m=>m.open),before=M.shanten(p.hand,p.melds),ron=g.call.options.some(o=>o.type==='ron');
 const out=g.call.options.map(o=>{
  if(o.type==='ron'){const s=winScore(0,t,false);return {good:true,lines:['和了できます',s.yaku.filter(y=>!y.name.startsWith('ドラ')).map(y=>y.name).join('・')]}}
  const h=M.remove(p.hand.slice(),o.tiles),melds=[...p.melds,{type:o.type,tiles:M.sort([...o.tiles,t]),open:true}];
  let after,best=null,wi=null;if(o.type==='kan')after=M.shanten(h,melds);else{best=bestAfter(h,melds);after=best.st}
  const y=yakuOutlook(h,melds),lines=[`${skillLabel(before)} → ${skillLabel(after)}${after<before?'（進む）':after===before?'（変わらず）':'（遠くなる）'}`];
  if(best)lines.push('打牌候補：'+best.list.slice(0,4).map(M.name).join('・')+(best.list.length>4?' ほか':''));else lines.push('嶺上牌を1枚引き、ドラ表示が増えます');
  if(after===0){let any=[];for(const d of best?best.list:[null]){const hh=h.slice();if(d!==null)hh.splice(hh.indexOf(d),1);const x=waitInfo(hh,melds);any.push(x)}wi=any.sort((a,b)=>b.ok.length-a.ok.length)[0];lines.push(wi.ok.length?'待ち：'+wi.ok.map(M.name).join('・')+(wi.ok.length<wi.w.length?'（他の待ちは役なし）':''):'今の待ちには役がなく、このままでは和了できません')}
  if(y.sure.length)lines.push('成立：'+y.sure.join('・'));if(y.may.length)lines.push('狙える：'+y.may.slice(0,3).join('・'));
  if(!y.sure.length&&!y.may.length&&!wi?.ok.length)lines.push('⚠ 役の見通しが立っていません。役がないと和了できません');
  if(closed)lines.push('リーチ・門前の役（平和・一盃口など）は不可に');
  return {good:after<before&&(y.sure.length>0||y.may.length>0||wi?.ok.length>0),bad:after>=before||!y.sure.length&&!y.may.length&&!wi?.ok.length,lines};
 });
 out.push({lines:[`${skillLabel(before)}のまま`,ron?(p.riichi?'見逃すと、この局はもうロンできません':'見逃すと、次の自分のツモまでロンできません'):closed?'門前のまま。リーチも狙えます':'次のツモへ進みます']});
 return out;
}
function render(){if(!game)return;let g=game,p=g.players[0],us=g.turn===0&&['discard','callDiscard'].includes(g.phase),drawn=g.phase==='discard'&&p.lastDraw!==null&&g.turn===0,rr=us&&g.phase==='discard'?canRiichi(0):[],win=drawn&&winScore(0,p.lastDraw,true,g.rinshan);let st=null,hint=null,w=[];
 if(us){hint=M.choose(p.hand,p.melds,g.n,'hard',visible());st=hint?.s; if(hint){let h=p.hand.slice();h.splice(hint.i,1);w=M.waits(h,p.melds,g.n)}}else if(p.hand.length%3===1){st=M.shanten(p.hand,p.melds);if(st===0)w=M.waits(p.hand,p.melds,g.n)}
 let opponent=g.turn>0?g.players[g.turn]:g.players[1],c=chars[opponent.cid];let actions=[];
 if(us){if(win)actions.push('<button class="win" id="tsumo">ツモ</button>');if(rr.length&&!g.riichiMode)actions.push('<button class="call" id="riichi">リーチ</button>');if(g.riichiMode)actions.push('<button id="cancelRiichi">リーチ取消</button>');if(drawn&&g.n===3&&p.hand.includes(30)&&(!p.riichi||p.lastDraw===30)&&g.wall.length)actions.push('<button class="call" id="nuki">北抜き</button>');if(drawn&&ownKan().length)actions.push('<button class="call" id="kan">カン</button>');actions.push('<button id="hintBtn">ヒント</button>')}
 let callcards='';if(g.phase==='reaction'){
  if(prefs.callHint){const hs=g.call.hints||(g.call.hints=callHints()),mark=M.name(g.last.t);actions=[];callcards=`<div class="callcards">${hs.map((h,i)=>{const o=g.call.options[i];return `<button class="callcard ${o?.type==='ron'?'win':h.good?'good':h.bad?'bad':''}" data-react="${o?i:-1}"><strong>${o?o.label:'見送る'}${o&&o.type!=='chi'?'　'+mark:''}</strong>${h.lines.map(x=>`<span>${x}</span>`).join('')}</button>`}).join('')}</div>`}
  else actions=g.call.options.map((o,i)=>`<button class="${o.type==='ron'?'win':'call'}" data-react="${i}">${o.label}</button>`).concat('<button data-react="-1">スキップ</button>')}
 let riichibar=p.riichi||g.riichiMode?`<div class="riichibar">${[['autoDiscard','自動ツモ切り'],['autoWin','自動和了']].map(([k,l])=>`<button data-toggle="${k}" class="${prefs[k]?'on':''}" aria-pressed="${prefs[k]}">${l}　${prefs[k]?'ON':'OFF'}</button>`).join('')}</div>`:'';
 const callTip=prefs.callHint&&g.phase==='callDiscard'?bestAfter(p.hand,p.melds).list:[];
 let skills='';if(g.mode==='arcade'){
 const ready=skillReady(),pi=ready&&!g.skillSpent&&(!p.riichi||!g.finishUsed)&&!win?pullInfo():null,fin=pi?.finish,pc=fin?COST.finish:COST.pull;
 const disabled=(cost,cond)=>!ready||g.ki<cost||cond||g.pick;
 const pullDisabled=disabled(pc,!pi||!pi.list.length||(fin&&g.finishUsed)||g.skillSpent||win);
 const choiceDisabled=disabled(COST.choice,p.riichi||g.skillSpent||win||!g.wall.slice(-4).some(t=>t!==p.lastDraw));
 skills=`<div class="skillbar"><div class="ki" title="打牌で1、テンパイ到達で2追加"><b>気 ${g.ki}/${KI_MAX}</b><span>${Array.from({length:KI_MAX},(_,i)=>`<i class="${i<g.ki?'on':''}"></i>`).join('')}</span><small>${g.tenpaiReward?'テンパイ報酬獲得済み':'テンパイ到達 +2'}</small></div>
 <div class="skillbuttons"><button id="choiceBtn" ${choiceDisabled?'disabled':''}><strong>選択ツモ <small>気2</small></strong><span>次の4枚から選択</span></button>
 <button id="pullBtn" class="${fin?'finish':''}" ${pullDisabled?'disabled':''}><strong>${fin?'決め牌':'引き寄せ'} <small>気${pc}</small></strong><span>${fin?(pi.list.length?'和了牌あり':'和了牌なし'):pi?.list.length?pi.list.length+'種の有効牌あり':'手が進む牌を引く'}</span></button>
 <button id="exBtn" ${disabled(COST.exchange,p.riichi||g.skillSpent||win)?'disabled':''}><strong>まとめて交換 <small>気3</small></strong><span>手牌を最大3枚交換</span></button>
 <button id="senseBtn" ${disabled(COST.sense,p.riichi||g.danger||win)?'disabled':''}><strong>危険察知 <small>気2</small></strong><span>放銃する牌を警告</span></button></div>
 <div class="skillhelp">${!ready?'自分のツモ番で発動できます':win?'和了できます！ ツモを選択':g.skillSpent?'このツモで交換系の技を使用済み':fin&&pi.list.length&&g.ki>=pc?'決め牌を引けるチャンス！':p.riichi?'リーチ後も決め牌が使えます':g.ki<2?'打牌で気をためよう':'必要な気をため、技を選択。早く手を進めたいなら引き寄せがおすすめ。'}</div></div>`
 }
 if(us&&!g.pick&&g.selected!==null)actions.unshift(`<button class="primary" id="confirmDiscard">${g.riichiMode?'リーチ':'打牌'}：${M.name(p.hand[g.selected])}</button>`);
 if(g.pick)actions=[`<button id="exGo" class="win" ${g.pick.length?'':'disabled'}>${g.pick.length}枚を交換</button>`,'<button id="exNo">やめる</button>'];
 let canDiscard=us;
 app.innerHTML=header()+`<main class="game"><div class="scorestrip" style="--n:${g.n}">${g.players.map((q,i)=>`<div class="scorecard ${g.turn===i&&!['result','end'].includes(g.phase)?'active':''}">${i?art(chars[q.cid],false,'avatar'):'<div class="avatar player-avatar">雀</div>'}<div><div class="who"><span class="seat">${['東','南','西','北'][seat(i)-27]}</span>${q.name}${q.riichi?'<span class="riichi-label">立直</span>':''}</div><b>${q.points.toLocaleString()}</b></div></div>`).join('')}</div>
 <div class="tablewrap"><section class="table"><div class="roundbar"><div><span class="roundbadge">東${g.round+1}局</span>　<small>${g.honba}本場　供託${g.sticks}</small></div><div class="dora">ドラ表示 ${g.indicators.map(t=>tile(t)).join('')}</div><small>山 ${g.wall.length} 枚</small></div>
 <div><div class="rivers" style="--r:${g.n===2?2:2}">${g.players.map((q,i)=>`<div class="river"><div class="river-title"><span>${i===0?'あなた':q.name} の捨牌</span><span>${q.river.length}枚</span></div><div class="tiles">${q.river.map(r=>tile(r.t,(r.called?'called ':'')+(g.last?.r===r?'last ':'')+(r.riichi?'riichi-tile':''))).join('')||'<span class="muted tiny">—</span>'}</div>${i?meldMarkup(q):''}</div>`).join('')}</div><div class="center"><div class="status" aria-live="polite">${g.status}</div></div></div>
 <div class="handarea"><div class="handlabel"><span>手牌　${p.hand.length}枚 ${g.riichiMode?' · リーチする捨牌を選択':''}</span><span>${p.riichi?'リーチ中':st===-1?'和了形':st===0?'テンパイ':st===null?'':st+'シャンテン'}</span></div>${meldMarkup(p)}<div class="hand">${p.hand.map((t,i)=>tile(t,(drawn&&i===p.hand.length-1?'draw ':'')+((callTip.includes(t)||g.hint&&hint?.i===i||g.riichiMode&&rr.includes(i))?'hint ':'')+(g.pick?.includes(i)||g.selected===i?'picked ':'')+(g.danger?.includes(t)?'danger-tile':''),i,!canDiscard||g.riichiMode&&!rr.includes(i)||p.riichi&&i!==p.hand.length-1)).join('')}</div>${callcards}<div class="actionbar" ${callcards?'hidden':''}>${actions.join('')||'<span class="muted tiny">対局進行中</span>'}</div>${riichibar}${skills}</div></section>
 <aside class="side"><div class="side-art">${art(c)}<div class="speech"><b>${c.name}</b>「${g.result?.draw?'次も頑張ろうね。':g.result?.i===0?c.lose:g.result?.i>0?c.win:opponent.riichi?c.ready:g.phase==='ai'?c.thinking:g.history.length===1?c.intro:c.line}」</div></div><section class="panel"><h3>手牌ガイド</h3><div class="guide">${st===null?'対局を進めましょう。':st===-1?'和了形です。役を確認しましょう。':st===0?'テンパイ目前・待ち牌候補':st+'シャンテン'}${w.length?`<div class="tiles">${w.map(t=>tile(t)).join('')}</div>`:''}${g.hint&&hint?`<div class="tiny accent">おすすめ：${M.name(hint.t)} を切る</div>`:''}${prefs.callHint&&p.melds.some(m=>m.open)&&!g.result?(y=>`<div class="tiny">${y.sure.length?'成立：'+y.sure.join('・')+'<br>':''}${y.may.length?'狙える：'+y.may.join('・'):y.sure.length?'':'役の見通しがありません'}</div>`)(yakuOutlook(p.hand,p.melds)):''}</div></section><section class="panel"><h3>対局ログ</h3><div class="log">${g.history.map(x=>'<div>'+x+'</div>').join('')}</div></section><div class="utility"><button id="stats">戦績</button><button id="cycleTiles">牌表示切替</button><button id="toggleHint">${g.hint?'ヒント非表示':'ヒント表示'}</button></div></aside></div></main>`;
 bindHeader();for(const b of app.querySelectorAll('[data-tile]'))b.onclick=()=>{let i=+b.dataset.tile;selectDiscard(i)};
 for(const b of app.querySelectorAll('[data-toggle]'))b.onclick=()=>setPref(b.dataset.toggle,!prefs[b.dataset.toggle]);
 for(const b of app.querySelectorAll('[data-react]'))b.onclick=()=>react(+b.dataset.react);
 const binds={tsumo:()=>settle(0,null,true,p.lastDraw),riichi:()=>{g.riichiMode=true;g.selected=null;g.status='リーチする捨牌を選択';render()},cancelRiichi:()=>{g.riichiMode=false;g.selected=null;g.status='あなたの番：捨てる牌を選択';render()},nuki:()=>nuki(0),kan:()=>{let opts=ownKan();if(opts.length===1)kan(0,opts[0]);else dialog('<h2>カンする牌を選択</h2><div class="actions">'+opts.map((o,i)=>`<button data-kan="${i}">${M.name(o.t)}</button>`).join('')+'</div>',()=>modal.querySelectorAll('[data-kan]').forEach(b=>b.onclick=()=>{closeDialog();kan(0,opts[+b.dataset.kan])}))},choiceBtn:choiceDraw,pullBtn:pull,exBtn:exchange,senseBtn:sense,exGo:doExchange,exNo:()=>{g.pick=null;g.status='あなたの番：捨てる牌を選択';render()},hintBtn:()=>{g.hint=!g.hint;render()},toggleHint:()=>{g.hint=!g.hint;render()},stats:showStats,confirmDiscard:()=>{if(g.selected!==null)g.riichiMode?declare(0,g.selected):discard(0,g.selected)},cycleTiles:()=>{let modes=['assist','classic','text'];prefs.tileMode=modes[(modes.indexOf(prefs.tileMode)+1)%modes.length];savePrefs();setTileClass();toast('表示：'+({assist:'実牌＋数字',classic:'実牌のみ',text:'大きな文字'}[prefs.tileMode]))}};
 for(let k in binds)if($(k))$(k).onclick=binds[k];
 for(const r of app.querySelectorAll('.river .tiles'))r.scrollTop=r.scrollHeight;
}
function dialog(html,bind,closable=true){modal.onclick=null;modal.hidden=false;app.inert=true;modal.innerHTML=`<section class="dialog" role="dialog" aria-modal="true">${closable?'<button data-close class="close" aria-label="閉じる">×</button>':''}${html}</section>`;modal.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeDialog);if(bind)bind()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden&&modal.querySelector('.close'))closeDialog()});
function closeDialog(){modal.onclick=null;app.inert=false;modal.hidden=true;modal.innerHTML=''}
function showRules(){dialog(`<h2>遊び方・ルール</h2><ul class="guide-list"><li>ツモ後に手牌を1枚選んで捨てます。4面子1雀頭、七対子、国士無双などの和了形を作り、ドラ以外の役が必要です。</li><li>テンパイした門前手はリーチ可能。リーチ後はツモ切りです。「設定」で自動ツモ切り・自動和了を切り替えられます（リーチ後のカンはできません）。</li><li>ポン、チー、カン、ロンは可能な場合にボタンが表示されます。三人打ちはチーなし、萬子2〜8なし、北抜きドラあり。</li><li>アーケードでは「気」を使って必殺技を出せます。気は各局3から始まり、打牌で1、初回テンパイ到達で2たまります（最大8）。<br><b>選択ツモ（気2）</b>：山の先頭4枚から選び、向聴数を確認して交換。<br><b>引き寄せ（気4）</b>：今の手牌より向聴数が下がる牌を選んで引き寄せる。<br><b>決め牌 引き寄せ（気7・1局1回）</b>：テンパイ中、和了牌を引き寄せてツモ。リーチ後も使えます。<br>交換系の技は1ツモにつき1回。危険察知は別に使えます。<br><b>まとめて交換（気3）</b>：手牌を3枚まで山の牌と交換。<br><b>危険察知（気2）</b>：捨てるとロンされる牌がわかる。</li><li>東風戦は親が一周するまで。親和了・親テンパイ流局は連荘。二人打ちはロン・ツモとも満額。三人打ちはツモ損あり（従来）またはツモ損なし（不足分を均等加算）を選べます。二人打ち・四人打ちは25,000点、三人打ちは35,000点開始。</li><li>点数：子の満貫8,000・跳満12,000・倍満16,000・三倍満24,000・役満32,000点。親は1.5倍。13翻以上は数え役満、役満の複合は加算、切り上げ満貫はなし。ロンが重なったときは、捨てた人から近い1人だけの和了です。</li><li>和了すると1回、パネルマッチに挑戦できます。標準は${PANEL.normal.pairs}組を${PANEL.normal.limit}手以内でピース${PANEL.normal.pieces}個、チャレンジは${PANEL.hard.pairs}組を${PANEL.hard.limit}手以内でピース${PANEL.hard.pieces}個。満貫以上の和了なら成功時に+1個。ピース${PIECES_NEEDED}個で1枚解放します（全${COLLECTION_TOTAL}枚。イラスト・写真から選べます）。どの画像も対戦相手に関係なく選べます。戦績と解放状況はこの端末に保存します。タイトル画面の「セーブ引き継ぎ」からバックアップ・復元できます。</li></ul><p class="muted tiny">初期版：赤ドラ、途中流局、複数ロン、細かな特殊役・競技ルールの一部は未実装です。CPUは鳴きなしで打ちます。</p><div class="actions"><button class="primary" data-close>閉じる</button></div>`)}
function showStats(){dialog(`<h2>あなたの戦績</h2><div class="result-grid"><span>対局数</span><span>${saved.games}</span><span>優勝</span><span>${saved.wins}</span><span>最大和了点</span><span>${saved.best.toLocaleString()}</span><span>和了回数</span><span>${saved.handWins}</span><span>必殺技発動</span><span>${saved.skills}</span><span>解放した画像</span><span>${totalUnlocked()} / ${COLLECTION_TOTAL}</span></div><div class="actions"><button data-close>閉じる</button></div>`)}
let galleryKind='collection',galleryAlbum=0,rewardKind='collection',rewardAlbum=0,rewardChallenge=false;
function showGallery(kind){
 if(['event','resort','collection','photo','photo2'].includes(kind))galleryKind=kind;
 const set=SETS[galleryKind];if(set&&galleryAlbum>=set.albums.length)galleryAlbum=0;
 const items=set?set.items.map((c,idx)=>({idx,kind:galleryKind})).filter(o=>set.items[o.idx].album===galleryAlbum):chars.map((c,idx)=>({idx,kind:galleryKind}));
 const unlocked=rewardList(galleryKind),tab=(k,label,n,len)=>`<button data-gallery="${k}" class="${galleryKind===k?'primary':''}">${label} ${n}/${len}</button>`;
 dialog(`<h2>雀姫ギャラリー</h2><p class="muted">収集状況　<strong>${totalUnlocked()} / ${COLLECTION_TOTAL}</strong> 枚</p><div class="collection-progress"><i style="width:${100*totalUnlocked()/COLLECTION_TOTAL}%"></i></div><div class="gallerytabs five">${tab('collection','イラスト集',saved.collection.length,COLLECTION.length)}${tab('photo','リゾート写真',saved.photos.length,PHOTOS.length)}${tab('photo2','写真集',saved.photos2.length,PHOTOS2.length)}${tab('resort','雀士リゾート',saved.unlocks.length,TOTAL)}${tab('event','雀士の日常',saved.events.length,TOTAL)}</div>${set?`<div class="albumtabs ${galleryKind==='photo'?'two':galleryKind==='photo2'?'many':''}">${set.albums.map((a,i)=>`<button class="${i===galleryAlbum?'active':''}" data-album="${i}"><b>${a.name}</b><small>${albumCount(galleryKind,i)}/${a.titles.length}</small></button>`).join('')}</div>`:''}<div class="gallery-grid collection-grid">${items.map(o=>{let open=unlocked.includes(o.idx);return `<div class="gallery-card ${open?'':'locked'}"><div class="lock-wrap" ${open?`data-viewphoto="${o.idx}"`:''}>${rewardArt(o)}${open?'':'<b>未解放</b>'}</div><p>${rewardTitle(o)}</p>${open?`<button data-viewphoto="${o.idx}">大きく見る</button>`:`<small class="locked-note">${pieceMark(pieceCount(o))}<br>ピース${PIECES_NEEDED}個で解放</small>`}</div>`}).join('')}</div><div class="actions"><button data-close>閉じる</button></div>`,()=>{
 modal.querySelectorAll('[data-gallery]').forEach(b=>b.onclick=()=>{if(b.dataset.gallery!==galleryKind)galleryAlbum=0;showGallery(b.dataset.gallery)});
 modal.querySelectorAll('[data-album]').forEach(b=>b.onclick=()=>{galleryAlbum=+b.dataset.album;showGallery()});
 modal.querySelectorAll('[data-viewphoto]').forEach(b=>b.onclick=()=>openViewer({kind:galleryKind,idx:+b.dataset.viewphoto}));
 })
}
// 全画面ビューア：横長の画像は縦画面で自動的に90度回し、画面いっぱいに表示する。
let viewer=null;
function openViewer(o){
 let set=SETS[o.kind],items=rewardList(o.kind).filter(i=>!set||set.items[i].album===set.items[o.idx].album).sort((a,b)=>a-b);
 if(!items.includes(o.idx))return;
 const el=$('viewer');el.hidden=false;el.classList.remove('bare');modal.inert=true;
 el.innerHTML=`<div class="v-stage"></div><div class="v-top"><b></b><span></span><button data-v="rotate">⟳ 向き</button>${document.documentElement.requestFullscreen?'<button data-v="full">⛶ 全画面</button>':''}<button data-v="close" aria-label="閉じる">×</button></div><button class="v-prev" data-v="prev" aria-label="前へ">‹</button><button class="v-next" data-v="next" aria-label="次へ">›</button>`;
 viewer={kind:o.kind,items,pos:items.indexOf(o.idx),w:1,h:1,z:1,x:0,y:0,flip:false,pt:new Map(),tap:0,moved:false};
 el.querySelectorAll('[data-v]').forEach(b=>b.onclick=e=>{e.stopPropagation();viewerUi();const k=b.dataset.v;if(k==='close')closeViewer();else if(k==='prev')viewerGo(-1);else if(k==='next')viewerGo(1);else if(k==='rotate'){viewer.flip=!viewer.flip;viewer.z=1;viewer.x=viewer.y=0;viewerLayout()}else if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{})});
 try{history.pushState({janki:'viewer'},'')}catch{}
 viewerLoad();viewerUi();
}
let viewerUiTimer;
function viewerUi(){clearTimeout(viewerUiTimer);const el=$('viewer');el.classList.remove('bare');viewerUiTimer=setTimeout(()=>{if(viewer)el.classList.add('bare')},2800)}
function closeViewer(fromBack=false){if(!viewer)return;clearTimeout(viewerUiTimer);viewer=null;$('viewer').hidden=true;$('viewer').innerHTML='';modal.inert=false;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});if(!fromBack&&history.state?.janki==='viewer')history.back()}
function viewerGo(d){let v=viewer,p=v.pos+d;if(p<0||p>=v.items.length)return;v.pos=p;v.flip=false;v.z=1;v.x=v.y=0;viewerLoad()}
function viewerLoad(){
 let v=viewer,el=$('viewer'),o={kind:v.kind,idx:v.items[v.pos]},stage=el.querySelector('.v-stage');
 el.querySelector('.v-top b').textContent=rewardTitle(o);el.querySelector('.v-top span').textContent=`${v.pos+1} / ${v.items.length}`;
 el.querySelector('.v-prev').disabled=v.pos===0;el.querySelector('.v-next').disabled=v.pos===v.items.length-1;
 if(isPhoto(o.kind)){stage.innerHTML='';let img=new Image();img.className='v-img';img.alt=rewardTitle(o);img.draggable=false;img.onload=()=>{if(viewer===v&&v.items[v.pos]===o.idx){v.w=img.naturalWidth;v.h=img.naturalHeight;stage.replaceChildren(img);viewerLayout()}};img.src=photoSrc(o.kind,o.idx)}
 else{stage.innerHTML=rewardArt(o,'v-img');v.w=v.h=1;viewerLayout()}
}
function viewerLayout(){
 let v=viewer,img=v&&$('viewer').querySelector('.v-img');if(!img)return;
 const W=innerWidth,H=innerHeight,wide=v.w/v.h>1.1,tall=v.h/v.w>1.1,auto=W<H&&wide&&matchMedia('(pointer:coarse)').matches;
 v.rot=(auto!==v.flip)?90:0;const s=v.rot?Math.min(W/v.h,H/v.w):Math.min(W/v.w,H/v.h),w=v.w*s,h=v.h*s,vw=(v.rot?h:w)*v.z,vh=(v.rot?w:h)*v.z;
 const mx=Math.max(0,(vw-W)/2),my=Math.max(0,(vh-H)/2);v.x=Math.max(-mx,Math.min(mx,v.x));v.y=Math.max(-my,Math.min(my,v.y));
 img.style.width=w+'px';img.style.height=h+'px';img.style.transform=`translate(-50%,-50%) translate(${v.x}px,${v.y}px) rotate(${v.rot}deg) scale(${v.z})`;
}
function viewerZoom(z,cx,cy){let v=viewer,old=v.z;v.z=Math.max(1,Math.min(5,z));const k=v.z/old,ox=cx-innerWidth/2,oy=cy-innerHeight/2;v.x=ox-(ox-v.x)*k;v.y=oy-(oy-v.y)*k;viewerLayout()}
{const el=$('viewer');
 el.addEventListener('pointerdown',e=>{if(!viewer||e.target.closest('button'))return;let v=viewer;v.pt.set(e.pointerId,{x:e.clientX,y:e.clientY});try{el.setPointerCapture(e.pointerId)}catch{}if(v.pt.size===1){v.sx=e.clientX;v.sy=e.clientY;v.moved=false}else v.moved=true});
 el.addEventListener('pointermove',e=>{let v=viewer,p=v?.pt.get(e.pointerId);if(v&&!p&&e.pointerType==='mouse')viewerUi();if(!p)return;const a=[...v.pt.values()],dist=()=>Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
  if(a.length===2){const d0=dist(),mx0=(a[0].x+a[1].x)/2,my0=(a[0].y+a[1].y)/2;p.x=e.clientX;p.y=e.clientY;const mx=(a[0].x+a[1].x)/2,my=(a[0].y+a[1].y)/2;v.x+=mx-mx0;v.y+=my-my0;if(d0>5)viewerZoom(v.z*dist()/d0,mx,my)}
  else{if(v.z>1){v.x+=e.clientX-p.x;v.y+=e.clientY-p.y;viewerLayout()}p.x=e.clientX;p.y=e.clientY;if(Math.hypot(p.x-v.sx,p.y-v.sy)>10)v.moved=true}});
 const up=e=>{let v=viewer;if(!v?.pt.has(e.pointerId))return;v.pt.delete(e.pointerId);if(v.pt.size||e.type==='pointercancel')return;const dx=e.clientX-v.sx,dy=e.clientY-v.sy;
  if(!v.moved){const now=performance.now();if(now-v.tap<300){clearTimeout(v.tapTimer);v.tap=0;if(v.z>1){v.z=1;v.x=v.y=0;viewerLayout()}else viewerZoom(2.5,e.clientX,e.clientY)}else{v.tap=now;v.tapTimer=setTimeout(()=>{if(viewer!==v)return;if(el.classList.contains('bare'))viewerUi();else{clearTimeout(viewerUiTimer);el.classList.add('bare')}},300)}return}
  if(v.z===1){if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))viewerGo(dx<0?1:-1);else if(v.rot&&Math.abs(dy)>50)viewerGo(dy<0?1:-1)}};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 el.addEventListener('wheel',e=>{if(!viewer)return;e.preventDefault();viewerZoom(viewer.z*(e.deltaY<0?1.2:1/1.2),e.clientX,e.clientY)},{passive:false});
 addEventListener('popstate',()=>closeViewer(true));
 addEventListener('resize',()=>{if(viewer)viewerLayout();applyLayout()});
 document.addEventListener('keydown',e=>{if(!viewer)return;e.stopImmediatePropagation();if(e.key==='Escape')closeViewer();else if(e.key==='ArrowLeft')viewerGo(-1);else if(e.key==='ArrowRight')viewerGo(1)},true)}
function memoryStart(kind){
 if(!game||!game.result||game.result.bonusUsed)return;
 if(['collection','photo','photo2','character'].includes(kind)){if(kind!==rewardKind)rewardAlbum=0;rewardKind=kind}
 const locked=k=>SETS[k].items.map((c,idx)=>({idx,kind:k})).filter(o=>!rewardList(k).includes(o.idx));
 const character=[];for(let idx=0;idx<TOTAL;idx++)for(let k of ['resort','event'])if(!rewardList(k).includes(idx))character.push({idx,kind:k});
 const pool={collection:locked('collection'),photo:locked('photo'),photo2:locked('photo2'),character};
 if(!pool[rewardKind].length){rewardKind=Object.keys(pool).find(k=>pool[k].length);if(!rewardKind){rewardKind='collection';toast('全画像解放済み！');return}}
 const set=SETS[rewardKind];if(set&&!pool[rewardKind].some(o=>set.items[o.idx].album===rewardAlbum))rewardAlbum=set.items[pool[rewardKind][0].idx].album;
 const choices=set?pool[rewardKind].filter(o=>set.items[o.idx].album===rewardAlbum):character;
 dialog(`<h2>和了ボーナス</h2><p>手数内に全部そろえると、選んだ画像のピースを獲得。ピース${PIECES_NEEDED}個で解放です。挑戦は1回の和了につき1回。</p>${bigWin()?'<p class="accent">満貫以上の和了！ 成功するとピース +1</p>':''}<div class="panel-modes"><button id="easyPanel" class="${!rewardChallenge?'primary':''}"><b>標準</b><small>${PANEL.normal.pairs}組・${PANEL.normal.limit}手以内<br>ピース${PANEL.normal.pieces+(bigWin()?1:0)}個</small></button><button id="challengePanel" class="${rewardChallenge?'primary':''}"><b>チャレンジ</b><small>${PANEL.hard.pairs}組・${PANEL.hard.limit}手以内<br>ピース${PANEL.hard.pieces+(bigWin()?1:0)}個</small></button></div><div class="gallerytabs rewardtabs">${[['collection','イラスト集'],['photo','リゾート写真'],['photo2','写真集'],['character','対戦キャラ']].map(([k,label])=>`<button data-reward-kind="${k}" class="${rewardKind===k?'primary':''}" ${pool[k].length?'':'disabled'}>${label}<br>残り${pool[k].length}枚</button>`).join('')}</div>${set?`<div class="albumtabs ${rewardKind==='photo'?'two':rewardKind==='photo2'?'many':''}">${set.albums.map((a,i)=>{const n=a.titles.length-albumCount(rewardKind,i);return `<button data-reward-album="${i}" class="${i===rewardAlbum?'active':''}" ${n?'':'disabled'}><b>${a.name}</b><small>残り${n}枚</small></button>`}).join('')}</div>`:''}<div class="rewardchoices">${choices.map((o,i)=>`<button data-reward="${i}"><div class="reward-preview">${SETS[o.kind]?rewardArt(o):art(chars[o.idx])}</div><b>${rewardTitle(o)}</b><small>${o.kind==='event'?'日常イベント':o.kind==='resort'?'リゾート':set.albums[set.items[o.idx].album].name}</small>${pieceMark(pieceCount(o))}</button>`).join('')}</div><div class="actions"><button id="backBonus">結果に戻る</button></div>`,()=>{
 $('backBonus').onclick=resultDialog;$('easyPanel').onclick=()=>{rewardChallenge=false;memoryStart()};$('challengePanel').onclick=()=>{rewardChallenge=true;memoryStart()};modal.querySelectorAll('[data-reward-kind]').forEach(b=>b.onclick=()=>memoryStart(b.dataset.rewardKind));modal.querySelectorAll('[data-reward-album]').forEach(b=>b.onclick=()=>{rewardAlbum=+b.dataset.rewardAlbum;memoryStart()});
 modal.querySelectorAll('[data-reward]').forEach(b=>b.onclick=()=>{let o=choices[+b.dataset.reward],rule=PANEL[rewardChallenge?'hard':'normal'];game.result.bonusUsed=true;panelState={...o,...rule,pieces:rule.pieces+(bigWin()?1:0),deck:M.shuffle(Array.from({length:rule.pairs},(_,i)=>[i,i]).flat()),shown:[],matched:[],moves:0,busy:false};renderMemory()});
 },false)
}
function renderMemory(){
 let s=panelState,icons=['東','南','西','北','發','中','萬','筒'],left=s.limit-s.moves;
 dialog(`<h2>パネルマッチ</h2><p>同じ牌を2枚ずつ見つけよう。${s.limit}手以内に${s.pairs}組そろえるとピース${s.pieces}個獲得！</p><div class="panel-status"><span>${s.matched.length/2}/${s.pairs} 組</span><b class="${left<=3?'few':''}">残り ${left} 手</b></div><div class="memory">${s.deck.map((v,i)=>{let m=s.matched.includes(i),f=s.shown.includes(i);return `<button class="${m?'matched':f?'flipped':''}" data-card="${i}" ${m||f||s.busy?'disabled':''}>${m||f?icons[v]:'雀'}</button>`}).join('')}</div><div class="actions"><button id="skipMemory">あきらめる（ピースなし）</button></div>`,()=>{$('skipMemory').onclick=()=>{panelState=null;resultDialog()};modal.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>flip(+b.dataset.card))},false)
}
function extraReward(s){
 let all=k=>SETS[k].items.map((c,idx)=>({idx,kind:k})).filter(o=>!rewardList(k).includes(o.idx)),choices=[];
 if(SETS[s.kind]){let same=all(s.kind),items=SETS[s.kind].items;choices=same.filter(o=>items[o.idx].album===items[s.idx].album);if(!choices.length)choices=same}
 if(!choices.length){choices=Object.keys(SETS).flatMap(all);for(let idx=0;idx<TOTAL;idx++)for(let kind of ['resort','event'])if(!rewardList(kind).includes(idx))choices.push({idx,kind})}
 return choices.length?choices[Math.floor(Math.random()*choices.length)]:null;
}
// ピースを加える。必要数に届いたら解放し、余った数を返す。
function addPieces(o,n){let total=pieceCount(o)+n,key=o.kind+':'+o.idx;if(total>=PIECES_NEEDED){rewardList(o.kind).push(o.idx);delete saved.pieces[key];return total-PIECES_NEEDED}saved.pieces[key]=total;return 0}
function panelSuccess(s){
 let over=addPieces(s,s.pieces),extra=over?extraReward(s):null;if(extra)addPieces(extra,over);
 let stored=save(),n=pieceCount(s),open=n>=PIECES_NEEDED;
 dialog(`<h2>${open?(isPhoto(s.kind)?'写真解放！':'イラスト解放！'):'ピース獲得！'}</h2><p>${rewardTitle(s)}　${pieceMark(n)}</p>${open?`<div class="zoomable" id="zoomReward">${rewardArt(s,'fullart')}<small>タップで全画面</small></div>`:`<div class="lock-wrap piece-lock"><div>${rewardArt(s,'fullart')}</div><b>あと${PIECES_NEEDED-n}個で解放</b></div>`}${extra?`<p>余ったピース${over}個は「${rewardTitle(extra)}」に加えました。</p>`:''}<p class="muted">${totalUnlocked()} / ${COLLECTION_TOTAL} 枚を解放済み</p>${stored?'':'<p class="accent">端末に保存できませんでした。タイトル画面の「セーブ引き継ぎ」でバックアップを保存してください。</p>'}<div class="actions"><button id="backResult" class="primary">対局結果へ</button></div>`,()=>{if($('zoomReward'))$('zoomReward').onclick=()=>openViewer(s);$('backResult').onclick=resultDialog},false);
}
function panelFail(s){dialog(`<h2>手数切れ…</h2><p>${s.matched.length/2}/${s.pairs} 組までそろいました。今までのピースは減りません。次の和了でまた挑戦できます。</p><p>${rewardTitle(s)}　${pieceMark(pieceCount(s))}</p><div class="actions"><button id="backResult" class="primary">対局結果へ</button></div>`,()=>{$('backResult').onclick=resultDialog},false)}
function flip(i){let s=panelState;if(!s||s.busy||s.matched.includes(i)||s.shown.includes(i))return;s.shown.push(i);if(s.shown.length===1){renderMemory();return}s.moves++;let [a,b]=s.shown;
 if(s.deck[a]===s.deck[b]){s.matched.push(a,b);s.shown=[];if(s.matched.length===s.deck.length){panelState=null;panelSuccess(s);return}if(s.moves<s.limit){renderMemory();return}}
 s.busy=true;renderMemory();setTimeout(()=>{if(panelState!==s)return;s.shown=[];s.busy=false;if(s.moves>=s.limit){panelState=null;panelFail(s);return}renderMemory()},s.moves>=s.limit?1000:650)}
home();
