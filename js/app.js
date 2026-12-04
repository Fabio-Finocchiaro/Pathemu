/* ---------- icone ---------- */
const I={
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
locate:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.4c1.9.8 3 2.6 3 5.6"/>',
sliders:'<path d="M4 6h8M18 6h2M4 12h2M12 12h8M4 18h10M20 18h0"/><circle cx="15" cy="6" r="2.5"/><circle cx="9" cy="12" r="2.5"/><circle cx="17" cy="18" r="2.5"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
navigate:'<path d="M3 11 21 3l-8 18-2.5-7.5z"/>',
copy:'<rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15h-.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/>',
more:'<circle cx="12" cy="5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/>',
pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
pencil:'<path d="m4 20 1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="m14.5 6.5 3 3"/>',
trash:'<path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/>',
close:'<path d="M6 6l12 12M18 6 6 18"/>',
back:'<path d="m14.5 6-6 6 6 6"/>',
chevR:'<path d="m9.5 6 6 6-6 6"/>',
chevD:'<path d="m6 9.5 6 6 6-6"/>',
settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
logout:'<path d="M9 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H9M15 8l4 4-4 4M19 12H9"/>',
crown:'<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 10H5z"/>',
bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 8h-17c0-1 2.5-2 2.5-8zM10 20.5a2.2 2.2 0 0 0 4 0"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.3 3 14.7 0 18M12 3c-3 3.3-3 14.7 0 18"/>',
file:'<path d="M7 3h7l5 5v11.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.500V4.500A1.5 1.5 0 0 1 6.500 3zM14 3v5h5M9 13h6M9 17h6"/>',
ban:'<circle cx="12" cy="12" r="9"/><path d="m5.7 5.7 12.6 12.6"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.500c0-4 3.400-6.500 7.500-6.500s7.500 2.500 7.500 6.500"/>',
refresh:'<path d="M20 11a8 8 0 0 0-14.500-4.500L4 8M4 4v4h4M4 13a8 8 0 0 0 14.500 4.500L20 16M20 20v-4h-4"/>',
link:'<path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3A4.500 4.500 0 0 0 13 4.600l-1 1M14 10a4.500 4.500 0 0 0-6.400 0l-3 3a4.500 4.500 0 0 0 6.400 6.400l1-1"/>',
movida:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
popup:'<path d="m10 3 1.800 5.200L17 10l-5.200 1.800L10 17l-1.800-5.200L3 10l5.200-1.800zM18 15l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8z"/>',
esplora:'<circle cx="12" cy="12" r="9"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>',
food:'<path d="M5 3v7a2.500 2.500 0 0 0 5 0V3M7.500 3v18M16 3c-1.700 1.500-2.500 4-2.500 7 0 1.500.8 2.500 2.500 2.500zM16 3v18"/>',
lavoro:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500V7M9 7v13M15 7v13"/>',
layers:'<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.500 7.500 8.500 6 8.500-6"/>',
lock:'<rect x="5" y="10.500" width="14" height="10" rx="2.5"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.600v.1"/>',
heart:'<path d="M12 20.500S3.500 15.500 3.500 9.300A4.600 4.600 0 0 1 12 7a4.600 4.600 0 0 1 8.500 2.300c0 6.200-8.500 11.200-8.500 11.200z"/>',
map:'<path d="M9 4 3 6.500V20l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20"/>',
share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.200 10.800 7.600-4.500M8.200 13.200l7.600 4.500"/>',
flag:'<path d="M5 21V4h11l-2 4.500 2 4.500H5"/>',
calendar:'<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 3v4M16 3v4"/>'
};
I.note=I.file;
const ic=(n,s=18)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n]||''}</svg>`;

/* ---------- dati ---------- */
const CATS={movida:{n:'Movida',c:'#8b5cf6'},popup:{n:'Pop-up',c:'#ec4899'},esplora:{n:'Esplora',c:'#10b3a3'},food:{n:'Food',c:'#f5a524'},lavoro:{n:'Lavoro',c:'#3b82f6'}};
const ME='fnc_fabio';
const NOMI=['chiara.b','marco_t','anna.g','paolo_s','irene.m','simone_f','alessia.d','nico_r','federica.l','tommaso.v'];
const popolo=(base,n)=>{const l=[...base,...NOMI.filter(x=>!base.includes(x))];for(let i=1;l.length<n;i++)l.push(NOMI[i%NOMI.length].split(/[._]/)[0]+'_'+String(i).padStart(3,'0'));return l.slice(0,n)};
const attivi=(l,primi,n)=>{const s=new Set(primi);for(let i=10;s.size<n&&i<l.length;i++)s.add(l[i]);return s};
const LIN=popolo([ME,'max_fin','marta_r','giulia.s','luca_m','dragos','sara.p','andrea_c','elena_v','davide.r'],128);
const CTF=popolo([ME,'giulia.s','marta_r','luca_m','sara.p','andrea_c','elena_v','davide.r','chiara.b','marco_t'],342);

const SLOT=[[254,250],[80,414],[172,458],[260,582],[108,652],[208,722],[284,384],[96,262],[190,330],[60,560],[236,668],[130,780]];
const FILL={movida:['Concerto in piazzetta','Dj set al tramonto','Serata acustica'],popup:['Mercatino artigiano','Pop-up store','Scambio libri'],esplora:['Passeggiata panoramica','Giro in barca','Tour del centro'],food:['Brunch di quartiere','Cena sul mare','Degustazione etnea'],lavoro:['Open day botteghe','Coworking aperto','Incontro volontari']};
const STRADE=['Via Etnea, Catania','Piazza Mazzini, Lineri','Via Galermo, Lineri','Lungomare, Catania','Via Roma, Misterbianco'];
function eventi(gid,base,tot,autori){
  const k=Object.keys(FILL),l=base.slice();
  for(let i=0;l.length<tot;i++){const c=k[i%k.length];l.push([FILL[c][(i/k.length|0)%3]+(i>=15?' · bis':''),c,autori[i%autori.length],STRADE[i%STRADE.length]])}
  return l.map(([t,cat,by,addr,link],i)=>({gid,t,cat,by,addr,link:link||'',x:SLOT[i%SLOT.length][0],y:SLOT[i%SLOT.length][1],km:(0.6+(i%9)*0.3).toFixed(1).replace('.',',')}));
}
const EVENTI=[
  ...eventi('g1',[['Casa dei nonni','esplora',ME,'Via Galermo, 8, Lineri'],['Panificio preferito','food',ME,'Via Roma, 3, Misterbianco']],18,[ME]),
  ...eventi('g2',[['WUP studio','lavoro',ME,'Via Rosina Anselmi, 90, Lineri, 95045 Misterbianco CT','instagram.com/wup.studio'],['Aperitivo sul porto','food','dragos','Via Dusmet, 12, Catania'],['Serata live al Molo','movida','max_fin','Via del Molo, 4, Lineri'],['Mercatino vintage','popup','dragos','Piazza Mazzini, Lineri','instagram.com/mercatino.vintage'],['Pranzo di squadra','food','max_fin','Via Roma, Misterbianco'],['Riunione clienti','lavoro',ME,'Via Etnea, 40, Catania'],['Concerto in villa','movida','dragos','Villa Bellini, Catania']],12,['max_fin','dragos']),
  ...eventi('g3',[['Colazione in Ortigia','food',ME,'Ortigia, Siracusa'],['Tour del barocco','popup','max_fin','Piazza Duomo, Siracusa'],['Serata al Castello','movida','dragos','Castello Maniace, Siracusa'],['Cena sul mare','food','max_fin','Lungomare, Siracusa'],['Mercato di Ortigia','popup','dragos','Via Trento, Siracusa'],['Check-out','lavoro','max_fin','Ortigia, Siracusa']],6,['max_fin']),
  ...eventi('g4',[['Mercatino in piazza','popup',ME,'Piazza Pertini, Lineri'],['Street food in via Roma','food','marta_r','Via Roma, Misterbianco'],['Concerto al parco','movida','dragos','Parco Comunale, Lineri'],['Coworking aperto','lavoro','marta_r','Via Galermo, Lineri'],['Serata in piazza','movida',ME,'Piazza Mazzini, Lineri'],['Assemblea di quartiere','lavoro','max_fin','Via Galermo, Lineri'],['Cinema all\u2019aperto','movida',ME,'Parco Comunale, Lineri'],['Sagra del paese','food','max_fin','Piazza Pertini, Lineri'],['Mercatino di Natale','popup',ME,'Via Roma, Misterbianco'],['Concerto di fine anno','movida','max_fin','Piazza Mazzini, Lineri'],['Colazione solidale','food',ME,'Via Galermo, Lineri'],['Incontro volontari','lavoro','max_fin','Parco Comunale, Lineri']],24,['marta_r','dragos','giulia.s','luca_m']),
  ...eventi('g5',[['Tour dello street food','food','giulia.s','Via Plebiscito, Catania'],['Aperitivo in centro','food','giulia.s','Via Santa Filomena, Catania'],['Mercato del pesce','popup','giulia.s','Pescheria, Catania'],['Degustazione etnea','food','giulia.s','Via Etnea, Catania'],['Notte del gusto','movida','giulia.s','Piazza Università, Catania']],31,['giulia.s'])
].map((e,i)=>({id:i+1,...e}));

const S={
  events:EVENTI,
  favs:new Set(EVENTI.filter(e=>['WUP studio','Mercatino vintage','Aperitivo sul porto','Serata live al Molo','Street food in via Roma'].includes(e.t)).map(e=>e.id)),favScope:'all',favCat:'all', filter:'all', filters:[{id:'f1',name:'Serata',cats:['movida','food']}],
  groups:[
    {id:'g1',name:'Mappa di fnc_fabio',icon:'map',col:['#ffb547','#ff7a2f'],personal:true,admin:true},
    {id:'g2',name:'WUP',icon:'users',col:['#ff8a4c','#ee5410'],members:[ME,'max_fin','dragos'],active:new Set([ME,'max_fin']),code:'FZP3MB',admin:true,vis:'priv',admins:{max_fin:'12 nov'}},
    {id:'g3',name:'Weekend a Siracusa',icon:'heart',col:['#3bb8e8','#3b82f6'],until:'2026-12-20',vis:'priv',members:[ME,'max_fin','dragos'],active:new Set(['max_fin']),code:'WKD7SR',admins:{max_fin:'3 nov'}},
    {id:'g4',name:'Lineri Eventi',icon:'heart',col:['#10b3a3','#3b82f6'],type:'community',vis:'pub',members:LIN,active:attivi(LIN,LIN.slice(0,5),41),code:'LNR2K9',admin:true,who:'all',pin:'Sabato mercatino in piazza: ritrovo alle 18:00.',admins:{max_fin:'12 nov'}},
    {id:'g5',name:'Catania Food Lovers',icon:'food',col:['#10b3a3','#3b82f6'],type:'community',vis:'pub',members:CTF,active:attivi(CTF,CTF.slice(0,4),96),code:'CTF4L8',who:'admins',admins:{'giulia.s':'2 ott'}}],
  group:'g2', gfilter:'all', blocked:[], notif:false, geo:false, lang:'it', nid:500, shown:false
};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const phone=$('#phone');phone.addEventListener('scroll',()=>{phone.scrollTop=0;phone.scrollLeft=0});
const esc=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const PLACES=[{n:'Piazza Duomo',c:'Catania',km:'3,4'},{n:'Piazza Stesicoro',c:'Catania',km:'4,1'},{n:'Piazza Pertini',c:'Misterbianco',km:'1,8'},{n:'Lungomare Ognina',c:'Catania',km:'5,6'},{n:'Via Etnea',c:'Catania',km:'3,9'}];
const ev=id=>S.events.find(e=>e.id==id);
const grp=id=>S.groups.find(g=>g.id===(id||S.group));
const isComm=g=>g.type==='community';
const isAdm=(g,m)=>m===ME?!!g.admin:!!g.admins?.[m];
const canPublish=g=>!isComm(g)||g.admin||g.who==='all';
/* l'admin di una community modifica gli eventi altrui solo se tutti possono pubblicare */
const canEdit=e=>{const g=grp(e.gid);return e.by===ME||!!g?.admin&&(!isComm(g)||g.who==='all')};
const canDelete=e=>e.by===ME||!!grp(e.gid)?.admin;
/* con "Solo admin" una community mostra solo gli eventi pubblicati dagli admin */
const published=e=>{const g=grp(e.gid);return !g||!isComm(g)||g.who==='all'||isAdm(g,e.by)};
const gEvents=g=>S.events.filter(e=>e.gid===g.id&&visibleAny(e));
const ordered=g=>{const w=m=>m===ME?0:isAdm(g,m)?1:2;return [...g.members].sort((a,b)=>w(a)-w(b))};
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const MESI=['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];
const fmtD=s=>{const [,m,d]=s.split('-');return `${+d} ${MESI[m-1].slice(0,3).toLowerCase()}`};

/* ---------- componenti ---------- */
const btn=(v,label,icon,act,attr='')=>`<button class="btn ${v}" data-act="${act}" ${attr}>${icon?ic(icon):''}<span>${label}</span></button>`;
const field=(label,name,val,ph,icon,area)=>`<label class="field"><span>${label}</span><div class="inp">${icon?ic(icon):''}${area?`<textarea name="${name}" placeholder="${ph||''}">${esc(val)}</textarea>`:`<input name="${name}" value="${esc(val)}" placeholder="${ph||''}" autocomplete="off">`}</div></label>`;
const head=t=>`<div class="shead grab"><h2>${t}</h2><button class="xbtn" data-act="close" aria-label="Chiudi">${ic('close')}</button></div>`;
const catChips=(sel,multi,label='Categoria')=>`<div class="field"><span>${label}</span><div class="chips" ${multi?'data-multi="1"':''}>${Object.entries(CATS).map(([k,c])=>`<button class="chip ${sel.includes(k)?'on':''}" data-act="chip" data-cat="${k}" style="--c:${c.c}">${ic(k,16)}${c.n}</button>`).join('')}</div></div>`;
const fold=(k,inner,open)=>`<div class="fold ${open?'open':''}" data-fold="${k}"><div>${inner}</div></div>`;
const badge=(t,k)=>`<span class="badge ${k}">${t}</span>`;
const gicon=(g,cls='')=>`<span class="gicon ${cls}" style="background:linear-gradient(135deg,${g.col[0]},${g.col[1]})">${g.emoji?`<span class="emo">${g.emoji}</span>`:ic(g.icon,cls?20:24)}</span>`;
const crown=g=>g.admin?`<i class="crown" aria-label="Sei admin">${ic('crown',16)}</i>`:'';
const sec=(t,n,extra='')=>`<div class="sec"><h3>${t}${n!=null?`<span>${n}</span>`:''}</h3>${extra}</div>`;
const memberRow=(g,m)=>{const me=m===ME,on=g.active?.has(m);return `<${me?'div':'button'} class="member" ${me?'':`data-act="member" data-gid="${g.id}" data-m="${esc(m)}"`}>${avatar(m)}<span class="tx"><b>${esc(m)}${me?' (tu)':''}</b><small class="${on?'on':''}">${on?'Membro attivo':'Membro'}</small></span>${isAdm(g,m)?`<span class="abadge">${ic('crown',13)}Admin</span>`:''}</${me?'div':'button'}>`};
const eventRow=(e,tag)=>`<div class="card fcard ev" style="--c:${CATS[e.cat].c}"><button class="row g12 grow1" style="min-width:0;text-align:left" data-act="goEvent" data-id="${e.id}"><span class="t">${ic(e.cat,24)}</span><span class="tx"><b>${esc(e.t)}</b><small>${esc(e.addr.split(',').slice(0,2).join(','))}</small><em>${CATS[e.cat].n.toUpperCase()} · ${tag?esc(grp(e.gid)?.name||'').toUpperCase():'DA '+(e.by===ME?'TE':esc(e.by).toUpperCase())}</em></span></button>${canEdit(e)&&!tag?`<button class="rbtn pen" data-act="editEv" data-id="${e.id}" aria-label="Modifica evento">${ic('pencil')}</button>`:''}</div>`;
const actions=(...b)=>`<div class="stackb">${b.join('')}</div>`;
const avatar=(n,cls='')=>`<span class="avatar ${cls}">${esc(n[0].toUpperCase())}</span>`;
const confirmDef=o=>({handle:true,ok:o.ok,html:`<div class="cf"><span class="cftile">${ic(o.icon,28)}</span><h2>${o.title}</h2><p>${o.body}</p></div><div class="row g10">${btn('ghost grow1','Annulla',null,'close')}${btn('danger grow1',o.cta,o.icon,'ok')}</div>`});
const dlChip=d=>`<button class="achip ${d?'set':''}" data-act="deadline">${ic('clock',15)}<span>${d?'Scade il '+fmtD(d):'Imposta scadenza'}</span></button>`;

/* bolla delle azioni: chiusa di partenza; --i conta le icone da destra, --o da sinistra */
function abar(left,right){
  const items=((left?left+'<i></i>':'')+right).match(/<button[\s\S]*?<\/button>|<i><\/i>/g),n=items.length,seps=items.filter(x=>x==='<i></i>').length;
  const w=(n-seps)*40+seps+(n-1)*8+12;
  return `<div class="abar" style="--w:${w}px">${items.map((x,k)=>x.replace(/^<(button|i)/,`<$1 style="--i:${n-1-k};--o:${k}"`)).join('')}</div>`;
}
function setBar(sh,on){const bar=sh&&$('.abar',sh);if(!bar)return false;const was=bar.classList.contains('open');bar.classList.toggle('open',on);const d=$('.dots',sh);d.classList.toggle('on',on);d.setAttribute('aria-expanded',on);return was}

/* ---------- schede ---------- */
const SHEETS={
event:p=>{const e=ev(p.id),c=CATS[e.cat],g=grp(e.gid),mine=e.by===ME;
  const b=(s,i,l,r)=>`<button class="rbtn ${r?'r':''}" data-act="open" data-s="${s}" aria-label="${l}">${ic(i)}</button>`;
  const left=mine?'':b('report','flag','Segnala',1)+b('block','ban','Blocca utente',1);
  const right=(canDelete(e)?b('del','trash','Elimina',1):'')+(canEdit(e)?b('edit','pencil','Modifica'):'')+b('copy','copy','Copia in un gruppo');
  return{modal:false,handle:true,extra:abar(left,right),
  html:`<div class="row between grab"><span class="chip on" style="--c:${c.c}">${ic(e.cat,16)}${c.n}</span><div class="row g8"><button class="rbtn" data-act="open" data-s="share" aria-label="Condividi">${ic('share')}</button><button class="rbtn fav ${S.favs.has(e.id)?'on':''}" data-act="fav" aria-label="Salva nei preferiti">${ic('heart')}</button><button class="rbtn dots" data-act="abar" aria-label="Azioni evento" aria-expanded="false">${ic('more')}</button></div></div>
  <div><h1>${esc(e.t)}</h1><p class="addr">${ic('pin',15)}<span>${esc(e.addr.split(',').slice(0,3).join(','))}</span><b>· ${e.km} km</b></p></div>
  ${e.link?`<button class="linkcard" data-act="soon" data-m="Apertura del link"><span class="row g12"><span class="thumb">${ic('popup',26)}</span><span class="ltx"><small>LINK</small><b>${esc(e.link)}</b><span>Foto e post importati dal link</span></span>${ic('chevR',20)}</span><span class="shots"><i></i><i></i><i></i></span></button>`:''}
  <div class="row g8 wrap"><span class="pill">${ic('users',14)}${g.personal?'Mappa personale':(isComm(g)?'Community ':'Gruppo ')+esc(g.name)}</span><span class="pill">${ic('user',14)}da ${esc(e.by)}</span>${e.deadline?`<span class="pill">${ic('clock',14)}fino al ${fmtD(e.deadline)}</span>`:''}</div>
  ${btn('pri full','GO','navigate','soon','data-m="Navigazione"')}`}},
edit:p=>{const e=ev(p.id);return{init:el=>el._dl=e.deadline||null,html:head('Modifica evento')+
  (e.by!==ME?`<div class="modbar"><b>Modifichi come moderatore</b><small>Evento pubblicato da ${esc(e.by)}</small></div>`:'')+`<div class="addrbox"><span class="t">${ic('pin',20)}</span><div><small>INDIRIZZO</small><p>${esc(e.addr)}</p></div></div>`+
  field('Titolo','title',e.t)+catChips([e.cat])+
  `<div class="row g8 wrap"><button class="achip ${e.note?'set':''}" data-act="fold" data-k="note">${ic('note',15)}<span>Aggiungi note</span></button>${dlChip(e.deadline)}</div>`+
  fold('note',field('Note','note',e.note,'Orari, consigli, cosa portare…',null,true),!!e.note)+
  field('Link Instagram / Sito (opzionale)','link',e.link,'https://','link')+
  `<div class="row g10">${btn('ghost','Annulla',null,'close')}${btn('pri grow1','Salva modifiche','check','saveEdit')}</div>`}},
add:(p={})=>({init:el=>el._dl=null,html:head('Aggiungi evento')+field('Titolo','title',p.t||'','Mercatino vintage')+catChips(['popup'])+
  `<div>${field('Indirizzo','addr',p.addr||'','Cerca via, piazza, città…','search')}<p class="hint" style="margin-top:8px">${ic('info',14)}L’indirizzo verrà convertito in coordinate tramite Mapbox.</p></div>
  <div class="row g8 wrap"><button class="achip" data-act="fold" data-k="note">${ic('note',15)}<span>Aggiungi note</span></button><button class="achip" data-act="fold" data-k="link">${ic('link',15)}<span>Aggiungi link</span></button>${dlChip(null)}</div>`+
  fold('note',field('Note','note','','Orari, consigli, cosa portare…',null,true))+fold('link',field('Link Instagram / Sito','link','','https://','link'))+
  btn('pri full','Crea evento','plus','create')}),
copy:p=>{const e=ev(p.id);return{nopad:true,html:`<div class="chead grab"><div class="row between"><small>COPIA EVENTO</small><button class="xbtn" data-act="close" aria-label="Chiudi">${ic('close')}</button></div><h1>${esc(e.t)}</h1><p>${esc(e.addr)}</p><div class="note">${ic('info',16)}<span>Nasce una copia indipendente: modifiche e scadenze restano separate.</span></div></div>
  <div class="cbody"><div class="lbl" style="margin:0 0 2px">DOVE LO COPIAMO?</div>${S.groups.filter(g=>g.id!==e.gid&&canPublish(g)).map((g,i)=>`<button class="opt ${i?'':'on'}" data-act="opt" data-id="${g.id}">${gicon(g,'sm')}<span class="tx"><b>${esc(g.name)}</b>${g.personal?badge('MAPPA PERSONALE','per'):badge((isComm(g)?'COMMUNITY · ':'GRUPPO · ')+g.members.length+' MEMBRI','neu')}</span><span class="radio">${ic('check',14)}</span></button>`).join('')||'<p class="lead">Non hai altri gruppi in cui copiarlo.</p>'}<div style="height:4px"></div>${btn('pri full','Copia qui','copy','copyHere')}</div>`}},
share:p=>{const e=ev(p.id);return{html:head('Condividi evento')+
  `<div class="addrbox"><span class="t">${ic('pin',20)}</span><div><p>${esc(e.t)}</p><span class="lead" style="font-size:12px">${esc(e.addr.split(',').slice(0,3).join(','))}</span></div></div>
  <div class="lbl" style="margin:0">CONDIVIDI CON</div>
  <div class="targets">${[['mail','Messaggi'],['users','Gruppo'],['link','Copia link'],['more','Altro']].map(([i,l])=>`<button data-act="shareTo" data-l="${l}"><span>${ic(i,22)}</span>${l}</button>`).join('')}</div>
  <div class="inp">${ic('link')}<input readonly value="map-a.vercel.app/e/${esc(e.t.toLowerCase().replace(/[^a-z0-9]+/g,'-'))}"></div>`+btn('pri full','Copia link','copy','copyLink')}},
report:p=>({html:head('Segnala evento')+`<p class="lead">Perché vuoi segnalare “${esc(ev(p.id).t)}”?</p><div style="display:grid;gap:8px">${['Contenuto inappropriato','Posizione errata','Evento falso o spam','Altro'].map(m=>`<button class="opt slim" data-act="opt"><span>${m}</span><span class="radio">${ic('check',14)}</span></button>`).join('')}</div>`+
  field('Dettagli (facoltativo)','det','','Aggiungi qualche dettaglio…')+`<div class="row g10">${btn('ghost','Annulla',null,'close')}${btn('pri grow1','Invia segnalazione','flag','sendReport')}</div>`}),
block:p=>{const e=ev(p.id);return confirmDef({icon:'ban',title:`Bloccare ${esc(e.by)}?`,body:'Non vedrai più i suoi eventi sulla mappa. Puoi sbloccarlo quando vuoi da Impostazioni › Utenti bloccati.',cta:'Blocca utente',ok(){S.blocked.push(e.by);closeAll();applyFilter();refreshPages();toast(`${e.by} è stato bloccato`)}})},
del:p=>{const e=ev(p.id);return confirmDef({icon:'trash',title:'Eliminare questo evento?',body:`“${esc(e.t)}” verrà rimosso dalla mappa${grp(e.gid).personal?'':' di '+esc(grp(e.gid).name)}. L’azione non si può annullare.`,cta:'Elimina',ok(){closeAll();removeEvent(e.id);toast('Evento eliminato')}})},
deadline:p=>({html:head(p.title||'Imposta scadenza')+`<div class="cal"></div><p class="hint">${ic('info',14)}${p.hint||'Dopo la scadenza l’evento scompare dalla mappa.'}</p><div class="row g10">${btn('ghost','Rimuovi',null,'dlClear')}${btn('pri grow1','Conferma scadenza','check','dlOk')}</div>`,
  init(el){const d=p.value?new Date(p.value+'T12:00'):new Date();el._v={y:d.getFullYear(),m:d.getMonth(),sel:p.value||null};drawCal(el)}}),
filter:p=>{const f=S.filters.find(x=>x.id===p.fid);return{html:head(f?'Modifica filtro':'Crea filtro')+field('Nome del filtro','name',f?.name,'Es. Serata, Weekend, Relax…')+catChips(f?f.cats:[],true,'Categorie incluse')+
  (f?`<div class="row g10">${btn('danger','Elimina','trash','open','data-s="delFilter"')}${btn('pri grow1','Salva modifiche','check','saveFilter')}</div>`:`<p class="hint">${ic('info',14)}Il filtro comparirà nel menu sopra il pulsante filtro della mappa.</p>${btn('pri full','Salva filtro','check','saveFilter')}`)}},
delFilter:p=>{const f=S.filters.find(x=>x.id===p.fid);return confirmDef({icon:'trash',title:'Eliminare il filtro?',body:`“${esc(f.name)}” verrà rimosso dal menu filtro. Gli eventi sulla mappa non vengono cancellati.`,cta:'Elimina filtro',ok(){S.filters=S.filters.filter(x=>x!==f);if(S.filter===f.id)S.filter='all';closeAll();applyFilter();renderMenu();toast('Filtro eliminato')}})},
groupDetail:p=>{const g=grp(p.gid),c=isComm(g),pub=g.vis==='pub',list=ordered(g),evs=gEvents(g),admins=list.filter(m=>isAdm(g,m)).length;
  const code=`<div class="codebox"><small>CODICE INVITO</small><div class="row between"><b class="code">${g.code}</b><button class="btn dark sm" data-act="copyCode">${ic('copy',16)}Copia</button></div><div class="linkrow">${ic('link',14)}<span>map-a.vercel.app/join?code=<span class="c2">${g.code}</span></span></div><p>${pub?(c?'Community pubblica: chiunque può unirsi con il codice.':'Gruppo pubblico: chiunque può unirsi con il codice.'):(g.admin?'Chi usa questo codice entra solo dopo la tua approvazione.':'Chi usa questo codice entra solo dopo l’approvazione dell’admin.')}</p>${g.admin?`<button class="btn ghost sm" data-act="regen">${ic('refresh',16)}Rigenera codice</button>`:''}</div>`;
  const members=sec('Membri',g.members.length,`<button class="xbtn lens" data-act="open" data-s="msearch" aria-label="Cerca membri">${ic('search')}</button>`)+
    (c?`<p class="summary">${admins} admin · ${g.active.size} membri attivi</p>`:'')+
    `<div class="mlist">${list.slice(0,10).map(m=>memberRow(g,m)).join('')}</div>`+
    (list.length>10?btn('ghost full',`Vedi tutti (altri ${list.length-10})`,null,'open','data-s="members"'):'')+
    (g.admin?`<p class="hint">Tocca un membro per nominarlo o toglierlo da admin, rimuoverlo o bannarlo.</p>`:'');
  const requests=`<div class="card setrow"><span class="t">${ic('clock',20)}</span><span class="tx"><b>Richieste in attesa</b><small>Nessuna richiesta al momento</small></span></div>`;
  const settings=!g.admin?'':sec(c?'Impostazioni community':'Impostazioni gruppo')+(c?
    `<div class="card who"><h3>Visibilità</h3><div class="seg ${pub?'':'b'}"><button data-act="gvis" data-v="pub">Pubblica</button><button data-act="gvis" data-v="priv">Privata</button></div><p class="hint">${pub?'Chiunque può trovarla e unirsi con il codice.':'Non compare liberamente: si entra solo dopo l’approvazione di un admin.'}</p></div>`+(pub?'':requests)+
    `<div class="card who"><h3>Chi può pubblicare</h3><div class="seg ${g.who==='all'?'b':''}"><button data-act="who" data-v="admins">Solo admin</button><button data-act="who" data-v="all">Tutti i membri</button></div></div>`+
    (g.pin?`<div class="card pin"><small class="k">FISSATO DALL’ADMIN</small><b>${esc(g.pin)}</b><small>Tieni premuto un messaggio per fissarlo in alto.</small></div>`:'')
    :(pub?`<div class="softrow">${ic('check',16)}Gruppo pubblico: non servono approvazioni.</div>`:requests));
  const events=sec('Eventi',evs.length)+(evs.length?`<div class="mlist">${evs.slice(0,5).map(e=>eventRow(e)).join('')}</div>`:`<p class="empty slim">Ancora nessun evento.</p>`)+
    (evs.length>5?btn('ghost full',`Vedi tutti gli eventi (altri ${evs.length-5})`,null,'open','data-s="events"'):'')+
    (c&&g.admin?`<p class="hint">${g.who==='all'?'Pubblicano tutti: come admin puoi modificare anche gli eventi dei membri.':'Pubblicano solo gli admin: puoi modificare i tuoi eventi.'}</p>`:'');
  const end=`<div class="endb">${btn('ghost full',c?'Esci dalla community':'Esci dal gruppo','logout','open','data-s="exitGroup"')}${!g.admin?'':c?(g.delReq?`<div class="softrow wait">${ic('clock',16)}Richiesta di eliminazione in valutazione</div>`:btn('danger full','Richiedi eliminazione','trash','open','data-s="delCommunity"')):btn('danger full','Elimina gruppo','trash','open','data-s="delGroup"')}</div>`;
  return{handle:true,html:`<div class="shead grab"><div class="row g10" style="min-width:0">${gicon(g,'sm')}<h2 class="clip">${esc(g.name)}</h2>${badge('ATTIVO','ok')}</div><button class="xbtn" data-act="close" aria-label="Chiudi">${ic('close')}</button></div>
  ${g.until?`<div class="row g8"><span class="pill">${ic('clock',14)}Accessi fino al ${fmtD(g.until)}</span></div>`:''}${code}${members}${settings}${events}${end}`}},
members:p=>{const g=grp(p.gid);return{handle:true,html:head(esc(g.name))+sec('Membri',g.members.length,`<button class="xbtn lens" data-act="open" data-s="msearch" aria-label="Cerca membri">${ic('search')}</button>`)+`<div class="mlist">${ordered(g).map(m=>memberRow(g,m)).join('')}</div>`}},
msearch:p=>({handle:true,html:head('Cerca membri')+`<div class="inp">${ic('search')}<input data-msearch placeholder="Nome utente…" autocomplete="off"></div><div class="mlist reslist"></div>`,init:el=>drawMembers(el,'')}),
events:p=>{const g=grp(p.gid),l=gEvents(g);return{handle:true,html:head(esc(g.name))+sec('Eventi',l.length)+`<div class="mlist">${l.map(e=>eventRow(e)).join('')}</div>`}},
member:p=>{const g=grp(p.gid),m=p.m,adm=isAdm(g,m);return{handle:true,html:head(esc(m))+`<p class="lead">${adm?'Admin':g.active?.has(m)?'Membro attivo':'Membro'} · ${esc(g.name)}</p>`+(g.admin?
  actions(adm?btn('danger full','Togli admin','crown','open','data-s="unadmin"'):btn('pri full','Nomina admin','crown','makeAdmin'),btn('ghost full',isComm(g)?'Elimina dalla community':'Rimuovi dal gruppo',null,'kick'),btn('danger full','Banna','ban','open','data-s="banUser"'),btn('cream full','Annulla',null,'close'))
  :actions(btn('ghost full','Segnala','flag','open','data-s="reportUser"'),btn('danger full','Blocca','ban','open','data-s="blockUser"'),btn('cream full','Annulla',null,'close')))}},
unadmin:p=>{const g=grp(p.gid);return confirmDef({icon:'crown',title:`Togliere admin a ${esc(p.m)}?`,body:`Resterà in ${esc(g.name)} senza poter gestire ruoli, membri ed eventi altrui.`,cta:'Togli admin',ok(){delete g.admins[p.m];closeSheet();closeSheet();refreshAll();toast(`${p.m} non è più admin`)}})},
banUser:p=>{const g=grp(p.gid);return confirmDef({icon:'ban',title:`Bannare ${esc(p.m)}?`,body:'Non potrà più rientrare, nemmeno con il codice invito.',cta:'Conferma ban',ok(){dropMember(g,p.m);closeSheet();closeSheet();refreshAll();toast(`${p.m} è stato bannato`)}})},
blockUser:p=>confirmDef({icon:'ban',title:`Bloccare ${esc(p.m)}?`,body:'Non vedrai più i suoi eventi. Puoi sbloccarlo da Impostazioni › Utenti bloccati.',cta:'Blocca utente',ok(){S.blocked.push(p.m);closeSheet();closeSheet();applyFilter();refreshAll();toast(`${p.m} è stato bloccato`)}}),
reportUser:p=>({handle:true,html:head('Segnala utente')+`<p class="lead">Perché vuoi segnalare ${esc(p.m)}?</p><div style="display:grid;gap:8px">${['Comportamento inappropriato','Spam','Profilo falso','Altro'].map(m=>`<button class="opt slim" data-act="opt"><span>${m}</span><span class="radio">${ic('check',14)}</span></button>`).join('')}</div><div class="row g10">${btn('ghost','Annulla',null,'close')}${btn('pri grow1','Invia segnalazione','flag','sendReport')}</div>`}),
exitGroup:p=>{const g=grp(p.gid),c=isComm(g);return confirmDef({icon:'logout',title:c?'Uscire dalla community?':'Uscire dal gruppo?',body:c?'Non vedrai più le sue tappe. Potrai rientrare con il codice.':'Non vedrai più le sue tappe. Per rientrare serve una nuova approvazione.',cta:'Esci',ok(){leave(g);toast('Sei uscito da '+g.name)}})},
delGroup:p=>{const g=grp(p.gid);return confirmDef({icon:'trash',title:'Eliminare il gruppo?',body:`Tappe e membri di ${esc(g.name)} verranno rimossi. Non si può annullare.`,cta:'Elimina',ok(){leave(g);toast('Gruppo eliminato')}})},
communities:()=>({handle:true,html:head('Cerca community')+`<div class="inp">${ic('search')}<input data-csearch placeholder="Es. Catania, eventi, food…" autocomplete="off"></div><div class="mlist reslist"></div>`,init:el=>drawCommunities(el,'')}),
emoji:p=>({handle:true,html:head('Scegli emoji')+`<div class="egrid">${['🏖️','🍕','🎉','🎵','🚗','✈️','⛰️','🍷','🍦','📸','🏛️','⚽','🎨','🌋','🛶','🎭','🍣','🏕️','🌅','❤️'].map(e=>`<button data-act="pickEmoji" data-e="${e}">${e}</button>`).join('')}</div>`}),
join:()=>({html:head('Unisciti a un gruppo')+`<p class="lead">Inserisci il codice di 6 caratteri che ti ha condiviso l’admin del gruppo.</p><div class="codein">${'<input class="code-in" maxlength="1" autocomplete="off" aria-label="Carattere del codice">'.repeat(6)}</div><p class="hint">${ic('info',14)}Puoi anche aprire direttamente il link di invito.</p>`+btn('pri full','Unisciti','users','join')}),
newGroup:()=>({init:el=>{el._type='amici';el._vis='priv';el._until=null},html:head('Nuovo gruppo')+`<div class="field"><span>Icona del gruppo</span><div class="picks">${[['users','#ff6a1f'],['heart','#ec4899'],['food','#f5a524'],['esplora','#10b3a3'],['movida','#8b5cf6']].map(([i,c],n)=>`<button class="gpick ${n?'':'on'}" data-act="gpick" data-i="${i}" data-c="${c}" style="--c:${c}" aria-label="Icona ${i}">${ic(i,20)}</button>`).join('')}<button class="gpick more" data-act="open" data-s="emoji" aria-label="Scegli un’emoji">${ic('plus',20)}</button></div></div>`+
  field('Nome del gruppo','name','','Es. Amici di Roma, Famiglia…')+field('Descrizione (facoltativa)','desc','','Descrivi il gruppo…',null,true)+
  `<div class="field"><span>Tipo di gruppo</span><div class="tcards"><button class="opt on" data-act="gtype" data-t="amici">${ic('users',20)}<b>Amici</b><small>Tutti possono creare e gestire le tappe.</small><span class="radio">${ic('check',14)}</span></button><button class="opt" data-act="gtype" data-t="community">${ic('globe',20)}<b>Community</b><small>Pubblica o privata. Per strutture, locali ed eventi.</small><span class="radio">${ic('check',14)}</span></button></div></div>
  <div class="field"><span>Visibilità</span><div class="seg vis"><button data-act="vis" data-v="priv">${ic('lock',15)}Privato</button><button data-act="vis" data-v="pub">${ic('globe',15)}Pubblico</button></div><p class="hint" data-vishint style="margin-top:2px">${ic('lock',14)}Solo chi ha il codice invito può entrare, dopo la tua approvazione.</p></div>`+
  fold('who',`<div class="field"><span>Chi può pubblicare</span><div class="opts2"><button class="opt on" data-act="opt" data-w="admins"><span class="tx"><b>Solo admin</b><small>Bacheca ufficiale: pubblicano solo gli admin.</small></span><span class="radio">${ic('check',14)}</span></button><button class="opt" data-act="opt" data-w="all"><span class="tx"><b>Tutti i membri</b><small>Bacheca aperta: ognuno aggiunge le sue tappe.</small></span><span class="radio">${ic('check',14)}</span></button></div></div>`)+
  `<div class="togrow"><span class="xbtn" style="background:var(--white)">${ic('clock')}</span><div class="tx"><b>Accesso a tempo</b><small>Utile per hotel e B&amp;B: i membri escono a scadenza</small></div><button class="switch" data-act="switch" aria-label="Accesso a tempo" aria-pressed="false"></button></div>`+
  fold('until',`<div class="field"><span>Quando scade l’accesso?</span><div class="chips">${[['wk','Fine settimana'],['7','Tra 1 settimana'],['14','Tra 2 settimane']].map(([d,l])=>`<button class="chip uchip" data-act="untilQuick" data-d="${d}" style="--c:var(--or)">${l}</button>`).join('')}<button class="chip uchip" data-act="untilCustom" style="--c:var(--or)">${ic('calendar',15)}<span>Scegli data</span></button></div></div><p class="hint" data-untilsum>${ic('info',14)}Scegli quando scade l’accesso dei membri.</p>`)+
  `<div class="stick">`+btn('pri full','Crea gruppo','plus','newGroupOk')+`</div>`}),
delCommunity:p=>({html:`<h2>Eliminare la community?</h2><p class="lead">Una community non si elimina subito: invia la richiesta e il team la valuta.</p>`+field('Motivo della richiesta','reason','','Es. l’evento è terminato…',null,true)+`<div style="display:grid;gap:10px">${btn('pri full','Invia richiesta',null,'sendDelReq')}${btn('cream full','Annulla',null,'close')}</div>`}),
delReview:()=>({html:`<div class="cf"><span class="cftile ok">${ic('clock',28)}</span><h2>Richiesta in valutazione</h2><p>La community resta attiva finché il team Pathemu non risponde. Riceverai una notifica.</p></div>${btn('pri full','Ho capito',null,'close')}`}),
unknownPlace:()=>({center:true,html:`<h2>Luogo non registrato</h2><p class="lead">Non è ancora su Pathemu. Scrivi l’indirizzo e aggiungilo come nuova tappa.</p>`+field('Indirizzo','addr','','Via, numero civico, città…')+`<div style="display:grid;gap:10px">${btn('pri full','Continua',null,'placeNext')}${btn('cream full','Annulla',null,'close')}</div>`}),
forgot:()=>({html:head('Password dimenticata?')+`<p class="lead">Inserisci l’email del tuo account: ti mandiamo un link per scegliere una nuova password.</p>`+field('Email','mail','','nome@email.com','mail')+btn('pri full','Invia link di reset','mail','sendReset')}),
delAccount:()=>confirmDef({icon:'trash',title:'Eliminare l’account?',body:'Il tuo account e tutti i dati associati verranno eliminati in modo permanente.',cta:'Elimina account',ok(){closeAll();A.logout()}}),
search:()=>({html:head('Cerca')+`<div class="inp">${ic('search')}<input data-search placeholder="Cerca eventi, luoghi…" autocomplete="off"></div><div class="reslist"></div><button class="dashed" data-act="open" data-s="unknownPlace">Non lo trovi? Scrivi l’indirizzo</button>`,init:el=>drawResults(el,'')})
};

/* ---------- motore schede ---------- */
const stack=[];let SC=1;
function openSheet(name,p={}){
  stack.forEach(x=>setBar(x,false));
  const def=SHEETS[name](p),el=document.createElement('section');
  el.className='sheet fresh'+(def.center?' center':'');el._p=p;el._name=name;el._modal=def.modal!==false;el._ok=def.ok;
  el.innerHTML=(def.handle?'<div class="handle grab"><i></i></div>':'')+`<div class="sbody ${def.nopad?'nopad':''}">${def.html}</div>`+(def.extra||'');
  stack.at(-1)?.classList.add('under');
  $('#sheets').append(el);stack.push(el);def.init?.(el);
  el.offsetHeight;el.classList.add('in');setTimeout(()=>el.classList.remove('fresh'),900);sync();
}
function closeSheet(){
  const el=stack.pop();if(!el)return;
  el.classList.remove('in');el.style.transform='';setTimeout(()=>el.remove(),650);
  stack.at(-1)?.classList.remove('under');sync();
}
function closeAll(){while(stack.length)closeSheet()}
function refreshSheet(el){if(!el)return;const d=SHEETS[el._name](el._p);$('.sbody',el).innerHTML=d.html}
function sync(){
  const top=stack.at(-1);
  phone.classList.toggle('modal',!!top&&top._modal);
  const es=stack.find(s=>s._name==='event');
  $$('.mk').forEach(m=>m.classList.toggle('sel',!!es&&m.dataset.id==es._p.id));
  const pan=$('#pan');
  if(es&&ev(es._p.id)){const e=ev(es._p.id),W=phone.clientWidth,H=phone.clientHeight,my=e.y/915*H,mx=e.x/412*W;
    const ty=Math.min(Math.max(H-es.offsetHeight-90,150),H*.42);
    const dy=Math.max(-.28*H,Math.min(.28*H,ty-my)),dx=Math.max(-.13*W,Math.min(.13*W,W/2-mx));
    pan.style.transform=`translate(${dx}px,${dy}px)`}
  else pan.style.transform='';
}
let drag=null;
document.addEventListener('pointerdown',e=>{
  const g=e.target.closest('.grab');if(!g||e.target.closest('button,input,textarea'))return;
  const el=g.closest('.sheet');if(el!==stack.at(-1))return;
  drag={el,y:e.clientY,t:performance.now(),dy:0};el.style.transition='none';
});
document.addEventListener('pointermove',e=>{if(!drag)return;let dy=(e.clientY-drag.y)/SC;if(dy<0)dy/=5;drag.dy=dy;drag.el.style.transform=`translateY(${dy}px)`});
const endDrag=()=>{if(!drag)return;const{el,dy,t}=drag;drag=null;el.style.transition='';const v=dy/(performance.now()-t);
  if(dy>120||(dy>36&&v>.55)){el.style.transform='';closeSheet()}else el.style.transform=''};
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);

/* ---------- pagine ---------- */
const pstack=[];
const PAGES={
groups:()=>{const a=grp(),n=gEvents(a).length,sub=a.personal?'Mappa attiva':isComm(a)?'Community attiva':'Gruppo attivo';
  const title=`<h1><span class="clip">${esc(a.name)}</span>${crown(a)}</h1><p>${sub} · ${isComm(a)?a.members.length+' membri':n+' tappe'}</p>`;
  return `<header class="phead ghead"><button class="bbtn" data-act="toMap" aria-label="Torna alla mappa">${ic('back')}</button>${a.personal?`<div class="gtitle">${title}</div>`:`<button class="gtitle" data-act="open" data-s="groupDetail" data-gid="${a.id}">${title}</button><button class="hbtn" data-act="open" data-s="groupDetail" data-gid="${a.id}" aria-label="Informazioni">${ic('info',19)}</button>`}<button class="hbtn plusb" data-act="open" data-s="newGroup" aria-label="Crea gruppo">${ic('plus',20)}</button></header>
  <div class="pscroll">
  <div class="card ucard"><button class="row g12 grow1" style="min-width:0;text-align:left" data-act="page" data-p="profile" aria-label="Apri il tuo profilo">${avatar(ME)}<div class="tx"><b>${ME}</b><small>Profilo e ranking</small></div></button><button class="mini" data-act="page" data-p="settings">${ic('settings',15)}Impostazioni</button><button class="mini red" data-act="logout" aria-label="Esci">${ic('logout',16)}</button></div>
  <button class="card gcard" data-act="allFavs"><span class="gicon sm" style="background:var(--tint);color:var(--or)">${ic('heart',20)}</span><span class="gtx"><b>Preferiti</b><small>Eventi salvati in tutti i gruppi</small></span>${ic('chevR',20)}</button>
  <div class="seg og three p${['all','g','c'].indexOf(S.gfilter)}"><button data-act="gfilter" data-v="all">Tutti</button><button data-act="gfilter" data-v="g">Gruppi</button><button data-act="gfilter" data-v="c">Community</button></div>
  <div class="glist">${groupCards()}</div>
  <button class="dashed" data-act="open" data-s="join">${ic('plus')}Unisciti a un gruppo esistente</button>
  <button class="dashed" data-act="open" data-s="communities">${ic('search')}Cerca tutte le community</button>
  </div>`},
settings:()=>{const perm=(k,icon,t,d,w,cta)=>`<div class="card scard"><span class="t">${ic(icon,20)}</span><div class="tx"><h2>${t}${S[k]?badge('ATTIVO','ok'):badge('NEGATO','no')}</h2><p>${d}</p>${S[k]?'':`<div class="warn">${ic('info',15)}<span>${w}</span></div><button class="btn sec sm" data-act="perm" data-k="${k}">${ic(icon,16)}${cta}</button>`}</div></div>`;
  return `<header class="phead"><button class="bbtn" data-act="back" aria-label="Indietro">${ic('back')}</button><div><h1>Impostazioni</h1><p>Permessi e preferenze</p></div></header><div class="pscroll">
  <div class="lbl">PREFERENZE APP</div>
  ${perm('notif','bell','Notifiche','Promemoria prima della scadenza degli eventi.','Hai bloccato le notifiche. Sbloccale dalle impostazioni del browser o del telefono.','Abilita notifiche')}
  ${perm('geo','locate','Posizione','Centra la mappa sulla tua posizione.','Hai bloccato la posizione. Senza permesso la mappa non può mostrarti gli eventi vicini.','Abilita posizione')}
  <div class="card scard"><span class="t" style="background:#e0f5f1;color:#10b3a3">${ic('globe',20)}</span><div class="tx"><h2>Lingua</h2><p>Scegli la lingua dell’applicazione.</p><div class="seg ${S.lang==='en'?'b':''}"><button data-act="lang" data-l="it">Italiano</button><button data-act="lang" data-l="en">English</button></div></div></div>
  <div class="lbl">SICUREZZA E PRIVACY</div>
  <div class="card scard"><span class="t" style="background:#e8f1fd;color:#3b82f6">${ic('file',20)}</span><div class="tx"><h2>Documenti legali</h2><p>Informativa sulla privacy e termini di utilizzo.</p><button class="row-btn" data-act="soon" data-m="Informativa sulla privacy">Informativa sulla privacy${ic('chevR',16)}</button><button class="row-btn" data-act="soon" data-m="Termini di utilizzo">Termini di utilizzo${ic('chevR',16)}</button></div></div>
  <div class="card scard"><span class="t" style="background:#efe9ff;color:#8b5cf6">${ic('ban',20)}</span><div class="tx"><h2>Utenti bloccati</h2><p>${S.blocked.length?`Hai bloccato ${S.blocked.map(esc).join(', ')}. Vuoi sbloccarli tutti?`:'Non hai bloccato nessun utente.'}</p>${S.blocked.length?`<button class="btn ghost sm" data-act="unblock">Svuota lista bloccati</button>`:''}</div></div>
  <div class="lbl">AVANZATE</div>
  <div class="card scard"><span class="t" style="background:var(--redp);color:var(--red)">${ic('user',20)}</span><div class="tx"><h2>Account</h2><p>Elimina permanentemente il tuo account e tutti i dati associati.</p><button class="btn danger sm" data-act="open" data-s="delAccount">${ic('trash',16)}Elimina account</button></div></div></div>`},
favs:()=>{const all=S.favScope==='all',cat=S.favCat,l=S.events.filter(e=>S.favs.has(e.id)&&visibleAny(e)&&grp(e.gid)&&(all||e.gid===S.group)&&(cat==='all'||e.cat===cat)),n=l.length;
  const row=e=>`<div class="card fcard" style="--c:${CATS[e.cat].c}"><button class="row g12 grow1" style="min-width:0;text-align:left" data-act="goEvent" data-id="${e.id}"><span class="t">${ic(e.cat,24)}</span><span class="tx"><b>${esc(e.t)}</b><small>${esc(e.addr.split(',').slice(0,2).join(','))} · ${e.km} km</small><em>${CATS[e.cat].n.toUpperCase()} · ${esc(grp(e.gid).name).toUpperCase()}</em></span></button><button class="rbtn fav on" data-act="unfav" data-id="${e.id}" aria-label="Rimuovi dai preferiti">${ic('heart')}</button></div>`;
  return `<header class="phead"><button class="bbtn" data-act="back" aria-label="Indietro">${ic('back')}</button><div><h1>Preferiti</h1><p>${all?'Salvati in tutti i gruppi':'Salvati nel gruppo attivo · '+esc(grp().name)}</p></div></header><div class="pscroll">
  <div class="seg og ${all?'b':''}"><button data-act="favScope" data-v="group">${esc(grp().name)} · attivo</button><button data-act="favScope" data-v="all">Tutti i gruppi</button></div>
  <div class="fchips">${[['all','Tutti','#1e1510'],...['lavoro','popup','food','movida'].map(k=>[k,CATS[k].n,CATS[k].c])].map(([k,l,c])=>`<button class="chip ${cat===k?'on':''}" data-act="favCat" data-k="${k}" style="--c:${c}">${l}</button>`).join('')}</div>
  ${n?`<div class="lbl">${n} ${n===1?'EVENTO SALVATO':'EVENTI SALVATI'}</div>`+l.map(row).join(''):`<p class="empty">Nessun evento salvato.<br>Tocca il cuore nella scheda di un evento per ritrovarlo qui.</p>`}</div>`},
profile:()=>`<header class="phead"><button class="bbtn" data-act="back" aria-label="Indietro">${ic('back')}</button><div><h1>Il tuo profilo</h1><p>fnc_fabio</p></div></header><div class="pscroll">
  <div class="pavatar">${avatar('fnc_fabio','xl')}<h2>fnc_fabio</h2></div>
  <div class="stats">${[[S.events.filter(e=>e.by===ME).length,'tappe'],[S.groups.filter(g=>!g.personal).length,'gruppi'],[12,'preferiti']].map(([n,l])=>`<div class="card stat"><b>${n}</b><span>${l}</span></div>`).join('')}</div>
  <div class="card rank"><small class="k">RANKING · VISIBILE SOLO A TE</small><h3>Livello 4 · Esploratore</h3><div class="bar"><i style="width:64%"></i></div><small>640 punti · ne mancano 360 al livello 5</small></div>
  <div class="lbl">COME CRESCE</div>
  ${[['Tappe pubblicate','+10 punti'],['Tappe salvate da altri','+5 punti'],['Partecipazione nei gruppi','+2 punti']].map(([a,b])=>`<div class="card rule"><span>${a}</span><b>${b}</b></div>`).join('')}
  <p class="hint">Il ranking serve anche a scegliere un nuovo admin quando un gruppo ne resta senza.</p></div>`
};
function pushPage(name,p={}){
  const el=document.createElement('div');el.className='page fresh';el._name=name;el._p=p;el.innerHTML=PAGES[name](p);
  (pstack.at(-1)||$('#home')).classList.add('under');
  $('#pages').append(el);pstack.push(el);el.offsetHeight;el.classList.add('in');setTimeout(()=>el.classList.remove('fresh'),900);
}
function popPage(){const el=pstack.pop();if(!el)return;el.classList.remove('in');setTimeout(()=>el.remove(),600);(pstack.at(-1)||$('#home')).classList.remove('under')}
function popAll(){while(pstack.length)popPage()}
function refreshPages(){pstack.forEach(el=>{const sc=$('.pscroll',el)?.scrollTop||0;el.innerHTML=PAGES[el._name](el._p);const n=$('.pscroll',el);if(n)n.scrollTop=sc})}

/* ---------- mappa ---------- */
const visible=e=>visibleAny(e)&&(S.filter==='all'||e.cat===S.filter||S.filters.find(f=>f.id===S.filter)?.cats.includes(e.cat));
function mkHtml(e){return `<svg class="pin" viewBox="0 0 44 54"><path d="M22 51.500C22 51.500 3.500 35 3.500 21.500a18.500 18.500 0 0 1 37 0C40.500 35 22 51.500 22 51.500z" fill="${CATS[e.cat].c}" stroke="#fff" stroke-width="2.500"/></svg>${ic(e.cat,19)}`}
function addMarker(e){const b=document.createElement('button');b.className='mk off';b.dataset.act='marker';b.dataset.id=e.id;b.setAttribute('aria-label',e.t);b.style.left=e.x/4.12+'%';b.style.top=e.y/9.15+'%';b.innerHTML=mkHtml(e);$('#pan').append(b);return b}
function applyFilter(){$$('.mk').forEach(m=>{const e=ev(m.dataset.id);m.classList.toggle('off',!S.shown||!e||!visible(e))});$('#fil').classList.toggle('on',S.filter!=='all')}
function removeEvent(id){const m=$(`.mk[data-id="${id}"]`);S.events=S.events.filter(e=>e.id!=id);S.favs.delete(+id);if(m){m.classList.add('off');setTimeout(()=>m.remove(),500)}refreshAll()}
function renderMarkers(){$$('.mk').forEach(m=>m.remove());S.events.filter(e=>e.gid===S.group).slice(0,9).forEach(addMarker);void $('#pan').offsetHeight;applyFilter()}
function setGroup(id){if(id===S.group)return;S.group=id;updateSw();renderMarkers()}
function groupCards(){const f=S.gfilter,l=S.groups.filter(g=>g.id!==S.group&&(f==='all'||(f==='c')===isComm(g)));
  return l.map(g=>`<button class="card gcard" data-act="group" data-id="${g.id}">${gicon(g)}<span class="gtx"><b>${esc(g.name)}${crown(g)}</b><span class="row g8 wrap">${g.personal?badge('PERSONALE','per'):isComm(g)?badge('COMMUNITY','neu'):g.until?badge('ACCESSO FINO AL '+fmtD(g.until).toUpperCase(),'neu'):badge(g.vis==='pub'?'PUBBLICO':'PRIVATO','neu')}<small>${isComm(g)?g.members.length+' membri':gEvents(g).length+' tappe'}</small></span></span>${ic('chevR',20)}</button>`).join('')||'<p class="empty slim">Nessun altro elemento in questo filtro.</p>'}
function drawMembers(el,q){const g=grp(el._p.gid),l=ordered(g).filter(m=>m.toLowerCase().includes(q.trim().toLowerCase()));$('.reslist',el).innerHTML=l.slice(0,40).map(m=>memberRow(g,m)).join('')||`<p class="empty slim">Nessun membro trovato.</p>`}
const PUBLIC=[{n:'Lineri Eventi',m:128},{n:'Catania Food Lovers',m:342},{n:'Ortigia Live',m:96}];
function drawCommunities(el,q){const l=PUBLIC.filter(c=>c.n.toLowerCase().includes(q.trim().toLowerCase()));$('.reslist',el).innerHTML=l.map(c=>{const g=S.groups.find(x=>x.name===c.n);return `<button class="card gcard" data-act="openCommunity" data-n="${c.n}">${gicon(g||{col:['#10b3a3','#3b82f6'],icon:'heart'},'sm')}<span class="gtx"><b>${c.n}</b><small>${g?g.members.length:c.m} membri · ${g?'ne fai parte':'tocca per unirti'}</small></span>${ic(g?'chevR':'plus',20)}</button>`}).join('')||`<p class="empty slim">Nessuna community trovata.</p>`}
function dropMember(g,m){g.members=g.members.filter(x=>x!==m);g.active?.delete(m);delete g.admins?.[m]}
function leave(g){(S.left=S.left||[]).push(g);S.groups=S.groups.filter(x=>x!==g);closeAll();if(S.group===g.id){S.group='g1';updateSw();renderMarkers()}refreshPages()}
function refreshAll(){stack.forEach(s=>{if(['groupDetail','members','events'].includes(s._name)&&grp(s._p.gid)){const sb=$('.sbody',s),y=sb.scrollTop;refreshSheet(s);sb.scrollTop=y}else if(s._name==='msearch')drawMembers(s,$('input',s).value)});refreshPages()}
function updateSw(){$('#sw').innerHTML=`<span class="av">${grp().emoji||ic(grp().icon,20)}</span><span><small>${isComm(grp())?'COMMUNITY ATTIVA':grp().personal?'MAPPA ATTIVA':'GRUPPO ATTIVO'}</small><b>${esc(grp().name)}</b></span>${ic('chevD',16)}`}
function renderMenu(){
  const row=(id,icon,label,c)=>`<button class="voce ${S.filter===id?'on':''}" data-act="setFilter" data-f="${id}" style="--c:${c}"><span class="t">${ic(icon,17)}</span>${esc(label)}<span class="ck">${ic('check',16)}</span></button>`;
  $('#menu').innerHTML=`<header><span>FILTRA PER</span><button data-act="editFilters">${ic('pencil',13)}Modifica</button></header>`+row('all','layers','Tutti','#ff6a1f')+Object.entries(CATS).map(([k,c])=>row(k,k,c.n,c.c)).join('')+S.filters.map(f=>row(f.id,'sliders',f.name,'#1e1510')).join('')+`<hr><button class="voce" data-act="newFilter" style="--c:#ee5410;color:var(--or2)"><span class="t">${ic('plus',17)}</span>Crea filtro</button>`;
  const kids=[...$('#menu').children];kids.forEach((x,k)=>x.style.setProperty('--i',kids.length-1-k));
}
function openEvent(id){const e=ev(id);if(!e||!grp(e.gid))return;setGroup(e.gid);if(!$(`.mk[data-id="${e.id}"]`)){addMarker(e);void $('#pan').offsetHeight}applyFilter();if(!visible(e)){S.filter='all';applyFilter();renderMenu()}closeAll();openSheet('event',{id:e.id})}
function drawCal(el,dir=0){
  const v=el._v,first=(new Date(v.y,v.m,1).getDay()+6)%7,n=new Date(v.y,v.m+1,0).getDate(),td=iso(new Date());let cells='<span></span>'.repeat(first);
  for(let d=1;d<=n;d++){const s=`${v.y}-${pad(v.m+1)}-${pad(d)}`;cells+=`<button class="day ${s===v.sel?'sel':''} ${s===td?'today':''}" ${s<td?'disabled':''} data-act="day" data-d="${s}">${d}</button>`}
  $('.cal',el).innerHTML=`<div class="row between"><button class="xbtn" data-act="calNav" data-d="-1" aria-label="Mese precedente">${ic('back')}</button><b class="month">${MESI[v.m]} ${v.y}</b><button class="xbtn" data-act="calNav" data-d="1" aria-label="Mese successivo">${ic('chevR')}</button></div><div class="wd">${[...'LMMGVSD'].map(x=>`<span>${x}</span>`).join('')}</div><div class="days ${dir>0?'sl':dir<0?'sr':''}">${cells}</div>`;
}
function drawResults(el,q){const ql=q.toLowerCase(),list=S.events.filter(e=>e.gid===S.group&&visibleAny(e)&&(e.t+' '+e.addr+' '+CATS[e.cat].n).toLowerCase().includes(ql)),places=q.trim()?PLACES.filter(x=>(x.n+' '+x.c).toLowerCase().includes(ql)):[];
  const evs=list.map(e=>`<button class="res" data-act="goEvent" data-id="${e.id}" style="--c:${CATS[e.cat].c}"><span class="t">${ic(e.cat,20)}</span><span><b>${esc(e.t)}</b><small>${esc(e.addr.split(',').slice(0,2).join(','))} · ${e.km} km</small></span></button>`).join('');
  const pl=places.map(x=>`<div class="res place"><span><b>${x.n}</b><small>${x.c} · ${x.km} km</small></span><button class="plus" data-act="addPlace" data-n="${x.n}" data-a="${x.n}, ${x.c}" aria-label="Aggiungi ${x.n}">${ic('plus',22)}</button></div>`).join('');
  $('.reslist',el).innerHTML=(places.length&&list.length?`<div class="lbl" style="margin:6px 0">LUOGHI</div>`+pl+`<div class="lbl" style="margin:14px 0 6px">I TUOI EVENTI</div>`+evs:pl+evs)||`<p class="empty" style="padding:40px 10px">Nessun risultato per “${esc(q)}”.</p>`}
const visibleAny=e=>!S.blocked.includes(e.by)&&published(e);
let tt;function toast(m){const el=$('#toast');el.textContent=m;el.classList.add('in');clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('in'),2400)}
const shake=el=>{el.classList.remove('shake');el.offsetHeight;el.classList.add('shake');$('input,textarea',el)?.focus({preventScroll:true})};
const ctx=t=>t.closest('.sheet')?._p||stack.at(-1)?._p||{};
const val=(sh,n)=>$(`[name="${n}"]`,sh)?.value.trim()||'';

/* ---------- nuovo gruppo: visibilità e scadenza ---------- */
function setVis(sh){
  const comm=sh._type==='community',v=sh._vis,seg=$('.seg.vis',sh);
  seg.classList.toggle('b',v==='pub');$('[data-fold="who"]',sh).classList.toggle('open',comm);$('.stick .btn span',sh).textContent=comm?'Crea community':'Crea gruppo';
  $('[data-vishint]',sh).innerHTML=v==='pub'?`${ic('globe',14)}${comm?'Chiunque può trovare la community e unirsi.':'Il gruppo è visibile a tutti e chiunque può unirsi.'}`:`${ic('lock',14)}${comm?'Si entra solo dopo l’approvazione di un admin.':'Solo chi ha il codice invito può entrare, dopo la tua approvazione.'}`;
}
function setUntil(sh,d,chip){
  sh._until=d;const sb=$('.sbody',sh);setTimeout(()=>sb.scrollTo({top:sb.scrollHeight,behavior:'smooth'}),80);
  $$('.uchip',sh).forEach(c=>c.classList.toggle('on',!!d&&c===chip));
  $('[data-act="untilCustom"] span',sh).textContent=d&&chip&&chip.dataset.act==='untilCustom'?fmtD(d):'Scegli data';
  $('[data-untilsum]',sh).innerHTML=d?`${ic('check',14)}Gli accessi scadono il ${fmtD(d)}: i membri escono in automatico.`:`${ic('info',14)}Scegli quando scade l’accesso dei membri.`;
}

/* ---------- azioni ---------- */
const A={
login(){phone.classList.add('authed');document.activeElement?.blur();setTimeout(()=>{S.shown=true;$$('.mk').forEach((m,i)=>setTimeout(()=>{const e=ev(m.dataset.id);if(e&&visible(e))m.classList.remove('off')},i*70))},380)},
logout(){closeAll();phone.classList.remove('authed');setTimeout(()=>{popAll();S.shown=false;applyFilter()},750)},
tab(t){const up=t.dataset.t==='up';$('#ltabs').classList.toggle('b',up);$('#lname').classList.toggle('open',up);$('#lcta').textContent=up?'Crea account':'Log in';$('#llink').textContent=up?'Hai già un account? Accedi':'Forgot Password?'},
forgotOrLogin(){$('#ltabs').classList.contains('b')?A.tab({dataset:{t:'in'}}):openSheet('forgot')},
sendReset(t){const sh=t.closest('.sheet');if(!val(sh,'mail').includes('@'))return shake($('.inp',sh));closeSheet();toast('Link inviato. Controlla la tua email.')},
close(){closeSheet()},
scrim(){closeSheet()},
open(t){const s=t.dataset.s,p={...ctx(t)};if(t.dataset.gid)p.gid=t.dataset.gid;if(s==='add'&&!canPublish(grp()))return toast('In questa community pubblicano solo gli admin');$('#menu').classList.remove('in');openSheet(s,p)},
page(t){$('#menu').classList.remove('in');closeAll();pushPage(t.dataset.p,{gid:t.dataset.gid})},
back(){popPage()},
toMap(){closeAll();popAll()},
allFavs(){S.favScope='all';S.favCat='all';pushPage('favs')},
gfilter(t){S.gfilter=t.dataset.v;const s=t.parentElement;s.classList.remove('p0','p1','p2');s.classList.add('p'+['all','g','c'].indexOf(S.gfilter));$('.glist',s.closest('.page')).innerHTML=groupCards()},
member(t){openSheet('member',{gid:t.dataset.gid,m:t.dataset.m})},
kick(t){const p=t.closest('.sheet')._p,g=grp(p.gid);dropMember(g,p.m);closeSheet();refreshAll();toast(`${p.m} è stato rimosso`)},
editEv(t){openSheet('edit',{id:t.dataset.id})},
gvis(t){const sh=t.closest('.sheet'),g=grp(sh._p.gid);if(g.vis===t.dataset.v)return;g.vis=t.dataset.v;t.parentElement.classList.toggle('b',g.vis==='priv');setTimeout(refreshAll,420)},
openCommunity(t){const n=t.dataset.n;let g=S.groups.find(x=>x.name===n)||(S.left||[]).find(x=>x.name===n&&x.type==='community');if(g&&!S.groups.includes(g)){g.admin=false;S.groups.push(g);toast('Ti sei unito a '+n)}if(!g){const l=popolo(['giulia.s',ME],96);g={id:'g'+S.nid++,name:n,icon:'heart',col:['#10b3a3','#3b82f6'],type:'community',vis:'pub',members:l,active:new Set(l.slice(0,2)),code:'ORT5LV',who:'admins',admins:{'giulia.s':'1 set'}};S.groups.push(g);toast('Ti sei unito a '+n)}closeAll();setGroup(g.id);refreshPages()},
pickEmoji(t){closeSheet();const sh=stack.at(-1),b=$('.gpick.more',sh);sh._emoji=t.dataset.e;b.textContent=t.dataset.e;$$('.gpick',sh).forEach(g=>g.classList.toggle('on',g===b))},
mapTap(){$('#menu').classList.remove('in');if(stack.at(-1)?._name==='event')closeAll()},
marker(t){$('#menu').classList.remove('in');if(stack.at(-1)?._p.id==t.dataset.id)return;openEvent(t.dataset.id)},
locate(){closeAll();const m=$('#me');m.classList.remove('ping');m.offsetHeight;m.classList.add('ping')},
menu(){$('#menu').classList.toggle('in')},
setFilter(t){S.filter=t.dataset.f;renderMenu();applyFilter();setTimeout(()=>$('#menu').classList.remove('in'),220)},
editFilters(){const f=S.filters.find(x=>x.id===S.filter)||S.filters[0];if(!f)return toast('Non hai ancora filtri personalizzati');$('#menu').classList.remove('in');openSheet('filter',{fid:f.id})},
newFilter(){$('#menu').classList.remove('in');openSheet('filter',{})},
saveFilter(t){const sh=t.closest('.sheet'),name=val(sh,'name'),cats=$$('.chip.on',sh).map(c=>c.dataset.cat);if(!name)return shake($('.inp',sh));if(!cats.length)return shake($('.chips',sh));
  let f=S.filters.find(x=>x.id===sh._p.fid);if(f){f.name=name;f.cats=cats}else{f={id:'f'+S.nid++,name,cats};S.filters.push(f)}S.filter=f.id;closeSheet();renderMenu();applyFilter();toast(`Filtro “${name}” attivo`)},
chip(t){const b=t.closest('.chips');if(b.dataset.multi)t.classList.toggle('on');else $$('.chip',b).forEach(c=>c.classList.toggle('on',c===t))},
opt(t){$$('.opt',t.parentElement).forEach(o=>o.classList.toggle('on',o===t))},
fold(t){const f=$(`[data-fold="${t.dataset.k}"]`,t.closest('.sheet'));const o=f.classList.toggle('open');t.classList.toggle('set',o);if(o)setTimeout(()=>$('input,textarea',f).focus({preventScroll:true}),300)},
deadline(t){const sh=t.closest('.sheet');openSheet('deadline',{value:sh._dl,onSet:d=>{sh._dl=d;t.classList.toggle('set',!!d);$('span',t).textContent=d?'Scade il '+fmtD(d):'Imposta scadenza'}})},
calNav(t){const sh=t.closest('.sheet'),v=sh._v,d=+t.dataset.d;v.m+=d;if(v.m<0){v.m=11;v.y--}if(v.m>11){v.m=0;v.y++}drawCal(sh,d)},
day(t){const sh=t.closest('.sheet');sh._v.sel=t.dataset.d;$$('.day',sh).forEach(x=>x.classList.toggle('sel',x===t))},
dlOk(t){const sh=t.closest('.sheet');if(!sh._v.sel)return shake($('.days',sh));sh._p.onSet(sh._v.sel);closeSheet()},
dlClear(t){t.closest('.sheet')._p.onSet(null);closeSheet()},
saveEdit(t){const sh=t.closest('.sheet'),e=ev(sh._p.id),title=val(sh,'title');if(!title)return shake($('.inp',sh));
  e.t=title;e.cat=$('.chip.on',sh).dataset.cat;e.note=val(sh,'note');e.link=val(sh,'link').replace(/^https?:\/\/(www\.)?/,'');e.deadline=sh._dl;
  const m=$(`.mk[data-id="${e.id}"]`);if(m)m.innerHTML=mkHtml(e);closeSheet();if(stack.at(-1)?._name==='event')refreshSheet(stack.at(-1));applyFilter();refreshAll();toast('Modifiche salvate')},
create(t){const sh=t.closest('.sheet'),title=val(sh,'title');if(!title)return shake($('.inp',sh));if(!canPublish(grp()))return toast('In questa community pubblicano solo gli admin');
  const e={id:S.nid++,gid:S.group,t:title,cat:$('.chip.on',sh).dataset.cat,x:70+Math.random()*190,y:230+Math.random()*420,addr:val(sh,'addr')||'Lineri, Misterbianco CT',km:(0.5+Math.random()*2).toFixed(1).replace('.',','),by:ME,note:val(sh,'note'),link:val(sh,'link').replace(/^https?:\/\/(www\.)?/,''),deadline:sh._dl};
  S.events.push(e);if(!visible(e)){S.filter='all';renderMenu()}closeAll();const m=addMarker(e);applyFilter();m.classList.add('off');setTimeout(()=>m.classList.remove('off'),350);toast('Evento creato')},
copyHere(t){const sh=t.closest('.sheet'),o=$('.opt.on',sh);if(!o)return closeSheet();S.events.push({...ev(sh._p.id),id:S.nid++,gid:o.dataset.id,by:ME});closeSheet();toast(`Copiato in “${grp(o.dataset.id).name}”`)},
shareTo(t){if(t.dataset.l==='Copia link')return A.copyLink(t);closeSheet();toast(`Condiviso con ${t.dataset.l}`)},
copyLink(t){const v=$('input[readonly]',t.closest('.sheet')).value;try{navigator.clipboard.writeText(v).catch(()=>{})}catch(e){}closeSheet();toast('Link copiato')},
sendReport(t){const sh=t.closest('.sheet');if(!$('.opt.on',sh))return shake($('.opt',sh).parentElement);closeSheet();toast('Segnalazione inviata. Grazie!')},
ok(t){t.closest('.sheet')._ok()},
fav(t){const id=ctx(t).id,on=!S.favs.has(id);on?S.favs.add(id):S.favs.delete(id);t.classList.toggle('on',on);t.classList.remove('pop');t.offsetHeight;if(on)t.classList.add('pop');toast(on?'Salvato nei preferiti':'Rimosso dai preferiti')},
unfav(t){S.favs.delete(+t.dataset.id);refreshPages()},
abar(t){const sh=t.closest('.sheet');setBar(sh,!$('.abar',sh).classList.contains('open'))},
goEvent(t){const id=t.dataset.id,wait=pstack.length||stack.length?320:0;closeAll();popAll();setTimeout(()=>openEvent(id),wait)},
group(t){setGroup(t.dataset.id);refreshPages();toast(`Mappa attiva: ${grp().name}`)},
copyCode(t){const g=grp(ctx(t).gid);try{navigator.clipboard.writeText(g.code).catch(()=>{})}catch(e){}toast('Codice copiato')},
regen(t){const sh=t.closest('.sheet'),g=grp(sh._p.gid);g.code=Array.from({length:6},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random()*32|0]).join('');const c=$('.code',sh);c.textContent=g.code;$('.c2',sh).textContent=g.code;c.classList.remove('flip');c.offsetHeight;c.classList.add('flip')},
join(t){const sh=t.closest('.sheet');if($$('.code-in',sh).map(i=>i.value).join('').length<6)return shake($('.codein',sh));closeSheet();toast('Richiesta inviata: entrerai dopo l’approvazione dell’admin')},
gpick(t){$$('.gpick',t.parentElement).forEach(g=>g.classList.toggle('on',g===t))},
gtype(t){const sh=t.closest('.sheet');$$('.tcards .opt',sh).forEach(o=>o.classList.toggle('on',o===t));sh._type=t.dataset.t;setVis(sh)},
vis(t){const sh=t.closest('.sheet');if(sh._type==='community')return;sh._vis=t.dataset.v;setVis(sh)},
switch(t){const sh=t.closest('.sheet'),on=t.classList.toggle('on'),f=$('[data-fold="until"]',sh);t.setAttribute('aria-pressed',on);if(f){f.classList.toggle('open',on);if(on)setTimeout(()=>{const sb=$('.sbody',sh);sb.scrollTo({top:sb.scrollHeight,behavior:'smooth'})},470)}},
untilQuick(t){const sh=t.closest('.sheet'),d=new Date(),k=t.dataset.d;d.setDate(d.getDate()+(k==='wk'?((7-d.getDay())%7||7):+k));setUntil(sh,iso(d),t)},
untilCustom(t){const sh=t.closest('.sheet');openSheet('deadline',{value:sh._until,title:'Scadenza accesso',hint:'Dopo questa data i membri escono dal gruppo.',onSet:d=>setUntil(sh,d,d?t:null)})},
newGroupOk(t){const sh=t.closest('.sheet'),name=val(sh,'name');if(!name)return shake($$('.inp',sh)[0]);const timed=$('.switch',sh).classList.contains('on');if(timed&&!sh._until){const f=$('[data-fold="until"]',sh);const sb=$('.sbody',sh);sb.scrollTo({top:sb.scrollHeight,behavior:'smooth'});shake($('.field',f));return toast('Scegli quando scade l’accesso')}const k=$('.gpick.on',sh),em=k.classList.contains('more');
  S.groups.push({id:'g'+S.nid++,name,icon:em?'users':k.dataset.i,emoji:em?sh._emoji:null,col:em?['#ffb547','#ff7a2f']:[k.dataset.c,k.dataset.c],members:[ME],active:new Set([ME]),code:'NEW'+(100+Math.random()*900|0),admin:true,type:sh._type,vis:sh._vis,until:timed?sh._until:null,admins:{},...(sh._type==='community'?{who:$('.opt.on[data-w]',sh)?.dataset.w||'admins',pin:'Scrivi qui un messaggio da fissare in alto.'}:{})});closeSheet();refreshPages();toast(`${sh._type==='community'?'Community':'Gruppo'} “${name}” ${sh._type==='community'?'creata':'creato'}`)},
favScope(t){S.favScope=t.dataset.v;refreshPages()},
favCat(t){S.favCat=t.dataset.k;refreshPages()},
who(t){const g=grp(t.closest('.sheet')._p.gid);if(g.who===t.dataset.v)return;g.who=t.dataset.v;t.parentElement.classList.toggle('b',g.who==='all');setTimeout(()=>{refreshAll();renderMarkers()},420);toast(g.who==='all'?'Ora possono pubblicare tutti i membri':'Ora pubblicano solo gli admin')},
makeAdmin(t){const p=t.closest('.sheet')._p,g=grp(p.gid),d=new Date();g.admins=g.admins||{};g.admins[p.m]=d.getDate()+' '+MESI[d.getMonth()].slice(0,3).toLowerCase();closeSheet();refreshAll();toast(`${p.m} è ora admin`)},
sendDelReq(t){const sh=t.closest('.sheet'),g=grp(sh._p.gid);if(!val(sh,'reason'))return shake($('.inp',sh));g.delReq=true;closeSheet();openSheet('delReview',{gid:g.id});refreshAll()},
addPlace(t){closeAll();openSheet('add',{t:t.dataset.n,addr:t.dataset.a})},
placeNext(t){const sh=t.closest('.sheet'),a=val(sh,'addr');if(!a)return shake($('.inp',sh));closeAll();openSheet('add',{addr:a})},
perm(t){S[t.dataset.k]=true;refreshPages();toast(t.dataset.k==='notif'?'Notifiche attive':'Posizione attiva')},
lang(t){S.lang=t.dataset.l;t.parentElement.classList.toggle('b',S.lang==='en')},
unblock(){S.blocked=[];applyFilter();refreshAll();toast('Lista bloccati svuotata')},
soon(t){toast(`${t.dataset.m}: non incluso nel prototipo`)}
};
document.addEventListener('click',e=>{if(!e.target.closest('.abar,.dots'))stack.forEach(x=>setBar(x,false));const t=e.target.closest('[data-act]');if(t&&A[t.dataset.act])A[t.dataset.act](t,e)});
document.addEventListener('input',e=>{const t=e.target;
  if(t.matches('[data-search]'))drawResults(t.closest('.sheet'),t.value);
  if(t.matches('[data-msearch]'))drawMembers(t.closest('.sheet'),t.value);
  if(t.matches('[data-csearch]'))drawCommunities(t.closest('.sheet'),t.value);
  if(t.matches('.code-in')){t.value=t.value.toUpperCase();if(t.value)t.nextElementSibling?.focus()}});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(setBar(stack.at(-1),false))return;if(stack.length)closeSheet();else if($('#menu').classList.contains('in'))$('#menu').classList.remove('in');else popPage()}
  if(e.key==='Backspace'&&e.target.matches?.('.code-in')&&!e.target.value)e.target.previousElementSibling?.focus();
  if(e.key==='Enter'&&e.target.closest?.('#login'))A.login()});

/* ---------- avvio ---------- */
function fit(){const m=innerWidth<=480;SC=m?1:Math.min(1,(innerHeight-32)/915,(innerWidth-32)/412);document.documentElement.style.setProperty('--s',SC)}
addEventListener('resize',fit);fit();
$('#loc').innerHTML=ic('locate',22);$('#fil').innerHTML=ic('sliders',22);$('#add').innerHTML=ic('plus',28);
$('#srch').innerHTML=ic('search',20)+'Cerca eventi, luoghi…';
$('#lnameIcon').insertAdjacentHTML('afterbegin',ic('user'));$('#lmailIcon').insertAdjacentHTML('afterbegin',ic('mail'));$('#lpwIcon').insertAdjacentHTML('afterbegin',ic('lock'));
renderMarkers();updateSw();renderMenu();
