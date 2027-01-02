// 3D 장면, 인터랙션, 섹션 렌더링

(function(){
'use strict';
const canvas=document.getElementById('scene');
if(!window.THREE){canvas.insertAdjacentHTML('afterend','<p class="fallback">3D 라이브러리를 불러오지 못했습니다.</p>');return;}
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// content 파일 로드 확인
const miss=[];
if(typeof ABOUT==='undefined')miss.push('content/about.js');
if(typeof PROJECTS==='undefined')miss.push('content/projects.js');
if(typeof PUBLICATIONS==='undefined')miss.push('content/publications.js');
if(typeof EXPERIENCE==='undefined')miss.push('content/experience.js');
if(typeof CONTACT==='undefined')miss.push('content/contact.js');
if(miss.length){
  const m=document.createElement('p');
  m.style.cssText='position:fixed;left:16px;right:16px;top:16px;z-index:9;margin:0;padding:14px 16px;background:#fff;border:2px solid #D6338F;font:500 14px/1.6 sans-serif;color:#151922';
  m.textContent=miss.join(', ')+' 파일을 읽지 못했습니다. 따옴표나 쉼표가 빠지지 않았는지 확인해 주세요.';
  document.body.append(m);return;
}

/* ---------- 데이터 ---------- */
const SEGS=[
  {id:'projects',cls:'monitor',color:'#2F6BFF',score:.98,menu:true,lift:.16},
  {id:'publications',cls:'books',color:'#F2552C',score:.97,menu:true,lift:.16},
  {id:'about',cls:'person',color:'#D6338F',score:.96,menu:true,lift:.16},
  {id:'experience',cls:'briefcase',color:'#7C4DE8',score:.95,menu:true,lift:.16},
  {id:'contact',cls:'paper plane',color:'#0E9E86',score:.94,menu:true,lift:.16},
  {id:'keyboard',cls:'keyboard',color:'#1489C8',score:.95,lift:.12},
  {id:'mug',cls:'mug',color:'#B97E00',score:.93,lift:.12},
  {id:'lamp',cls:'lamp',color:'#56677D',score:.91,lift:.12},
  {id:'plant',cls:'plant',color:'#2F8F45',score:.92,lift:.12},
  {id:'desk',cls:'desk',color:'#8A6A52',score:.99,lift:0}
];
// 내용은 content/ 폴더의 파일에서 가져온다
const SECTIONS={
  about:{title:'About',lead:ABOUT.lead,items:[]},
  projects:{title:'Projects',lead:PROJECTS.lead,items:PROJECTS.items.map(p=>[p.title,p.summary,p.folder,p.kind,p.period,p.role,p.tags])},
  publications:{title:'Publications',lead:PUBLICATIONS.lead,items:PUBLICATIONS.items.map(p=>[p.title,p.authors,p.venue,p.type,p.year,p.summary,p.project])},
  experience:{title:'Experience',lead:EXPERIENCE.lead,items:[]},
  contact:{title:'Contact',lead:CONTACT.lead,items:[]}
};
const EXP=EXPERIENCE.groups;
// 프로젝트 상세 화면의 구역: [content 의 칸 이름, 제목, 비어 있을 때 보이는 안내, 종류]
const DSEC=[['problem','문제','무엇이 어려웠고 왜 풀 가치가 있었는지 두세 문장으로 씁니다.'],
  ['contributions','내 기여','직접 맡은 부분을 구분해서 씁니다. 팀 프로젝트라면 팀 인원과 내 역할을 함께 적습니다.','list'],
  ['method','방법','핵심 아이디어 두세 문장과 구조도 하나를 넣습니다.','fig'],
  ['results','결과','기준 모델과의 비교 표, 정성적 결과 그림, 실패 사례를 넣습니다.','table'],
  ['lessons','배운 점과 한계','다시 한다면 무엇을 다르게 할지 씁니다.']];
const byId={};SEGS.forEach(s=>{byId[s.id]=s;s.col=new THREE.Color(s.color);s.a=0;s.f=0;s.meshes=[];});

/* ---------- 장면 ---------- */
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(30,1,.1,200);
scene.add(new THREE.HemisphereLight(0xffffff,0xbfc6d2,.78));
const sun=new THREE.DirectionalLight(0xffffff,.8);
sun.position.set(5,10,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:30});
sun.shadow.bias=-.0005;sun.shadow.radius=4;scene.add(sun);

const CLAY=new THREE.Color(0xF3F1EC);
const root=new THREE.Group();scene.add(root);
const floor=new THREE.Mesh(new THREE.CylinderGeometry(4.4,4.4,.3,72),new THREE.MeshStandardMaterial({color:0xD5DAE2,roughness:1}));
floor.position.y=-.15;floor.receiveShadow=true;root.add(floor);

SEGS.forEach(s=>{s.group=new THREE.Group();root.add(s.group);});
function add(id,geo,x,y,z,opt){
  opt=opt||{};const s=byId[id];
  const mat=new THREE.MeshStandardMaterial({color:CLAY.clone(),roughness:.88,metalness:0,flatShading:!!opt.flat,side:opt.double?THREE.DoubleSide:THREE.FrontSide});
  const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);
  if(opt.rot)m.rotation.set(opt.rot[0],opt.rot[1],opt.rot[2]);
  m.castShadow=true;m.receiveShadow=true;m.userData.seg=s;s.group.add(m);s.meshes.push(m);return m;
}
const Box=(w,h,d)=>new THREE.BoxGeometry(w,h,d), Cyl=(a,b,h,n)=>new THREE.CylinderGeometry(a,b,h,n||32);
const T=1.38; // 책상 윗면 높이

// desk
add('desk',Box(5.4,.16,2.7),0,1.3,0);
[[-2.5,-1.15],[2.5,-1.15],[-2.5,1.15],[2.5,1.15]].forEach(p=>add('desk',Box(.14,1.22,.14),p[0],.61,p[1]));
// monitor -> Projects
add('projects',Cyl(.36,.36,.04),-.1,T+.02,-.6);
add('projects',Box(.1,.56,.1),-.1,T+.3,-.6);
add('projects',Box(1.95,1.12,.08),-.1,T+1.0,-.55);
const SY=T+1.0,SZ=-.55+.045; // 모니터 화면 면 (포커스 때 어두워지고 폴더가 뜬다)
const screenMat=new THREE.MeshBasicMaterial({color:0x10141C,transparent:true,opacity:0});
(function(){const p=new THREE.Mesh(new THREE.PlaneGeometry(1.83,1.0),screenMat);p.position.set(-.1,SY,SZ);byId.projects.group.add(p);})();
// keyboard
add('keyboard',Box(1.3,.05,.42),-.1,T+.025,.55);
// books -> Research
let by=T;const BCOL=['#B5472F','#E79A1B','#D63E7A','#F2552C'],GAP=.3;
[[1.0,.14,.72,.1],[.9,.12,.66,-.16],[.96,.16,.7,.06],[.7,.1,.54,.32]].forEach((b,k)=>{
  const m=add('publications',Box(b[0],b[1],b[2]),-1.85,by+b[1]/2,.15,{rot:[0,b[3],0]});by+=b[1];
  m.geometry.computeBoundingBox();
  Object.assign(m.userData,{k:k,x0:m.position.x,y0:m.position.y,r0:b[3],h:0,hex:BCOL[k],col:new THREE.Color(BCOL[k])});
});
byId.publications.inst=true; // 책 한 권 = 인스턴스 하나
// person -> About
(function(){
  const X=1.75,Z=-.15,L=.3,Sph=r=>new THREE.SphereGeometry(r,20,16);
  add('about',Cyl(.26,.26,.04),X,T+.02,Z);                                   // 받침
  [-.07,.07].forEach(dx=>add('about',Cyl(.058,.05,.34,14),X+dx,T+.21,Z));     // 다리
  add('about',Cyl(.135,.095,.34,22),X,T+.55,Z).scale.z=.68;                  // 몸통
  add('about',Cyl(.042,.042,.06,12),X,T+.745,Z);                             // 목
  add('about',Sph(.12),X,T+.88,Z);                                           // 머리
  [[-.165,-.14,-.99],[.165,.56,.83]].forEach(a=>{                            // 팔: [어깨 x, 방향 x, 방향 y]
    const sy=T+.69,n=Math.hypot(a[1],a[2]),dx=a[1]/n,dy=a[2]/n;
    add('about',Sph(.052),X+a[0],sy,Z);
    add('about',Cyl(.04,.036,L,12),X+a[0]+dx*L/2,sy+dy*L/2,Z,{rot:[0,0,Math.atan2(-dx,dy)]});
    add('about',Sph(.046),X+a[0]+dx*L,sy+dy*L,Z);
  });
})();
// paper plane -> Contact
(function(){
  const N=[.55,0,0],C=[-.45,0,0],L=[-.45,.06,.38],R=[-.45,.06,-.38],K=[-.45,-.2,0];
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute([].concat(N,C,L, N,R,C, N,K,C),3));
  g.computeVertexNormals();
  const m=add('contact',g,1.55,T+1.85,.25,{flat:true,double:true,rot:[.1,.55,.18]});m.scale.setScalar(1.35);
})();
// briefcase -> Experience (바닥, 책상 오른쪽 앞)
add('experience',Box(.95,.62,.28),3.3,.31,1.0,{rot:[0,.45,0]});
add('experience',Box(.99,.1,.32),3.3,.5,1.0,{rot:[0,.45,0]});
add('experience',new THREE.TorusGeometry(.13,.028,10,24,Math.PI),3.3,.62,1.0,{rot:[0,.45,0]});
// mug
add('mug',Cyl(.16,.14,.32,28),1.2,T+.16,.65);
add('mug',new THREE.TorusGeometry(.1,.03,10,24),1.37,T+.16,.65);
// lamp
add('lamp',Cyl(.24,.24,.05),-2.2,T+.025,-.9);
add('lamp',Cyl(.03,.03,.95,12),-2.05,T+.48,-.9,{rot:[0,0,-.32]});
add('lamp',new THREE.ConeGeometry(.24,.32,28,1,true),-1.82,T+.93,-.9,{rot:[0,0,-.95],double:true});
// plant
add('plant',Cyl(.2,.15,.3,24),2.25,T+.15,-.9);
[[0,.5,0,.24],[-.16,.42,.08,.17],[.15,.4,-.06,.18],[.02,.72,.03,.15]].forEach(p=>
  add('plant',new THREE.IcosahedronGeometry(p[3],0),2.25+p[0],T+p[1],-.9+p[2],{flat:true}));

// 각 영역의 3D 박스 (2D 바운딩 박스 투영용)
root.updateMatrixWorld(true);
SEGS.forEach(s=>{
  const b=new THREE.Box3().setFromObject(s.group);s.center=b.getCenter(new THREE.Vector3());s.corners=[];
  for(let i=0;i<8;i++)s.corners.push(new THREE.Vector3(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z));
});

/* ---------- 상태 ---------- */
let hoverId=null,openId=null,stickyId=null,focusId=null,hoverInst=-1;
const activeId=()=>hoverId||stickyId||focusId||openId;
const tokens={};document.querySelectorAll('[data-seg]').forEach(el=>tokens[el.dataset.seg]=el);
function syncTokens(){const a=activeId();for(const id in tokens)tokens[id].classList.toggle('on',id===a);}
function setHover(id){if(hoverId!==id){hoverId=id;syncTokens();}}

const page=document.getElementById('page'),wipe=document.getElementById('wipe'),ui=document.querySelector('.ui'),
      doc=document.getElementById('doc'),bar=page.querySelector('.bar'),
      scroller=document.getElementById('scroller'),hero=document.getElementById('hero');
const ORDER=['about','projects','publications','experience','contact'],secEl={};
let timer=0,cx=innerWidth/2,cy=innerHeight/2,cur=null,spyQ=false;
/* Projects: 카드 목록과 상세 화면 */
// 주소가 있으면 링크, 없으면 그냥 글자
function mkLink(label,url,cls){
  const a=el(url?'a':'span',cls,label);
  if(url){a.href=url;if(!/^mailto:/.test(url)){a.target='_blank';a.rel='noopener';}}
  return a;
}
// 그림 경로가 있으면 그 그림, 없으면 임시 그래픽
// full: 자르지 않고 그림 비율 그대로 (상세 화면용)
function thumb(cap,src,full){
  const t=el('span','thumb'+(src&&full?' full':''));
  if(src){const im=el('img');im.src=src;im.alt=cap;im.loading='lazy';t.append(im);}
  else t.append(el('span','b1'),el('span','b2'),el('span','b3'),el('span','cap',cap));
  return t;
}
// content/contact.js 에 적힌 연락처 중 값이 있는 것만: [이름, 보여줄 글자, 동작 표시, 주소]
function contacts(){
  const C=CONTACT,short=u=>u.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'');
  return [['CV',C.cv&&'PDF 내려받기','↓',C.cv],['Email',C.email,'copy',C.email&&'mailto:'+C.email],
    ['GitHub',C.github&&short(C.github),'↗',C.github],['Google Scholar',C.scholar&&'프로필 보기','↗',C.scholar],
    ['LinkedIn',C.linkedin&&short(C.linkedin),'↗',C.linkedin]].filter(c=>c[1]);
}
function kindRow(it){const r=el('span','row');r.append(el('span','kind '+it[3].toLowerCase(),it[3]),el('span','per',it[4]));return r;}
function projectCards(sec){
  const wrap=el('div','cards');
  sec.items.forEach((it,n)=>{
    const c=el('button','card'+(n===0?' feat':'')),tx=el('span','tx'),tg=el('span','tags');
    c.type='button';c.dataset.item=n;
    it[6].forEach(t=>tg.append(el('span',null,t)));
    tx.append(kindRow(it),el('b',null,it[0]),el('span','sum',it[1]),el('span','role',it[5]),tg,el('span','go','자세히 보기 →'));
    c.append(thumb('대표 이미지 · 16:9',PROJECTS.items[n].image),tx);c.addEventListener('click',()=>openDetail(n));wrap.append(c);});
  return wrap;
}
/* About: 사진, 소개, 학력, 관심 분야, 기술 */
function aboutBlock(){
  const frag=document.createDocumentFragment(),ab=el('div','ab'),ph=el('div','ph'),bio=el('div','bio'),lks=el('div','lks'),
        g=el('div','ab3'),ed=el('div'),ri=el('div'),sk=el('div'),tg=el('div','tags'),dl=el('dl','sk');
  if(ABOUT.photo){const im=el('img');im.src=ABOUT.photo;im.alt='Da-Hee Kim';ph.append(im,el('span','pbx'));}
  else ph.append(el('span','bd'),el('span','hd'),el('span','pbx'),el('span','cap','사진 자리 · 4:5'));
  ABOUT.bio.filter(Boolean).forEach(t=>bio.append(el('p',null,t)));
  contacts().filter(c=>c[0]!=='LinkedIn').forEach(c=>lks.append(mkLink(c[0]==='CV'?'CV (PDF) ↓':c[0],c[3])));
  bio.append(lks);ab.append(ph,bio);
  ed.append(el('h3',null,'Education'));
  ABOUT.education.forEach(e=>{
    const d=el('div','ed');d.append(el('b',null,e.degree),el('span',null,[e.school,e.period].filter(Boolean).join(' · ')));
    if(e.advisor)d.append(el('span',null,e.advisor));ed.append(d);});
  ri.append(el('h3',null,'Research Interests'));
  ABOUT.interests.forEach(t=>tg.append(el('span',null,t)));ri.append(tg);
  sk.append(el('h3',null,'Skills'));
  [['주로 쓰는 것',ABOUT.skills.main],['써본 것',ABOUT.skills.also]].filter(x=>x[1]).forEach(x=>dl.append(el('dt',null,x[0]),el('dd',null,x[1])));sk.append(dl);
  g.append(ed,ri,sk);frag.append(ab,g);return frag;
}
/* Contact: 한 줄 문장(lead), 이메일과 복사 버튼, 링크 */
function contactBlock(){
  const grid=el('div','cl'),list=contacts();
  grid.style.setProperty('--n',list.length);
  list.forEach(c=>{
    const copy=c[2]==='copy',box=el(copy?'div':'a','cr'),top=el('div','top'),btm=el('div','btm'),val=el('span','val',c[1]);
    top.append(el('span','lb',c[0]));btm.append(val);
    if(copy){
      const btn=el('button','rel','주소 복사');btn.type='button';val.classList.add('addr');
      btn.addEventListener('click',()=>{
        const done=ok=>{btn.textContent=ok?'복사됨 ✓':'직접 선택해 복사';if(ok)flyPlane(btn);setTimeout(()=>{btn.textContent='주소 복사';},2200);};
        try{navigator.clipboard.writeText(val.textContent).then(()=>done(true),()=>done(false));}catch(e){done(false);}
      });
      btm.append(btn);
    }else{box.href=c[3];box.target='_blank';box.rel='noopener';top.append(el('span','act',c[2]));}
    box.append(top,btm);grid.append(box);});
  return grid;
}
// 복사하면 종이비행기가 날아간다 (메인 화면의 Contact 물체)
function flyPlane(from){
  if(reduce)return;
  const r=from.getBoundingClientRect(),f=el('span','fly');
  f.innerHTML='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M2 11 22 3l-7 18-3.5-7.5L2 11Z" fill="currentColor"/></svg>';
  f.style.left=(r.right+6)+'px';f.style.top=(r.top-6)+'px';document.body.append(f);
  f.animate([{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:'translate(30vw,-18vh) rotate(-12deg)',opacity:1,offset:.6},
    {transform:'translate(70vw,-46vh) rotate(-20deg)',opacity:0}],{duration:1100,easing:'cubic-bezier(.3,.1,.3,1)'}).onfinish=()=>f.remove();
}
/* Experience: 구역별 목록. 수상 항목은 펼쳐서 과정을 본다 */
function expList(){
  const frag=document.createDocumentFragment();
  EXP.forEach(g=>{
    const grp=el('div','xg'),list=el('div','xl');grp.append(el('h3',null,g.g),list);
    g.items.forEach(it=>{
      const body=el('span','xb');body.append(el('b',null,it.t),el('span','xo',it.o));
      if(it.d)body.append(el('span','xd',it.d));
      if(it.proj!=null){const r=el('button','rel','관련 프로젝트 →');r.type='button';r.addEventListener('click',()=>openDetail(it.proj));body.append(r);}
      if(it.sub){const s=el('span','xsub');s.append(el('span','xtag',it.sub.tag),el('b',null,it.sub.t),el('span','xo',it.sub.o),el('span','xd',it.sub.d));body.append(s);}
      let w;
      if(it.more){
        w=el('details','xw');const sm=el('summary','xi'),dl=el('dl','xm');
        body.append(el('span','xt'));sm.append(el('span','xp',it.per),body);
        it.more.forEach(m=>{const dd=el('dd',null,m[1]);
          if(m[2]){const st=el('span','steps');m[2].forEach((x,i)=>{if(i)st.append(el('span','ar','→'));st.append(el('span',null,x));});dd.append(st);}
          dl.append(el('dt',null,m[0]),dd);});
        w.append(sm,dl);
      }else{w=el('div','xw');const row=el('div','xi');row.append(el('span','xp',it.per),body);w.append(row);}
      list.append(w);});
    frag.append(grp);});
  return frag;
}
/* Publications: 논문 목록. 번호 색은 3D 장면의 책 색과 같다 */
function pubList(sec){
  const ME=new RegExp('('+[].concat(PUBLICATIONS.me).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')'),frag=document.createDocumentFragment(),ul=el('ul'),ms=byId.publications.meshes,cnt={};
  sec.items.forEach((it,n)=>{
    cnt[it[3]]=(cnt[it[3]]||0)+1;
    const li=el('li','pub'+(n===0?' feat':'')),idx=el('i',null,String(n+1).padStart(2,'0')),pb=el('div','pb'),
          au=el('span','au'),links=el('span','plinks'),rel=el('button','rel','관련 프로젝트 →'),m=ms[ms.length-1-n];
    li.dataset.item=n;if(m)idx.style.color=m.userData.hex;
    it[1].split(ME).forEach((part,k)=>{au.append(k%2?el('u','me',part):part);}); // 홀수 번째 조각이 내 이름
    rel.type='button';rel.addEventListener('click',()=>openDetail(it[6]));
    const L=PUBLICATIONS.items[n].links||{};
    [['PDF',L.pdf],['Code',L.code],['BibTeX',L.bibtex]].filter(x=>x[1]).forEach(x=>links.append(mkLink(x[0]+' ↗',x[1])));
    if(it[6]!=null&&PROJECTS.items[it[6]])links.append(rel);
    pb.append(el('b',null,it[0]),au,el('span','ve',it[2]),el('span','tl',it[5]),links);
    li.append(idx,pb,el('span','ptype'+(n===0?' fill':''),it[3]));ul.append(li);});
  frag.append(el('p','counts',Object.keys(cnt).map(k=>k+' '+cnt[k]).join(' · ')),ul);
  return frag;
}
function openDetail(n){
  const it=SECTIONS.projects.items[n],P=PROJECTS.items[n],D=P.detail||{},L=P.links||{},
        detail=document.getElementById('detail'),body=document.getElementById('dBody');
  body.textContent='';
  const head=el('header','dhead'),h=el('h2',null,it[0]),facts=el('dl','facts'),
        ls=[['Code',L.code],['Demo',L.demo],['Paper',L.paper]].filter(x=>x[1]);h.id='dTitle';
  [['역할',it[5]],['기간',it[4]],['키워드',it[6].join(', ')]].forEach(f=>{const d=el('div');d.append(el('dt',null,f[0]),el('dd',null,f[1]));facts.append(d);});
  if(ls.length){const d=el('div'),dd=el('dd');ls.forEach(x=>dd.append(mkLink(x[0]+' ↗',x[1])));d.append(el('dt',null,'링크'),dd);facts.append(d);}
  head.append(kindRow(it),h,el('p','lead',it[1]),facts);
  body.append(head,thumb('대표 이미지 또는 데모 GIF',P.image,true));
  DSEC.forEach(d=>{
    const val=D[d[0]],s=el('section','dsec');s.append(el('h3',null,d[1]));
    if(d[3]==='list'){
      const arr=(val||[]).filter(Boolean);
      if(arr.length){const ul=el('ul','filled');arr.forEach(t=>ul.append(el('li',null,t)));s.append(ul);}
      else s.append(el('p',null,d[2]));
    }else s.append(el('p',val?'filled':null,val||d[2])); // 비어 있으면 안내 문구
    if(d[3]==='fig'&&(D.methodImage||!val))s.append(thumb('구조도 자리',D.methodImage,true));
    if(d[3]==='table'){
      const tb=D.table;
      if(tb&&tb.rows&&tb.rows.length){const t=el('table','res'),all=[tb.head||[]].concat(tb.rows);
        all.forEach((r,i)=>{const tr=el('tr',i===all.length-1?'best':null);r.forEach(c=>tr.append(el(i?'td':'th',null,c)));t.append(tr);});s.append(t);}
      if(D.resultImage||!val)s.append(thumb('정성적 결과 자리',D.resultImage,true));
    }
    body.append(s);});
  detail.classList.add('show');detail.scrollTop=0;scroller.inert=true;document.getElementById('dClose').focus();
}
function closeDetail(){document.getElementById('detail').classList.remove('show');scroller.inert=false;}
document.getElementById('dClose').addEventListener('click',closeDetail);
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
// 메인 화면 아래로 다섯 섹션이 이어진다
ORDER.forEach(id=>{
  const sec=SECTIONS[id],s=el('section','sec');s.style.setProperty('--c',byId[id].color);
  s.append(el('span','tag','"'+id+'" → '+byId[id].cls),el('h2',null,sec.title),el('p','lead',sec.lead));
  if(id==='projects')s.append(projectCards(sec));
  else if(id==='about')s.append(aboutBlock());
  else if(id==='publications')s.append(pubList(sec));
  else if(id==='experience')s.append(expList());
  else if(id==='contact')s.append(contactBlock());
  else{const ul=el('ul');
    sec.items.forEach((it,n)=>{const li=el('li');li.dataset.item=n;li.append(el('i',null,String(n+1).padStart(2,'0')),el('b',null,it[0]),el('span',null,it[1]));ul.append(li);});
    s.append(ul);}
  doc.append(s);secEl[id]=s;
});
doc.append(el('p','sample','예시 내용 · 실제 프로젝트와 논문으로 바꿔 넣으세요'));
page.style.setProperty('--c',byId.about.color);
const below=()=>scroller.scrollTop>hero.offsetHeight*.5;
const topOf=e=>e.getBoundingClientRect().top-scroller.getBoundingClientRect().top+scroller.scrollTop;
function setCurrent(id){
  if(cur===id)return;cur=id;
  if(id)page.style.setProperty('--c',byId[id].color);
  page.querySelectorAll('[data-go]').forEach(b=>{b.dataset.go===id?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');});
  try{history.replaceState(null,'','#'+(id||'home'));}catch(e){}
}
function spy(){
  if(focusId&&scroller.scrollTop>hero.offsetHeight*.35)unfocus();
  if(!below()){setCurrent(null);return;}
  let id=ORDER[0];
  ORDER.forEach(k=>{if(secEl[k].getBoundingClientRect().top<=innerHeight*.35)id=k;});
  if(scroller.scrollTop+scroller.clientHeight>=scroller.scrollHeight-4)id=ORDER[ORDER.length-1]; // 맨 아래면 마지막 섹션
  setCurrent(id);
}
scroller.addEventListener('scroll',()=>{if(!spyQ){spyQ=true;requestAnimationFrame(()=>{spyQ=false;spy();});}},{passive:true});
function goTo(id,smooth){scroller.scrollTo({top:Math.max(0,topOf(secEl[id])-bar.offsetHeight+1),behavior:smooth&&!reduce?'smooth':'auto'});}
function goHome(){clearTimeout(timer);openId=null;wipe.className='wipe';syncTokens();scroller.scrollTo({top:0,behavior:reduce?'auto':'smooth'});}
function clearFocus(){focusId=null;hoverInst=-1;hud.classList.remove('show');ui.classList.remove('away');}
// 포커스: 물체로 다가가 그 안의 항목(인스턴스)을 보여준다
function focus(id){
  if(below())return;
  if(scroller.scrollTop>0)scroller.scrollTo({top:0,behavior:reduce?'auto':'smooth'});
  focusId=id;stickyId=null;hoverId=null;hoverInst=-1;syncTokens();
  ui.classList.add('away');ui.inert=true;
  hudInfo.textContent='"'+id+'" → '+byId[id].cls+' · '+SECTIONS[id].items.length+' instances';
  hud.classList.add('show');
}
function unfocus(){if(!focusId)return;clearFocus();ui.inert=false;syncTokens();}
function enter(id){INST[id]?focus(id):open(id);}
function openItem(id,i,from){const r=from.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;open(id,false,i);}
function open(id,instant,item){
  if(!SECTIONS[id])return;
  clearTimeout(timer);
  const land=smooth=>{
    clearFocus();ui.inert=false;openId=null;stickyId=null;syncTokens();goTo(id,smooth);
    const li=item!=null&&secEl[id].querySelectorAll('[data-item]')[item];
    if(li){
      if(!smooth){const b=topOf(li)+li.offsetHeight+80-scroller.clientHeight;if(b>scroller.scrollTop)scroller.scrollTop=b;}
      li.classList.remove('hit');void li.offsetWidth;li.classList.add('hit');}
  };
  if(below()){land(true);return;} // 이미 본문에 있으면 연출 없이 스크롤만
  const fromFocus=!!focusId;
  openId=id;stickyId=null;syncTokens();
  if(instant||reduce){land(false);return;}
  // 1) 카메라가 물체로 다가간다  2) 마스크 색이 화면으로 번진다  3) 아래의 해당 섹션에 도착
  timer=setTimeout(()=>{
    wipe.style.background=byId[id].color;wipe.className='wipe';
    wipe.style.clipPath='circle(0px at '+cx+'px '+cy+'px)';void wipe.offsetWidth;
    wipe.className='wipe run';wipe.style.clipPath='circle(150vmax at '+cx+'px '+cy+'px)';
    timer=setTimeout(()=>{land(false);wipe.className='wipe out';},510);
  },fromFocus?0:360);
}
function route(instant){const id=location.hash.slice(1);if(SECTIONS[id]){if(cur!==id)open(id,instant===true);}else if(instant!==true&&below())goHome();}
addEventListener('hashchange',route);
document.getElementById('goHome').addEventListener('click',goHome);
document.getElementById('toTop').addEventListener('click',goHome);
document.getElementById('more').addEventListener('click',()=>goTo('about',true));
page.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>open(b.dataset.go)));

/* ---------- 인스턴스: 폴더(Projects), 책(Publications) ---------- */
const INST={projects:1,publications:1},grp={},hud=document.getElementById('hud'),hudInfo=document.getElementById('hudInfo');
const FCOL=['#6C9BFF','#3CC8F0','#A08BFF'];
function mkgrp(id){const g=el('div','igrp');document.getElementById('inst').append(g);return grp[id]={g:g,items:[]};}
(function(){
  const G=mkgrp('projects');
  SECTIONS.projects.items.forEach((it,i)=>{
    const b=el('button','folder');b.style.setProperty('--c',FCOL[i%FCOL.length]);b.title=it[0];
    b.append(el('span','ic'),el('span','nm',it[2]));
    b.addEventListener('click',()=>openItem('projects',i,b));G.g.append(b);G.items.push(b);});
  const P=mkgrp('publications'),ms=byId.publications.meshes,n=ms.length;
  ms.forEach((m,k)=>{
    const i=n-1-k,it=SECTIONS.publications.items[i];if(!it)return; // 맨 위의 책이 첫 번째 논문
    const box=el('div','ibox'),chip=el('button','ichip',String(i+1).padStart(2,'0')+'  '+it[0]);
    box.style.setProperty('--c',m.userData.hex);chip.style.setProperty('--c',m.userData.hex);
    chip.addEventListener('pointerenter',()=>{hoverInst=k;});chip.addEventListener('pointerleave',()=>{hoverInst=-1;});
    chip.addEventListener('focus',()=>{hoverInst=k;});chip.addEventListener('blur',()=>{hoverInst=-1;});
    chip.addEventListener('click',()=>openItem('publications',i,chip));
    P.g.append(box,chip);P.items.push({k:k,i:i,mesh:m,box:box,chip:chip});});
})();
document.getElementById('hudBack').addEventListener('click',unfocus);
document.getElementById('hudAll').addEventListener('click',e=>{if(focusId){const id=focusId;openItem(id,null,e.currentTarget);}});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(document.getElementById('detail').classList.contains('show')){closeDetail();return;}unfocus();stickyId=null;syncTokens();}});

for(const id in tokens){const el=tokens[id];
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')setHover(id);});
  el.addEventListener('pointerleave',()=>setHover(null));
  el.addEventListener('focus',()=>setHover(id));
  el.addEventListener('blur',()=>setHover(null));
  el.addEventListener('click',()=>{
    if(byId[id].menu){enter(id);}
    else{stickyId=stickyId===id?null:id;syncTokens();}
  });
}

/* ---------- 포인터: 장면 → 단어 ---------- */
const ray=new THREE.Raycaster(),ptr=new THREE.Vector2();let mx=0,my=0;
const allMeshes=[];SEGS.forEach(s=>s.meshes.forEach(m=>allMeshes.push(m)));
function pick(e){
  const r=canvas.getBoundingClientRect();
  ptr.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);
  ray.setFromCamera(ptr,camera);
  const hit=ray.intersectObjects(allMeshes,false)[0];
  return hit?hit.object:null;
}
canvas.addEventListener('pointermove',e=>{
  mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;
  if(e.pointerType!=='mouse')return;
  const m=pick(e),s=m&&m.userData.seg;
  if(focusId){const on=!!s&&s.id===focusId&&m.userData.k!=null;hoverInst=on?m.userData.k:-1;canvas.style.cursor=on?'pointer':'default';return;}
  setHover(s?s.id:null);canvas.style.cursor=s&&s.menu?'pointer':'default';
});
canvas.addEventListener('pointerleave',()=>{setHover(null);hoverInst=-1;});
canvas.addEventListener('click',e=>{
  const m=pick(e),s=m&&m.userData.seg;
  if(focusId){
    if(s&&s.id===focusId&&m.userData.k!=null){
      const o=grp[focusId].items.find(o=>o.k===m.userData.k);if(o){openItem(focusId,o.i,o.chip);return;}}
    if(!s||s.id!==focusId)unfocus();
    return;
  }
  if(!s){stickyId=null;syncTokens();return;}
  if(s.menu)enter(s.id);else{stickyId=stickyId===s.id?null:s.id;syncTokens();}
});

/* ---------- 카메라, 레이아웃 ---------- */
const DIR=new THREE.Vector3(.5,.42,.76).normalize();
const HOME=new THREE.Vector3(0,1.75,0);
const look=HOME.clone(),lookT=HOME.clone();let dist=16,distT=16,W=1,H=1,vx=0,vy=0,vxT=0,vyT=0;
const camDir=DIR.clone(),dirT=DIR.clone();let par=1;
function layout(){
  W=hero.clientWidth;H=hero.clientHeight;renderer.setSize(W,H,false);camera.aspect=W/H;
  const narrow=W<=760,asp=camera.aspect;
  vxT=0;vyT=0;dirT.copy(DIR);
  if(focusId==='projects'){lookT.set(-.1,SY+.16,SZ);dirT.set(.2,.08,1).normalize();distT=Math.max(4.3,(narrow?4.05:5.9)/asp);}
  else if(focusId==='publications'){lookT.set(-1.85,T+.85,.15);distT=Math.max(5.4,3.7/asp);}
  else if(openId){lookT.copy(byId[openId].center);distT=6.5*Math.max(1,.8/asp);}
  else{lookT.copy(HOME);distT=15.5*Math.max(1,1.15/asp);vxT=narrow?0:-.17;vyT=narrow?.14:.07;}
}
addEventListener('resize',layout);

/* ---------- 오버레이: 바운딩 박스와 정렬 선 ---------- */
const bbox=document.getElementById('bbox'),bboxLabel=document.getElementById('bboxLabel'),
      link=document.getElementById('link'),dotA=document.getElementById('dotA'),dotB=document.getElementById('dotB');
const v=new THREE.Vector3();let shownId=null;
function overlay(){
  const id=focusId?null:activeId(),s=id&&byId[id];
  if(!s||s.a<.02){bbox.style.opacity=0;link.style.opacity=dotA.style.opacity=dotB.style.opacity=0;shownId=null;return;}
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  s.corners.forEach(c=>{v.copy(c);v.y+=s.group.position.y;v.applyMatrix4(root.matrixWorld).project(camera);
    const x=(v.x+1)/2*W,y=(1-v.y)/2*H;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);});
  x0-=8;y0-=8;x1+=8;y1+=8;
  if(shownId!==id){shownId=id;
    bboxLabel.textContent=(s.menu?'"'+id+'" → ':'')+s.cls+' '+s.score.toFixed(2);
    bbox.style.borderColor=bboxLabel.style.background=s.color;link.style.stroke=s.color;dotA.style.fill=dotB.style.fill=s.color;}
  bbox.style.opacity=s.a;bbox.style.transform='translate('+x0+'px,'+y0+'px)';bbox.style.width=(x1-x0)+'px';bbox.style.height=(y1-y0)+'px';
  const q=tokens[id].getBoundingClientRect(),hr=hero.getBoundingClientRect(),r={left:q.left-hr.left,right:q.right-hr.left,top:q.top-hr.top,width:q.width,height:q.height};let ax,ay,bx,by,d;
  if(W<=760){ax=r.left+r.width/2;ay=r.top-5;bx=(x0+x1)/2;by=y1;const k=(ay-by)*.5;d='M'+ax+','+ay+' C'+ax+','+(ay-k)+' '+bx+','+(by+k)+' '+bx+','+by;}
  else{ax=r.right+8;ay=r.top+r.height/2;bx=x0;by=(y0+y1)/2;const k=Math.max(40,(bx-ax)*.5);d='M'+ax+','+ay+' C'+(ax+k)+','+ay+' '+(bx-k)+','+by+' '+bx+','+by;}
  const vis=s.a;cx=(x0+x1)/2+hr.left;cy=(y0+y1)/2+hr.top;
  link.setAttribute('d',d);link.style.opacity=vis;
  dotA.setAttribute('cx',ax);dotA.setAttribute('cy',ay);dotB.setAttribute('cx',bx);dotB.setAttribute('cy',by);
  dotA.style.opacity=dotB.style.opacity=vis;
}

function toPx(p){p.project(camera);return {x:(p.x+1)/2*W,y:(1-p.y)/2*H};}
function instOverlay(){
  for(const id in grp){
    const s=byId[id],G=grp[id];
    G.g.style.opacity=s.f;G.g.style.visibility=s.f>.03?'visible':'hidden';G.g.classList.toggle('live',focusId===id);
    if(s.f<=.03)continue;
    if(id==='projects'){
      const gy=s.group.position.y,n=G.items.length;
      const a=toPx(v.set(-1.075,SY+gy,SZ).applyMatrix4(root.matrixWorld)),b=toPx(v.set(.875,SY+gy,SZ).applyMatrix4(root.matrixWorld));
      const sc=Math.min(1.3,Math.max(.5,(b.x-a.x)/400));
      G.items.forEach((el,i)=>{const q=toPx(v.set(-.1+(i-(n-1)/2)*.6,SY+gy+.03,SZ).applyMatrix4(root.matrixWorld));
        el.style.transform='translate('+q.x+'px,'+q.y+'px) scale('+sc+')';});
    }else{
      G.items.forEach(o=>{
        const bb=o.mesh.geometry.boundingBox;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
        for(let i=0;i<8;i++){const q=toPx(v.set(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z).applyMatrix4(o.mesh.matrixWorld));
          x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y);}
        x0-=4;y0-=4;x1+=4;y1+=4;
        o.box.style.transform='translate('+x0+'px,'+y0+'px)';o.box.style.width=(x1-x0)+'px';o.box.style.height=(y1-y0)+'px';
        o.chip.style.transform='translate('+x0+'px,'+y0+'px) translateY(-100%)';o.chip.classList.toggle('on',hoverInst===o.k);
      });
    }
  }
}

/* ---------- 루프 ---------- */
const tmp=new THREE.Color(),plane=byId.contact;
function frame(t){
  requestAnimationFrame(frame);
  if(scroller.scrollTop>=hero.offsetHeight&&!openId)return; // 메인이 화면 밖이면 3D 렌더링을 쉰다
  const k=reduce?1:.13,kc=reduce?1:.07,a=activeId(),home=!openId&&!focusId,key=(openId||'')+'|'+(focusId||'');
  layout.dirty!==key&&(layout(),layout.dirty=key);
  SEGS.forEach(s=>{
    s.a+=((s.id===a?1:0)-s.a)*k;s.f+=((s.id===focusId?1:0)-s.f)*k;
    s.group.position.y=s.a*s.lift+(s===plane&&!reduce?Math.sin(t/900)*.06:0);
    s.meshes.forEach(m=>{m.material.color.copy(CLAY).lerp(s.col,s.a*.94);m.material.emissive.copy(tmp.copy(s.col).multiplyScalar(s.a*.2));});
    if(s.inst)s.meshes.forEach(m=>{const u=m.userData;
      u.h+=((s.id===focusId&&hoverInst===u.k?1:0)-u.h)*k;
      m.position.y=u.y0+s.f*u.k*GAP;m.position.x=u.x0+u.h*.16;m.rotation.y=u.r0*(1-.7*s.f);
      m.material.color.lerp(u.col,s.f);m.material.emissive.lerp(tmp.copy(u.col).multiplyScalar(.22),s.f);});
  });
  screenMat.opacity=byId.projects.f;
  par+=((home?1:0)-par)*kc;
  root.rotation.y+=((home?mx*.22:0)-root.rotation.y)*kc;
  look.lerp(lookT,kc);camDir.lerp(dirT,kc).normalize();dist+=(distT-dist)*kc;vx+=(vxT-vx)*kc;vy+=(vyT-vy)*kc;
  camera.position.copy(look).addScaledVector(camDir,dist);camera.position.y-=my*.35*par;
  camera.lookAt(look);camera.setViewOffset(W,H,vx*W,vy*H,W,H);
  root.updateMatrixWorld(true);
  renderer.render(scene,camera);overlay();instOverlay();
}
layout();look.copy(lookT);dist=distT;vx=vxT;vy=vyT;
route(true);
requestAnimationFrame(frame);
})();
