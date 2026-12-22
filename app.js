
const KEY="ecrf-encuesta-boceto-v11";
let BANDS=[["Muy insatisfecho","1"],["Insatisfecho","2"],["Ni satisfecho ni insatisfecho","3"],["Satisfecho","4"],["Muy satisfecho","5"]];
const SCALE=[["😟","Muy mala"],["🙁","Mala"],["😐","Regular"],["🙂","Buena"],["😍","Excelente"]];
const ROWS=["CALIDAD: ¿Qué tan conforme quedó con el servicio brindado?","OPORTUNIDAD: ¿Su requerimiento fue atendido en el tiempo esperado?","COMUNICACIÓN: ¿Cómo considera la coordinación y comunicación del personal del ECRF durante la atención?","En general, ¿qué tan satisfecho se encuentra con el servicio recibido?"];
const MTXT="Seleccione una única opción por cada criterio evaluado de acuerdo a su nivel de satisfacción";
const ITXT="¿Qué aspectos debemos mejorar para elevar su satisfacción respecto al servicio brindado por el ECRF?";
function areaQs(p){return [{id:p+"_m",type:"matrix",text:MTXT,rows:[...ROWS],req:1},{id:p+"_t",type:"text",text:ITXT,hint:"(No es obligatorio)"}]}
const FORMATO={codigo:"GPFO0410",revision:"04",aprobado:"JECRF",fecha:"2026.06.17",titulo:"ENCUESTA DE SATISFACCIÓN DEL CLIENTE ISO 9001-ECRF",equipo:"EQUIPO CONTROL Y REDUCCIÓN DE FUGAS"};
function seed(){
  const areas=[
    {id:"fugas",name:"Detección de Fugas No Visibles",icon:"💧",proc:"PROCESO DETECCION FUGAS NO VISIBLES - ECRF",pbold:"Detección de Fugas No Visibles en redes de distribución secundaria y conexiones domiciliarias de agua potable.",ptext:"",qs:areaQs("f")},
    {id:"macro",name:"Control de Macromedición",icon:"📊",proc:"PROCESO MACROMEDICION - ECRF",pbold:"Control de Macromedición en Centros de Servicios.",ptext:"",qs:areaQs("m")},
    {id:"sectores",name:"Control de Sectores",icon:"🧭",proc:"PROCESO SECTORES - ECRF",pbold:"Control de Sectores",ptext:"",qs:areaQs("s")},
    {id:"catint",name:"Catastro Interferencias",icon:"🗺️",proc:"PROCESO CATASTRO INTERFERENCIAS - ECRF",pbold:"Catastro Interferencias",ptext:": Atención de información catastral.",qs:areaQs("ci")},
    {id:"catop",name:"Catastro Operativo",icon:"📐",proc:"PROCESO CATASTRO OPERATIVO - ECRF",pbold:"Catastro Operativo",ptext:": Recepción de expedientes de obras recepcionadas.",qs:areaQs("co")},
    {id:"catsis",name:"Catastro Sistematizado",icon:"🖥️",proc:"PROCESO CATASTRO SISTEMATIZADO - ECRF",pbold:"Catastro Sistematizado",ptext:": Supervisión GIS (Atención de generación y posteo de réplicas GIS)",qs:areaQs("cs")}];
  const A=(f,m,s=0,ci=0,co=0,cs=0)=>({fugas:f,macro:m,sectores:s,catint:ci,catop:co,catsis:cs});
  const users=[
    {email:"carlos",ficha:"15481",name:"CARLOS",role:"encuestado",acc:A(0,1)},
    {email:"jaime",ficha:"15482",name:"JAIME",role:"encuestado",acc:A(1,1)},
    {email:"ana",ficha:"15483",name:"ANA",role:"encuestado",acc:A(1,1,1,1,0,0)},
    {email:"luis",usr:"luis",pw:"Luis2026",areas:["fugas"],cel:"998 322 327",name:"LUIS DÁVILA LLONTOP",role:"supervisor",acc:A(0,0)},
    {email:"gustavo",usr:"gustavo",pw:"Gustavo2026",areas:["fugas"],cel:"970 957 656",name:"GUSTAVO QUISPE ALCARRAZ",role:"supervisor",acc:A(0,0)},
    {email:"supervisor",ficha:"20001",usr:"supervisor",pw:"Super2026",areas:["macro"],cel:"912 345 678",name:"ROSA PÉREZ DÍAZ",role:"supervisor",acc:A(0,0)},
    {email:"admin",ficha:"30001",usr:"admin",pw:"Admin2026",name:"ADMINISTRADOR",role:"administrador",acc:A(0,0)}];
  const r=(u,a,p,v,t,d)=>({email:u,area:a,ans:{[p+"_m_0"]:v[0],[p+"_m_1"]:v[1],[p+"_m_2"]:v[2],[p+"_m_3"]:v[3],[p+"_t"]:t},ts:d});
  const periods=[
    {id:"2026-06",label:"Junio 2026",open:false,
     prof:{carlos:{ger:"Gerencia de ejemplo A",eq:"ECRF",ficha:"15481"},jaime:{ger:"Gerencia de ejemplo A",eq:"ECRF",ficha:"15482"},ana:{ger:"Gerencia de ejemplo B",eq:"GPDP",ficha:"15483"}},
     res:[r("carlos","macro","m",[4,3,4,4],"Más rapidez en los reportes.","2026-06-20"),r("jaime","fugas","f",[5,4,5,5],"Todo bien.","2026-06-20"),r("jaime","macro","m",[3,3,4,3],"","2026-06-20"),
      r("ana","fugas","f",[4,4,4,4],"","2026-06-21"),r("ana","macro","m",[5,4,5,5],"","2026-06-21"),r("ana","sectores","s",[4,5,4,4],"","2026-06-21"),r("ana","catint","ci",[3,4,3,3],"Actualizar planos antiguos.","2026-06-21")]},
    {id:"2026-12",label:"Diciembre 2026",open:true,prof:{},res:[]}];
  return {formato:{...FORMATO},templates:{},padron:[{ficha:"15481",nombre:"Carlos Demo Quispe"},{ficha:"15482",nombre:"Jaime Demo Ramos"},{ficha:"15483",nombre:"Ana Demo Flores"},{ficha:"15484",nombre:"María Demo Torres"},{ficha:"15485",nombre:"Luis Demo Pérez"}],areas,users,periods,gerencias:[{n:"Gerencia de ejemplo A",eq:["ECRF","EEP","ETM"]},{n:"Gerencia de ejemplo B",eq:["GPDP","EMA"]},{n:"Gerencia de ejemplo C",eq:["EQ1","EQ2"]}]};
}
const API=String(window.ECRF_API||"").trim(),REMOTE=!!API;
async function call(action,payload){
  const r=await fetch(API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action,...payload})});
  if(!r.ok)throw new Error("No se pudo conectar con el servidor.");return r.json()}
function cleanSeed(){const s=seed();s.vigencia=[];s.padron=[];s.users=[];s.gerencias=[];s.templates={};s.periods=[{id:"p0",label:"",open:false,prof:{},res:[]}];return s}
let S;
if(REMOTE)S=cleanSeed();else{try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.areas||!S.padron)S=seed();}
S.templates=S.templates||{};S.formato=S.formato||{...FORMATO};
const todayS=()=>new Date(Date.now()-5*3600e3).toISOString().slice(0,10);
const addDays=(d,n)=>new Date(new Date(d+"T00:00:00Z").getTime()+n*864e5).toISOString().slice(0,10);
if(!S.vigencia)S.vigencia=REMOTE?[]:[{d:todayS(),h:addDays(todayS(),60),l:"Ronda de prueba"}];
const MESES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const fmtD=d=>{const m=String(d||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?(+m[3])+" de "+MESES[+m[2]-1]+" de "+m[1]:""};
function vigInfo(){
  if(REMOTE&&U.vig)return U.vig;
  const hoy=todayS(),rg=(S.vigencia||[]).filter(x=>x.d&&x.h);let activa=false,prox="";
  rg.forEach(x=>{if(x.d<=hoy&&hoy<=x.h)activa=true;else if(x.d>hoy&&(!prox||x.d<prox))prox=x.d});
  return {activa,hoy,proxima:prox,hayRangos:rg.length>0}}
function expiredHTML(){
  const v=vigInfo(),t=v.hayRangos?"LA ENCUESTA HA EXPIRADO":"LA ENCUESTA ESTÁ INACTIVA";
  const sub=v.hayRangos?(v.proxima?`Volverá a estar disponible el ${fmtD(v.proxima)}.`:"El plazo para responderla ya finalizó."):"Por el momento no hay un plazo habilitado para responderla.";
  return `<div style="text-align:center;padding:70px 10px 40px"><div style="font-size:72px">⏰</div>
  <h1 style="font-size:clamp(30px,6vw,54px);margin:14px 0 10px;color:#b03a2e;letter-spacing:.5px">${t}</h1>
  <p style="font-size:20px;color:#444;margin:0 0 8px">${sub}</p>
  <p style="color:#777">Si necesita responderla, comuníquese con el equipo ECRF.</p></div>`}
if(!S.formatos||!S.formatos.length){S.formatos=[makeFormatoFromState()];S.fvAct=S.formatos[0].id}
S.oldAreas=S.oldAreas||[];applyBandsOnly();syncEnc();
let lastSec={},saveT=null,saving=false;
const setSv=t=>{const e=document.getElementById("svst");if(e)e.textContent=t;U.sv=t};
function secData(){
  const enc=S.users.filter(u=>u.role==="encuestado"&&!u.ex),acc={};
  enc.forEach(u=>{acc[u.ficha]=Object.keys(u.acc||{}).filter(k=>u.acc[k])});
  return {padron:{padron:S.padron,acc},gerencias:S.gerencias,
    users:S.users.filter(u=>u.role!=="encuestado").map(u=>({id:u.id0||u.usr,usr:u.usr,pw:u.pw||"",name:u.name,role:u.role,cel:u.cel||"",areas:u.areas||[]})),
    config:{areas:S.areas,oldAreas:S.oldAreas,formatos:S.formatos,fvAct:S.fvAct,formato:S.formato},
    vigencia:S.vigencia}}
function save(){
  if(!REMOTE){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}return}
  if(!U.cred)return;clearTimeout(saveT);setSv("Guardando…");saveT=setTimeout(pushSections,600)}
async function pushSections(){
  if(saving){saveT=setTimeout(pushSections,400);return}
  const me=S.users.find(u=>u.email===U.sess);if(!me)return;
  const adm=me.role==="administrador",allow=adm?["padron","gerencias","users","config","vigencia"]:["padron","config"];
  const d=secData();saving=true;
  try{
    for(const sec of allow){
      const js=JSON.stringify(d[sec]);if(lastSec[sec]===js)continue;
      const r=await call("save",{auth:U.cred,section:sec,data:d[sec]});
      if(!r.ok)throw new Error(r.error||"No se pudo guardar.");
      if(sec==="users"){S.users.forEach(u=>{if(u.role!=="encuestado"){u.pw="";u.id0=u.usr}});lastSec.users=JSON.stringify(secData().users)}else lastSec[sec]=js}
    setSv("✓ Guardado en el Google Sheet")}
  catch(e){setSv("⚠ "+(e.message||e))}
  saving=false}
function buildStaff(r){
  S.users=r.users.map(x=>({email:"s_"+x.usr,id0:x.usr,usr:x.usr,pw:"",name:x.name,role:x.role,cel:x.cel,areas:x.areas,acc:{}}));
  S.padron=r.padron;S.gerencias=r.gerencias;S.vigencia=r.vigencia||[];U.vig=null;
  const c=r.config;if(c){S.areas=c.areas;S.oldAreas=c.oldAreas||[];S.formatos=c.formatos;S.fvAct=c.fvAct;S.formato=c.formato;applyBandsOnly()}
  const ghosts={},inPad=new Set(r.padron.map(p=>String(p.ficha)));
  S.periods=r.periods.map(p=>{const q={id:p.id,label:p.label,open:p.open,prof:{},res:[]};p.res.forEach(x=>{const em="f"+x.ficha;q.res.push({id:x.id,email:em,area:x.area,ans:x.ans,ts:x.ts});q.prof[em]={ger:x.ger,eq:x.eq,ficha:x.ficha,nombre:x.nombre};if(!inPad.has(String(x.ficha)))ghosts[x.ficha]=x.nombre});return q});
  if(!S.periods.length)S.periods=[{id:"p0",label:"Sin rondas",open:false,prof:{},res:[]}];
  S.templates=Object.fromEntries(Object.entries(r.tpl||{}).map(([k,v])=>[k,{name:v.name,ts:v.ts}]));
  S.padron.forEach(p=>{const u={email:"f"+p.ficha,ficha:p.ficha,name:p.nombre,role:"encuestado",acc:Object.fromEntries(S.areas.map(a=>[a.id,0]))};(r.acc[p.ficha]||[]).forEach(id=>u.acc[id]=1);S.users.push(u)});
  Object.entries(ghosts).forEach(([f,n])=>S.users.push({email:"f"+f,ficha:f,name:n,role:"encuestado",acc:{},ex:true}));
  const d=secData();lastSec={};Object.keys(d).forEach(k=>lastSec[k]=JSON.stringify(d[k]));
  if(!c)delete lastSec.config;
  U.sess="s_"+r.user.usr}
function applyPub(r){
  if(!r.empty){S.areas=r.config.areas;S.oldAreas=[];S.formato={...FORMATO,...(r.config.formato||{})};if(r.config.bands)BANDS=r.config.bands}
  S.gerencias=r.gerencias;U.vig=r.vig||null;
  S.periods=[{id:r.period?r.period.id:"p0",label:r.period?r.period.label:"",open:!!(r.period&&r.period.open),prof:{},res:[]}];
  S.users=(r.contacts||[]).map((c,i)=>({email:"c"+i,role:"supervisor",name:c.name,cel:c.cel,areas:c.areas,acc:{}}))}
async function boot(){
  U.loading=true;U.bootErr="";render();
  try{
    const pr=await call("pub");if(!pr||!pr.ok)throw new Error("Servidor: "+((pr&&pr.error)||"respuesta inválida"));applyPub(pr);
    let cr=null;try{cr=JSON.parse(sessionStorage.getItem("ecrf-cred")||"null")}catch(e){}
    if(cr){const r=await call("login",{auth:cr});if(r.ok){U.cred=cr;buildStaff(r);U.panel=true;U.tab="hist";if(!r.config&&r.user.role==="administrador")save()}else sessionStorage.removeItem("ecrf-cred")}
  }catch(e){U.bootErr="No se pudo cargar los datos. "+(e&&e.message?e.message:"")}
  U.loading=false;render()}
const U={sess:null,panel:false,draft:{__datos:{}},done:false,tried:false,err:"",tab:"hist",per:null,det:null,edit:false};
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const user=()=>S.users.find(u=>u.email===U.sess);
const cur=()=>S.periods.find(p=>p.open)||S.periods[S.periods.length-1];
const area=id=>S.areas.find(a=>a.id===id)||(S.oldAreas||[]).find(a=>a.id===id);
const avg=res=>{let s=0,n=0;res.forEach(x=>{const ar=area(x.area);ar&&ar.qs.forEach(q=>{if(q.type==="matrix")q.rows.forEach((_,i)=>{const v=+x.ans[q.id+"_"+i];if(v){s+=v;n++}});else if(q.type==="scale"&&x.ans[q.id]){s+=+x.ans[q.id];n++}})});return n?s/n:null};
const NB=()=>BANDS.length||5;
const bandOf=v=>v?BANDS[Math.min(NB(),Math.max(1,Math.round(v)))-1][0]:"";
const tc=t=>String(t||"").toLowerCase().replace(/(^|\s)\S/g,c=>c.toUpperCase());
function syncEnc(){
  {const fs0=new Set(S.padron.map(p=>String(p.ficha)));S.users.forEach(u=>{if(u.role==="encuestado"&&u.ex&&fs0.has(String(u.ficha))){u.ex=false;u.acc=Object.fromEntries(S.areas.map(a=>[a.id,0]))}})}
  const have=new Set(S.users.filter(u=>u.ficha).map(u=>String(u.ficha)));
  S.padron.forEach(p=>{const f=String(p.ficha);if(!have.has(f)){S.users.push({email:"f"+f,ficha:f,name:p.nombre,role:"encuestado",acc:Object.fromEntries(S.areas.map(a=>[a.id,0]))});have.add(f)}});
  const fs=new Set(S.padron.map(p=>String(p.ficha)));
  S.users=S.users.filter(u=>u.role!=="encuestado"||fs.has(String(u.ficha))||S.periods.some(p=>p.res.some(r=>r.email===u.email)));
  S.users.forEach(u=>{if(u.role==="encuestado"&&!fs.has(String(u.ficha))){u.ex=true;u.acc={}}});
}
const fullName=u=>((S.padron||[]).find(p=>String(p.ficha)===String(u.ficha))||{}).nombre||u.name;
const nm=e=>{const u=S.users.find(x=>x.email===e);return u?fullName(u):e};
const profOf=em=>{for(let i=S.periods.length-1;i>=0;i--){const p=(S.periods[i].prof||{})[em];if(p&&(p.ger||p.eq))return p}return null};
const areaByKey=k=>S.areas.find(a=>a.qs.some(q=>k===q.id||k.startsWith(q.id+"_")));
const idUser=()=>{const f=((U.draft.__datos||{}).ficha||"").trim();if(REMOTE)return U.enc&&String(U.enc.ficha)===f?U.enc:null;return f?S.users.find(u=>String(u.ficha)===f&&u.role==="encuestado"):null};

/* ===== Preguntas ===== */
function rowHTML(r){const m=String(r).match(/^([A-ZÁÉÍÓÚÑ ]{3,}):\s*(.*)$/);return m?`<b>${esc(m[1])}:</b><br>${esc(m[2])}`:esc(r)}
function qHTML(q,ans,ro,num){
  const d=ro?" disabled":"",val=ans[q.id];
  const miss=U.tried&&!ro&&q.req&&(q.type==="matrix"?q.rows.some((_,i)=>!ans[q.id+"_"+i]):!val);
  let body="";
  if(q.type==="matrix")body=`<div class="mxw"><table class="mx"><thead><tr><th style="text-align:left">Criterio de evaluación</th>${BANDS.map(b=>`<th>${b[0]}</th>`).join("")}</tr></thead><tbody>${q.rows.map((r,i)=>{const v=+ans[q.id+"_"+i];return `<tr><td class="mq">${rowHTML(r)}</td>${BANDS.map((b,k)=>`<td><button ${d} class="rd ${v===k+1?"sel":""}" aria-label="${esc(b[0])}" data-a="ans" data-q="${q.id}_${i}" data-v="${k+1}"></button></td>`).join("")}</tr>`}).join("")}</tbody></table></div>`;
  else if(q.type==="scale")body=`<div class="row">${SCALE.map((s,i)=>`<button ${d} class="btn ghost sm ${+val===i+1?"on":""}" data-a="ans" data-q="${q.id}" data-v="${i+1}">${s[0]} ${s[1]}</button>`).join("")}</div>`;
  else if(q.type==="choice")body=`<div class="row">${(q.opts||[]).map(o=>`<button ${d} class="btn ghost sm" data-a="ans" data-q="${q.id}" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  else body=`<textarea ${d} maxlength="400" data-a="txt" data-q="${q.id}" placeholder="Escriba su respuesta">${esc(val||"")}</textarea>`;
  return `<div class="q ${miss?"miss":""}"><label class="t">${num?`<span class="n">${num}.</span>`:""}${esc(q.text)}${q.req?"<sup>*</sup>":""}</label>${q.hint?`<div class="hint" style="color:#0000FF;font-weight:700">${esc(q.hint)}</div>`:""}<div class="ctl" style="margin-left:${q.type==="matrix"?0:24}px">${body}</div><div class="msg">Esta pregunta es obligatoria.</div></div>`;
}

/* ===== Formulario ===== */
function descHTML(a){return `<b>${esc(a.pbold||a.name)}</b>${esc(a.ptext||"")}`}
function contactP(as){
  const ids=as.map(a=>a.id),l=S.users.filter(u=>u.role==="supervisor"&&(u.areas||[]).some(x=>ids.includes(x))&&(u.name||"").trim());
  if(!l.length)return "";
  return `<p>De tener dudas y/o consultas respecto al llenado de la encuesta, contáctese con el responsable del proceso <b>${l.map(u=>esc(tc(u.name))+(u.cel?", al celular "+esc(u.cel):"")).join(" / ")}.</b></p>`}
function datosH(d,u,ro,missD){
  const dis=ro?" disabled":"";
  return `<div class="q ${missD("ger")}"><label class="t"><span class="n">1.</span>¿ GERENCIA A LA QUE PERTENECE ?<sup>*</sup></label><div class="ctl" style="margin-top:12px;margin-left:24px"><select data-a="dat" data-k="ger"${dis}><option value="">Selecciona la respuesta</option>${S.gerencias.map(g=>`<option ${d.ger===g.n?"selected":""}>${esc(g.n)}</option>`).join("")}</select></div><div class="msg">Esta pregunta es obligatoria.</div></div>
  <div class="q ${missD("eq")}"><label class="t"><span class="n">2.</span>INGRESE LAS INICIALES DE SU EQUIPO (equipo evaluador)<sup>*</sup></label><div class="hint">${ro?"":d.ger?"Escriba solo las iniciales de su Equipo, Ejm. ECRF":"Primero elija su gerencia"}</div><div class="ctl" style="margin-left:24px"><select data-a="dat" data-k="eq" ${d.ger&&!ro?"":"disabled"}><option value="">Selecciona la respuesta</option>${((S.gerencias.find(g=>g.n===d.ger)||{eq:[]}).eq).map(e=>`<option ${d.eq===e?"selected":""}>${esc(e)}</option>`).join("")}</select></div><div class="msg">Esta pregunta es obligatoria.</div></div>
  <div class="q ${missD("ficha")}"><label class="t"><span class="n">3.</span>INGRESE SU N° DE FICHA<sup>*</sup></label><div class="hint">${ro?"":"Escriba solo los números de su ficha, Ejm. 15481"}</div><div class="ctl" style="margin-left:24px"><input type="text" inputmode="numeric" data-num="1" data-a="dat" data-k="ficha" value="${esc(d.ficha||"")}" placeholder="Escriba su respuesta"${dis}></div>
  ${!REMOTE&&!ro&&d.ficha&&!u?`<div class="err" style="margin-left:24px">Su ficha no está habilitada para esta encuesta. Verifique el número o consulte con el responsable.</div>`:""}<div class="msg">Esta pregunta es obligatoria.</div></div>`}
function viewForm(){
  if(U.loading)return `<p style="margin-top:40px">Cargando…</p>`;
  if(U.bootErr)return `<div class="err">${esc(U.bootErr)}</div><p><button class="btn" data-a="retry">Reintentar</button></p>`;
  if(!vigInfo().activa)return expiredHTML();
  const p=cur(),d=U.draft.__datos||{},u=idUser(),enc=u&&u.role==="encuestado"?u:null;
  const as=enc?S.areas.filter(a=>enc.acc[a.id]):[];
  if(U.done)return `<h1 class="ttl">Gracias por su respuesta</h1><p>Su encuesta fue registrada.</p><p style="color:var(--mut)">Solo se permite una respuesta por persona. Ya puede cerrar esta página.</p>`;
  const locked=!!(U.locked&&enc&&p.open&&as.length);
  const missD=k=>U.tried&&!(d[k]||"").trim()?"miss":"";
  const hoy=new Date(),fh=`${hoy.getDate()}/${hoy.getMonth()+1}/${hoy.getFullYear()}`;
  let h="";
  if(!locked){
    const okI=d.ger&&d.eq&&(d.ficha||"").trim();
    h=`<h1 class="ttl">${esc(S.formato.titulo||"ENCUESTA DE SATISFACCIÓN")}</h1>
    <div class="intro"><p>Estimado Cliente,</p><p>Como parte de la medición del <b>GRADO DE SATISFACCIÓN DE NUESTROS CLIENTES INTERNOS</b>, agradeceríamos su apoyo en el llenado de esta breve encuesta. Primero identifíquese: según su ficha, se cargarán los procesos que le corresponde evaluar.</p></div>
    ${datosH(d,u,false,missD)}
    ${enc&&!p.open?`<div class="note">La encuesta está cerrada en este momento.</div>`:""}${enc&&p.open&&!as.length?`<div class="note">Su ficha no tiene procesos asignados en esta encuesta. Consulte con el administrador.</div>`:""}
    ${U.err?`<div class="err">${esc(U.err)}</div>`:""}<p style="margin-top:34px"><button class="btn" data-a="ident" ${okI&&!U.busy?"":"disabled"}>${U.busy?"Verificando…":"Siguiente ›"}</button></p>`;
  }else{
    const stepN=Math.min(U.step||0,as.length-1),a=as[stepN],dr=U.draft[a.id]||{},last=stepN===as.length-1;
    h=`<h1 class="ttl">${esc(a.proc)}</h1>
    <div class="intro"><p><b>Equipo evaluado:</b> ${esc(S.formato.equipo)} &nbsp;·&nbsp; <b>Fecha:</b> ${fh}</p>
    <p><b>Proceso evaluado:</b><br>• ${descHTML(a)}</p>
    <p><b>Indicaciones:</b><br>Para el proceso seleccionado, califique cada criterio utilizando la siguiente escala:</p>
    <div class="scalebox">${BANDS.map(b=>`<span>${b[1]} = ${b[0]}</span>`).join("")}</div>
    ${contactP([a])}</div>
    <div class="wel">👋 ¡Bienvenido(a), ${esc(tc(enc.name))}!</div>`;
    let n=0;
    if(as.length>1)h+=`<div class="stepbar"><b>Proceso ${stepN+1} de ${as.length}</b><span><i style="width:${Math.round((stepN+1)/as.length*100)}%"></i></span></div>`;
    a.qs.forEach(q=>{n++;h+=qHTML(q,dr,false,n)});
    const okA=a.qs.every(q=>!q.req||(q.type==="matrix"?q.rows.every((_,i)=>dr[q.id+"_"+i]):dr[q.id]));
    h+=`${U.err?`<div class="err">${esc(U.err)}</div>`:""}<p class="row" style="margin-top:34px"><button class="btn ghost" data-a="${stepN>0?"prev":"unlock"}">‹ ${stepN>0?"Anterior":"Cambiar ficha"}</button>${last?`<button class="btn" data-a="submit" ${U.busy?"disabled":""}>${U.busy?"Enviando…":"Enviar"}</button>`:`<button class="btn" data-a="next" ${okA?"":"disabled"}>Siguiente ›</button>`}</p>${!last&&!okA?`<div class="hint">El botón “Siguiente” se habilita al responder todos los criterios de este proceso.</div>`:""}`;
  }
  if(!REMOTE)h+=`<details class="note" style="margin-left:0;margin-top:50px"><summary><b>Fichas de prueba (solo en este boceto)</b></summary>${S.users.filter(x=>x.role==="encuestado").map(x=>`<div>${esc(tc(x.name))} · ficha <b>${esc(x.ficha)}</b></div>`).join("")}<div style="margin-top:6px">Supervisor: <b>supervisor</b> / <b>Super2026</b> (también luis / Luis2026 y gustavo / Gustavo2026) · Administrador: <b>admin</b> / <b>Admin2026</b> (botón de arriba a la derecha)</div></details>`;
  return h;
}
function submitForm(){
  const d=U.draft.__datos||{},u=idUser();if(!u||u.role!=="encuestado"){U.tried=true;U.err=u?"":"Ingrese una ficha habilitada para poder enviar la encuesta.";render();return}
  const as=S.areas.filter(a=>u.acc[a.id]);U.tried=true;
  const bad=!d.ger||!d.eq||as.some(a=>a.qs.some(q=>q.req&&(q.type==="matrix"?q.rows.some((_,i)=>!(U.draft[a.id]||{})[q.id+"_"+i]):!(U.draft[a.id]||{})[q.id])));
  if(bad){U.err="Falta responder preguntas obligatorias (*).";render();const m=document.querySelector(".q.miss");if(m)m.scrollIntoView({block:"center"});return}
  if(REMOTE){if(U.busy)return;U.busy=true;
    call("submit",{ficha:u.ficha,ger:d.ger,eq:d.eq,answers:Object.fromEntries(as.map(x=>[x.id,U.draft[x.id]||{}]))}).then(r=>{U.busy=false;
      if(!r.ok){U.err=r.error||"No se pudo enviar.";return render()}
      U.done=true;U.tried=false;U.err="";render();scrollTo(0,0)}).catch(()=>{U.busy=false;U.err="No se pudo conectar con el servidor. Inténtalo de nuevo.";render()});return}
  const p=cur();if(!p.open)return;p.prof=p.prof||{};p.prof[u.email]={ger:d.ger,eq:d.eq,ficha:u.ficha};
  as.forEach(x=>{p.res=p.res.filter(r=>!(r.email===u.email&&r.area===x.id));p.res.push({email:u.email,area:x.id,ans:{...(U.draft[x.id]||{})},ts:new Date().toISOString()})});
  save();U.done=true;U.tried=false;U.err="";render();scrollTo(0,0);
}
function prefill(){
  const u=idUser();if(!u||u.role!=="encuestado")return;
  cur().res.filter(r=>r.email===u.email).forEach(r=>{if(!U.draft[r.area])U.draft[r.area]={...r.ans}});
  const pf=(cur().prof||{})[u.email];const d=U.draft.__datos;if(pf&&!d.ger){d.ger=pf.ger;d.eq=pf.eq}
}

/* ===== Supervisor / Admin ===== */
function viewStaff(){
  const adm=user().role==="administrador";
  let tabs=[["form","📝 Formulario"]].concat(adm?[["dom","🏢 Dominios"]]:[]).concat([["pers","👥 Personal encuestado"],["hist","📚 Resultados e histórico"],["pend","⏳ Formularios pendientes"],["report","📄 Generar informe"]]).concat(adm?[["vig","📅 Vigencia"],["users","🔑 Usuarios ECRF"],["fmt","📑 Formato de Encuesta"],["edit","✏️ Edición"]]:[]);
  let nn=0;
  if(!tabs.some(t=>t[0]===U.tab))U.tab="hist";
  let body="";
  if(U.tab==="form")body=viewQs();
  else if(U.tab==="dom"&&adm)body=viewDom();
  else if(U.tab==="pers")body=viewAcc();
  else if(U.tab==="hist"){body=U.det?viewDetail(false):`<div class="row" style="margin-bottom:10px"><button class="btn sm ${U.rv==="cuadro"?"ghost":""}" data-a="rv" data-v="res">Resumen e histórico</button><button class="btn sm ${U.rv==="cuadro"?"":"ghost"}" data-a="rv" data-v="cuadro">Cuadro de respuestas</button></div>`+(U.rv==="cuadro"?viewCuadro():viewHist(false))}
  else if(U.tab==="pend")body=viewPend();
  else if(U.tab==="vig"&&adm)body=viewVig();
  else if(U.tab==="report")body=viewReport();
  else if(U.tab==="users"&&adm)body=viewUsers();
  else if(U.tab==="fmt"&&adm)body=viewFmt();
  else if(U.tab==="edit"&&adm)body=U.det?viewDetail(true):viewHist(true);
  return `<span class="sec">${adm?"🛠️ PANEL DE ADMINISTRADOR":"👁️ PANEL DE SUPERVISOR"}</span>${REMOTE?` <span id="svst" style="font-size:12px;color:var(--mut);margin-left:10px">${esc(U.sv||"Conectado al Google Sheet")}</span>`:""}
  <h2>¡Bienvenido(a), ${esc(tc(user().name))}! 👋</h2>
  <p class="lead">${adm?"Tienes acceso a todo: formulario, dominios, personal y fichas, resultados, informes, usuarios, formato de encuesta y edición de resultados.":"Puedes editar el formulario de los procesos que tienes a cargo y el personal encuestado (con el padrón de fichas), consultar los resultados y generar informes de tus procesos."}</p>
  <div class="tabs">${tabs.map(t=>`<button class="${U.tab===t[0]?"on":""}" data-a="tab" data-v="${t[0]}">${t[1]}</button>`).join("")}</div>${body}`;
}
function addEq(gi){const el=$("eqin-"+gi),e=(el.value||"").trim().toUpperCase().replace(/\s+/g,"-"),g=S.gerencias[gi];U.derr="";
  if(e&&!g.eq.includes(e)){g.eq.push(e);save()}else if(e)U.derr="Ese equipo ya está en "+g.n+".";U.rf="eqin-"+gi;render()}
function viewDom(){
  return `<p class="lead" style="margin-top:0">Aquí se arman las listas desplegables del formulario: primero la gerencia y, dentro de cada una, sus equipos (iniciales). El encuestado elige su gerencia y luego solo ve los equipos de esa gerencia.</p>
  <div class="gwrap">${S.gerencias.map((g,gi)=>`<div class="gcard">
    <div class="ghead"><span class="gnum">${gi+1}</span><input type="text" data-a="gname" data-v="${gi}" value="${esc(g.n)}" placeholder="Nombre de la gerencia"><button class="btn red sm" data-a="gdel" data-v="${gi}" title="Quitar gerencia">🗑</button></div>
    <div class="glab">Equipos de esta gerencia</div>
    <div class="chips">${g.eq.length?g.eq.map((e,ei)=>`<span class="chip">${esc(e)}<button data-a="eqdel" data-v="${gi}|${ei}" aria-label="Quitar ${esc(e)}">✕</button></span>`).join(""):`<span class="ghint">Aún no hay equipos.</span>`}</div>
    <div class="row" style="margin-top:10px"><input type="text" id="eqin-${gi}" data-a="eqin" data-v="${gi}" placeholder="Iniciales del equipo (Ej. ECRF) y Enter" style="max-width:300px"><button class="btn ghost sm" data-a="eqadd" data-v="${gi}">＋ Agregar equipo</button></div>
  </div>`).join("")}</div>
  <div class="gnew"><input type="text" id="gnew" placeholder="Nueva gerencia (Ej. Gerencia de Servicios Sur)" style="max-width:380px"><button class="btn" data-a="gadd">＋ Agregar gerencia</button></div>
  ${U.derr?`<div class="err">${esc(U.derr)}</div>`:""}`;
}
function viewPadron(){
  return `<h3 style="margin:6px 0 4px">Fichas con sus nombres</h3><p class="lead" style="margin:0 0 8px">Padrón del personal. Desde aquí se toma el nombre de cada ficha.</p>
  <table><tr><th>FICHA</th><th>NOMBRE</th><th></th></tr>${S.padron.map((p,i)=>`<tr><td>${esc(p.ficha)}</td><td><input type="text" data-a="pname" data-v="${i}" value="${esc(p.nombre)}"></td><td><button class="btn red sm" data-a="pdel" data-v="${i}">✕</button></td></tr>`).join("")}</table>
  <div class="row" style="margin-top:12px"><input type="text" id="pf" data-num="1" inputmode="numeric" placeholder="N.º de ficha" style="max-width:150px"><input type="text" id="pn" placeholder="Nombre completo" style="max-width:300px"><button class="btn sm" data-a="padd">＋ Agregar ficha</button></div>
  ${U.derr?`<div class="err">${esc(U.derr)}</div>`:""}`;
}
function viewUsers(){
  const st=S.users.filter(u=>u.role!=="encuestado"),me=user().email;
  return `<p class="lead" style="margin-top:0">Usuarios del equipo ECRF que ingresan por el ícono de usuario. Solo los administradores pueden editarlos. Los supervisores aparecen como responsables (con su celular) en el “contáctese con…” de los procesos que tienen a cargo.</p>
  <table><tr><th>NOMBRE</th><th>USUARIO</th><th>CELULAR</th><th>CONTRASEÑA</th><th>PERFIL</th><th>PROCESOS A CARGO</th><th></th></tr>${st.map(u=>`<tr><td><input type="text" data-a="ustaff" data-k="name" data-v="${esc(u.email)}" value="${esc(u.name)}"></td><td><input type="text" data-a="ustaff" data-k="usr" data-v="${esc(u.email)}" value="${esc(u.usr||"")}"></td><td><input type="text" inputmode="tel" data-a="ustaff" data-k="cel" data-v="${esc(u.email)}" value="${esc(u.cel||"")}" placeholder="Celular"></td><td><input type="text" data-a="ustaff" data-k="pw" data-v="${esc(u.email)}" value="${esc(u.pw||"")}" ${REMOTE?`placeholder="(sin cambios)"`:""}></td><td><select data-a="urole" data-v="${esc(u.email)}"><option value="supervisor" ${u.role==="supervisor"?"selected":""}>Supervisor</option><option value="administrador" ${u.role==="administrador"?"selected":""}>Administrador</option></select></td><td>${u.role==="administrador"?`<small>Todos</small>`:S.areas.map(a=>`<button class="mk ${(u.areas||[]).includes(a.id)?"v":"x"}" style="width:auto;padding:0 8px;height:30px;margin:2px;font-size:12px" data-a="sarea" data-v="${esc(u.email)}|${a.id}">${a.icon} ${esc(a.name)}</button>`).join("")}</td><td>${u.email===me?"":`<button class="btn red sm" data-a="sdel" data-v="${esc(u.email)}">✕</button>`}</td></tr>`).join("")}</table>
  <div class="row" style="margin-top:14px"><input type="text" id="sn" placeholder="Nombre" style="max-width:170px"><input type="text" id="su" placeholder="Usuario" style="max-width:140px"><input type="text" id="sc" inputmode="tel" placeholder="Celular" style="max-width:130px"><input type="text" id="sp" placeholder="Contraseña" style="max-width:140px"><select id="sr"><option value="supervisor">Supervisor</option><option value="administrador">Administrador</option></select><button class="btn sm" data-a="sadd">＋ Agregar usuario</button></div>
  ${U.uerr?`<div class="err">${esc(U.uerr)}</div>`:""}`;
}

function scopeAreas(){const u=user();return u.role==="administrador"?S.areas:S.areas.filter(a=>(u.areas||[]).includes(a.id))}
let libP=null;
function loadLibs(){if(libP)return libP;
  const ld=src=>new Promise((ok,no)=>{const e=document.createElement("script");e.src=src;e.onload=ok;e.onerror=()=>no(new Error("No se pudo cargar la librería de Word. Revisa tu conexión."));document.head.appendChild(e)});
  libP=ld("https://cdn.jsdelivr.net/npm/pizzip@3.3.0/dist/pizzip.min.js").then(()=>ld("https://cdn.jsdelivr.net/npm/docxtemplater@3.71.3/build/docxtemplater.js"));
  libP.catch(()=>{libP=null});return libP}
const DOCX_MIME="application/vnd.openxmlformats-officedocument.wordprocessingml.document";
function b64ToBin(b){return atob(b)}
function bufToB64(buf){const u=new Uint8Array(buf);let s="";for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)}
async function saveBlob(fn,blob){let dl=null;try{dl=await claude.use("downloads")}catch(e){}
  if(dl){try{await dl.save({filename:fn,data:blob});return}catch(e){}}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800)}
function reportData(per,ar){
  const rs=per.res.filter(r=>r.area===ar.id).sort((a,b)=>String(a.ts).localeCompare(String(b.ts)));
  const tot=avg(rs),preguntas=[];let n=0;
  ar.qs.filter(q=>q.type==="matrix").forEach(q=>q.rows.forEach((row,k)=>{n++;
    const vs=rs.map(r=>+r.ans[q.id+"_"+k]).filter(Boolean),m=vs.length?vs.reduce((a,b)=>a+b,0)/vs.length:null,c=i=>vs.filter(v=>v===i).length;
    preguntas.push({n,texto:row,promedio:m?m.toFixed(1):"-",porcentaje:m?Math.round(m/NB()*100)+"%":"-",calificacion:m?bandOf(m):"-",malo:c(1),regular:c(2),bueno:c(3),muy_bueno:c(4),excelente:c(5),muy_insatisfecho:c(1),insatisfecho:c(2),neutro:c(3),satisfecho:c(4),muy_satisfecho:c(5)})}));
  const respuestas=[],mejoras=[];
  rs.forEach((r,i)=>{const pf=(per.prof||{})[r.email]||{},u=S.users.find(x=>x.email===r.email)||{};
    const row={n:i+1,hora:fmtTs(r.ts),nombre:tc((S.padron.find(p=>String(p.ficha)===String(pf.ficha||u.ficha))||{}).nombre||u.name||r.email),gerencia:pf.ger||"",equipo:pf.eq||"",ficha:pf.ficha||u.ficha||"",mejora:""};
    let k=0;ar.qs.forEach(q=>{if(q.type==="matrix")q.rows.forEach((_,j)=>{k++;const v=+r.ans[q.id+"_"+j];row["r"+k]=v?`${BANDS[v-1][0]}`:""});else if(q.type==="text"){row.mejora=r.ans[q.id]||"";if(row.mejora.trim())mejoras.push({n:mejoras.length+1,texto:row.mejora.trim(),nombre:row.nombre})}});
    respuestas.push(row)});
  const hoy=new Date();
  return {periodo:per.label,proceso:ar.proc||ar.name,area:ar.name,fecha:`${hoy.getDate()}/${hoy.getMonth()+1}/${hoy.getFullYear()}`,total_respuestas:rs.length,promedio_general:tot?tot.toFixed(1):"-",porcentaje_general:tot?Math.round(tot/NB()*100)+"%":"-",calificacion_general:tot?bandOf(tot):"-",preguntas,respuestas,mejoras,hay_mejoras:mejoras.length>0};
}
async function genReport(areaId){
  const per=S.periods.find(p=>p.id===(U.per||cur().id))||cur(),ar=area(areaId),tp=(S.templates||{})[areaId];
  U.rmsg={area:areaId,text:"Generando informe…"};render();
  try{
    await loadLibs();
    if(!tp.b64&&REMOTE){const r=await call("tplget",{auth:U.cred,area:areaId});if(!r.ok)throw new Error(r.error||"No se pudo leer la plantilla.");tp.b64=r.b64}
    const zip=new PizZip(b64ToBin(tp.b64));
    const doc=new window.docxtemplater(zip,{paragraphLoop:true,linebreaks:true,nullGetter:()=>""});
    doc.render(reportData(per,ar));
    const blob=doc.getZip().generate({type:"blob",mimeType:DOCX_MIME});
    await saveBlob(`Informe ${ar.name} - ${per.label}.docx`,blob);
    U.rmsg={area:areaId,text:"✓ Informe generado: Informe "+ar.name+" - "+per.label+".docx"};
  }catch(e){
    const det=e&&e.properties&&e.properties.errors?e.properties.errors.map(x=>x.properties&&x.properties.explanation||x.message).join(" · "):(e.message||String(e));
    U.rmsg={area:areaId,err:1,text:"No se pudo generar: "+det}}
  render();
}
async function sampleTemplate(){
  await loadLibs();
  const esc2=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  const p=(t,o={})=>`<w:p><w:pPr>${o.c?'<w:jc w:val="center"/>':''}</w:pPr><w:r><w:rPr>${o.b?'<w:b/>':''}${o.sz?`<w:sz w:val="${o.sz}"/>`:''}${o.col?`<w:color w:val="${o.col}"/>`:''}</w:rPr><w:t xml:space="preserve">${esc2(t)}</w:t></w:r></w:p>`;
  const cell=(t,w,hd)=>`<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${hd?'<w:shd w:val="clear" w:color="auto" w:fill="4472C4"/>':''}</w:tcPr>${p(t,{b:hd,col:hd?"FFFFFF":""})}</w:tc>`;
  const tbl=(cols,head,row)=>`<w:tbl><w:tblPr><w:tblW w:w="9000" w:type="dxa"/><w:tblBorders>${["top","left","bottom","right","insideH","insideV"].map(b=>`<w:${b} w:val="single" w:sz="4" w:color="000000"/>`).join("")}</w:tblBorders></w:tblPr><w:tr>${head.map((h,i)=>cell(h,cols[i],1)).join("")}</w:tr><w:tr>${row.map((h,i)=>cell(h,cols[i],0)).join("")}</w:tr></w:tbl>`;
  const body=[p("INFORME DE SATISFACCIÓN – {proceso}",{b:1,sz:32,c:1}),p("Periodo: {periodo}     Fecha de emisión: {fecha}"),p("Total de respuestas: {total_respuestas}"),p("Promedio general: {promedio_general} / 5 ({porcentaje_general}) – {calificacion_general}",{b:1}),p(""),
   p("1. Resultados por pregunta",{b:1,sz:26}),tbl([600,4200,1000,1200,2000],["N.º","Pregunta","Promedio","%","Calificación"],["{#preguntas}{n}","{texto}","{promedio}","{porcentaje}","{calificacion}{/preguntas}"]),p(""),
   p("2. Respuestas recibidas",{b:1,sz:26}),tbl([500,1800,1000,1000,800,1300,2600],["ID","Hora","Gerencia","Equipo","Ficha","Nombre","Mejora sugerida"],["{#respuestas}{n}","{hora}","{gerencia}","{equipo}","{ficha}","{nombre}","{mejora}{/respuestas}"]),p(""),
   p("3. Sugerencias de mejora",{b:1,sz:26}),p("{#mejoras}• {texto}{/mejoras}"),
   '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr>'].join("");
  const z=new PizZip();
  z.file("[Content_Types].xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
  z.file("_rels/.rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
  z.file("word/document.xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+body+'</w:body></w:document>');
  await saveBlob("Plantilla de ejemplo - Informe ECRF.docx",z.generate({type:"blob",mimeType:DOCX_MIME}));
}
function viewReport(){
  const adm=user().role==="administrador",per=S.periods.find(p=>p.id===(U.per||cur().id))||cur(),sc=scopeAreas();
  const tpls=S.templates||{};
  const cards=sc.map(a=>{const tp=tpls[a.id],n=per.res.filter(r=>r.area===a.id).length,m=U.rmsg&&U.rmsg.area===a.id?U.rmsg:null;
    return `<div class="stat" style="margin:10px 0;padding:16px"><div class="row" style="justify-content:space-between"><div><b style="font-size:17px;display:inline">${a.icon} ${esc(a.name)}</b><br><small style="font-size:12px;letter-spacing:0;font-weight:400">${n} respuesta(s) en ${esc(per.label)}</small></div>
    <div class="row">${tp?`<button class="btn" data-a="repgo" data-v="${a.id}">⬇ Generar informe</button>`:`<button class="btn" disabled style="opacity:.5">⬇ Generar informe</button>`}</div></div>
    <div style="margin-top:8px;font-size:13.5px;font-weight:400;color:#323130">${tp?`📄 Plantilla: <b>${esc(tp.name)}</b> · subida el ${esc(fmtTs(tp.ts))}`:`Aún no hay plantilla para este proceso.${adm?"":" Pídele al administrador que la suba."}`}</div>
    ${adm?`<div class="row" style="margin-top:8px"><label class="btn ghost sm" style="cursor:pointer">${tp?"Reemplazar plantilla":"Subir plantilla .docx"}<input type="file" accept=".docx" data-a="tplup" data-v="${a.id}" style="display:none"></label>${tp?`<button class="btn red sm" data-a="tpldel" data-v="${a.id}">Quitar</button>`:""}</div>`:""}
    ${m?`<div class="${m.err?"err":"ok"}" style="margin:10px 0 0;font-weight:600">${esc(m.text)}</div>`:""}</div>`}).join("");
  return `<p class="lead" style="margin-top:0">El informe se arma con las respuestas del periodo elegido, usando la plantilla Word de cada proceso.${adm?"":" Solo ves los procesos que tienes a cargo."}</p>
  <div class="row"><b>Periodo:</b><select data-a="per">${S.periods.slice().reverse().map(p=>`<option value="${p.id}" ${p.id===per.id?"selected":""}>${esc(p.label)}${p.open?" (abierta)":""}</option>`).join("")}</select>${adm?`<button class="btn ghost sm" data-a="tplsample" style="margin-left:auto">Descargar plantilla de ejemplo</button>`:""}</div>
  ${sc.length?cards:`<div class="ro">No tienes procesos a cargo. El administrador te los asigna.</div>`}
  ${U.rerr?`<div class="err">${esc(U.rerr)}</div>`:""}
  <details class="note" style="margin-left:0"><summary><b>Campos que puedes usar en la plantilla Word</b></summary>
  <p>Escríbelos tal cual en tu documento, entre llaves. Ejemplos: <code>{periodo}</code> <code>{proceso}</code> <code>{area}</code> <code>{fecha}</code> <code>{total_respuestas}</code> <code>{promedio_general}</code> <code>{porcentaje_general}</code> <code>{calificacion_general}</code></p>
  <p><b>Tabla por pregunta</b> (pon <code>{#preguntas}</code> en la primera celda y <code>{/preguntas}</code> en la última de la fila que se repite): <code>{n}</code> <code>{texto}</code> <code>{promedio}</code> <code>{porcentaje}</code> <code>{calificacion}</code> <code>{malo}</code> <code>{regular}</code> <code>{muy_insatisfecho}</code> <code>{insatisfecho}</code> <code>{neutro}</code> <code>{satisfecho}</code> <code>{muy_satisfecho}</code></p>
  <p><b>Tabla de respuestas</b> (<code>{#respuestas}</code> … <code>{/respuestas}</code>): <code>{n}</code> <code>{hora}</code> <code>{nombre}</code> <code>{gerencia}</code> <code>{equipo}</code> <code>{ficha}</code> <code>{r1}</code> <code>{r2}</code> <code>{r3}</code> <code>{r4}</code> <code>{mejora}</code></p>
  <p><b>Sugerencias</b> (<code>{#mejoras}</code> … <code>{/mejoras}</code>): <code>{texto}</code> <code>{nombre}</code></p>
  <p>Descarga la plantilla de ejemplo para ver cómo quedan.</p></details>`;
}

const pad2=n=>String(n).padStart(2,"0");
function fmtTs(ts){if(!ts)return "";if(String(ts).length<=10){const [y,m,d]=ts.split("-");return `${+m}/${+d}/${y.slice(2)}`}const t=new Date(ts);return `${t.getMonth()+1}/${t.getDate()}/${String(t.getFullYear()).slice(2)} ${t.getHours()}:${pad2(t.getMinutes())}:${pad2(t.getSeconds())}`}
function cuadroData(){
  const per=S.periods.find(p=>p.id===(U.per||cur().id))||cur(),ar=area(U.ar)||S.areas[0];
  const head=["ID","Hora de finalización","Nombre","Gerencia","Equipo","Ficha"];
  ar.qs.forEach(q=>{if(q.type==="matrix")q.rows.forEach(r=>head.push(r));else head.push(q.text)});
  const rs=per.res.filter(r=>r.area===ar.id).sort((a,b)=>String(a.ts).localeCompare(String(b.ts)));
  const rows=rs.map((r,i)=>{const pf=(per.prof||{})[r.email]||{},u=S.users.find(x=>x.email===r.email)||{};
    const row=[i+1,fmtTs(r.ts),tc(u.name||r.email),pf.ger||"",pf.eq||"",pf.ficha||u.ficha||""];
    ar.qs.forEach(q=>{if(q.type==="matrix")q.rows.forEach((_,k)=>{const v=+r.ans[q.id+"_"+k];row.push(v?`${BANDS[v-1][0]}`:"")});else row.push(r.ans[q.id]||"")});
    return row});
  return {per,ar,head,rows};
}
function viewCuadro(){
  const {per,ar,head,rows}=cuadroData();
  return `<div class="row" style="margin:6px 0 12px"><b>Periodo:</b><select data-a="per">${S.periods.map(p=>`<option value="${p.id}" ${p.id===per.id?"selected":""}>${esc(p.label)}</option>`).join("")}</select>
  <b>Proceso:</b><select data-a="cuar">${S.areas.map(a=>`<option value="${a.id}" ${a.id===ar.id?"selected":""}>${esc(a.name)}</option>`).join("")}</select>
  <span style="margin-left:auto"><button class="btn sm" data-a="xls">⬇ Descargar Excel</button></span></div>
  <p class="lead">Se arma solo con las respuestas enviadas: ${rows.length} respuesta(s).</p>
  <div style="overflow-x:auto"><table class="cu"><thead><tr>${head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.length?rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${i===0||i===1||i===5?"c":""}">${esc(c)}</td>`).join("")}</tr>`).join(""):`<tr><td colspan="${head.length}" style="text-align:center;padding:18px">Aún no hay respuestas en este periodo/proceso.</td></tr>`}</tbody></table></div>`;
}
function downloadXls(){
  const {per,ar,head,rows}=cuadroData();
  const th='style="background:#4472C4;color:#fff;font-weight:bold;text-align:center;border:1px solid #000;vertical-align:middle"';
  const html=`<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"></head><body><table border="1" style="border-collapse:collapse"><tr>${head.map(h=>`<th ${th}>${esc(h)}</th>`).join("")}</tr>${rows.map((r,i)=>`<tr>${r.map(c=>`<td style="background:${i%2?"#fff":"#D9E1F2"};border:1px solid #000">${esc(c)}</td>`).join("")}</tr>`).join("")}</table></body></html>`;
  const fn=`Respuestas ${ar.name} - ${per.label}.xls`,blob=new Blob(["\ufeff"+html],{type:"application/vnd.ms-excel"});
  (async()=>{let dl=null;try{dl=await claude.use("downloads")}catch(e){}
    if(dl){try{await dl.save({filename:fn,data:blob});return}catch(e){try{await dl.save({filename:fn,data:"\ufeff"+html});return}catch(e2){}}}
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)})();
}

let pdfP=null;
function loadPdf(){if(pdfP)return pdfP;
  pdfP=new Promise((ok,no)=>{const e=document.createElement("script");e.src="https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js";e.onload=ok;e.onerror=()=>no(new Error("No se pudo cargar la librería de PDF. Revisa tu conexión."));document.head.appendChild(e)});
  pdfP.catch(()=>{pdfP=null});return pdfP}
const loadImgData=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const c=document.createElement("canvas");c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext("2d").drawImage(i,0,0);ok({d:c.toDataURL("image/png"),w:i.naturalWidth,h:i.naturalHeight})};i.onerror=()=>no(new Error("No se pudo leer el logo."));i.src=src});
function fmtDate(ts){if(!ts)return "";const t=new Date(String(ts).length<=10?ts+"T12:00:00":ts);return `${t.getDate()}/${t.getMonth()+1}/${t.getFullYear()}`}
async function exportPdf(idx){
  U.herr="";
  try{
    const per=S.periods.find(p=>p.id===(U.per||cur().id))||cur(),r=per.res[idx],ar=area(r.area),pf=(per.prof||{})[r.email]||{};
    await loadPdf();const fa=fvAct();const logo=await loadImgData((fa&&fa.logo)||"logo.png");
    const {jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"}),F=S.formato,X=15,W=180;
    const T=(t,x,y,o={})=>{doc.setFont("helvetica",o.b?"bold":"normal");doc.setFontSize(o.s||9);doc.text(String(t),x,y,{align:o.a||"left",baseline:o.bl||"alphabetic"})};
    const box=(x,y,w,h,fill)=>{if(fill){doc.setFillColor(...fill);doc.rect(x,y,w,h,"FD")}else doc.rect(x,y,w,h)};
    const wrapC=(t,x,y,w,o={})=>{doc.setFont("helvetica",o.b?"bold":"normal");doc.setFontSize(o.s||9);const L=doc.splitTextToSize(String(t),w),lh=(o.s||9)*0.42;L.forEach((l,i)=>T(l,x,y+i*lh,{...o}));return L.length*lh};
    const runs=(rs,x,y,w,s=9)=>{const lh=s*0.45;let cx=x,cy=y;doc.setFontSize(s);rs.forEach(run=>{doc.setFont("helvetica",run.b?"bold":"normal");run.t.split(/(\s+)/).forEach(tok=>{if(!tok)return;const tw=doc.getTextWidth(tok);if(cx+tw>x+w&&!/^\s+$/.test(tok)){cx=x;cy+=lh}if(cx===x&&/^\s+$/.test(tok))return;doc.text(tok,cx,cy);cx+=tw})});return cy+lh};
    doc.setLineWidth(.25);doc.setDrawColor(0);doc.setTextColor(0);
    /* cabecera */
    box(X,12,W,28);doc.line(55,12,55,40);doc.line(150,12,150,40);doc.line(55,22,150,22);
    const lw=34,lhh=Math.min(22,lw*logo.h/logo.w),lw2=lhh*logo.w/logo.h;doc.addImage(logo.d,"PNG",35-lw2/2,26-lhh/2,lw2,lhh);
    T("FORMULARIO",102.5,18.5,{b:1,s:10,a:"center"});
    const tl=doc.splitTextToSize(F.titulo||"",86);doc.setFont("helvetica","bold");doc.setFontSize(9);tl.forEach((l,i)=>T(l,102.5,29-(tl.length-1)*2+i*4.2,{b:1,s:9,a:"center"}));
    [["Código: "+F.codigo],["Revisión: "+F.revision],["Aprobado: "+F.aprobado],["Fecha: "+F.fecha],["Páginas: 1 de 1"]].forEach((c,i)=>{if(i)doc.line(150,12+5.6*i,195,12+5.6*i);T(c[0],151.5,16.4+5.6*i,{s:7})});
    /* equipo */
    box(X,45,45,9);box(60,45,70,9);box(130,45,25,9);box(155,45,40,9);box(X,54,45,7);box(60,54,135,7);
    T("EQUIPO EVALUADO:",37.5,50.5,{b:1,s:8,a:"center"});wrapC(F.equipo||"",95,48.6,66,{s:8,a:"center"});
    T("FECHA:",142.5,50.5,{b:1,s:8,a:"center"});T(fmtDate(r.ts),175,50.5,{s:8,a:"center"});
    T("EQUIPO EVALUADOR:",37.5,58.8,{b:1,s:8,a:"center"});T([pf.eq,pf.ger].filter(Boolean).join(" - ")+" ("+tc(nm(r.email))+")",62,58.8,{s:8});
    /* proceso */
    let y=69;T("PROCESO EVALUADO:",X,y,{b:1,s:9});y+=6;
    S.areas.forEach(a=>{doc.circle(X+6,y-1.2,1.7,"S");if(a.id===ar.id){doc.setFillColor(0);doc.circle(X+6,y-1.2,1,"F")}
      y=runs([{t:a.pbold||a.name,b:1},{t:a.ptext||""}],X+11,y,W-12,8.5)+0.6});
    /* indicaciones */
    y+=3;T("Indicaciones:",X,y,{b:1,s:9});y+=4.5;T("Para el proceso seleccionado, califique cada criterio utilizando la siguiente escala:",X,y,{s:8.5});y+=3.5;
    const cw=W/BANDS.length;BANDS.forEach((b,i)=>{box(X+i*cw,y,cw,9,[238,244,251]);const t=b[1]+" = "+b[0],L=doc.splitTextToSize(t,cw-3);doc.setFontSize(7.5);doc.setFont("helvetica","normal");L.forEach((l,k)=>T(l,X+i*cw+cw/2,y+(9-(L.length-1)*3.2)/2+1+k*3.2,{s:7.5,a:"center"}))});
    y+=15;T("Seleccione una única opción por cada criterio evaluado de acuerdo a su nivel de satisfacción:",X,y,{s:8.5});y+=3.5;
    /* tabla criterios */
    const c0=12,c1=60,cc=(W-c0-c1)/BANDS.length,hf=[221,235,247];
    box(X,y,c0,18,hf);box(X+c0,y,c1,18,hf);box(X+c0+c1,y,cc*BANDS.length,6,hf);
    T("N°",X+c0/2,y+10,{s:8,a:"center"});T("Criterio de evaluación",X+c0+c1/2,y+10,{s:8,a:"center"});T("Calificación",X+c0+c1+cc*BANDS.length/2,y+4.2,{s:8,a:"center"});
    BANDS.forEach((b,i)=>{box(X+c0+c1+i*cc,y+6,cc,12,hf);const L=doc.splitTextToSize(b[0],cc-2);L.forEach((l,k)=>T(l,X+c0+c1+i*cc+cc/2,y+12-(L.length-1)*1.6+k*3.2,{s:7,a:"center"}))});
    y+=18;const mq=ar.qs.find(q=>q.type==="matrix"),tq=ar.qs.find(q=>q.type==="text");
    (mq?mq.rows:[]).forEach((row,i)=>{const rh=19,m=String(row).match(/^([A-ZÁÉÍÓÚÑ ]{3,}):\s*(.*)$/);
      box(X,y,c0,rh);box(X+c0,y,c1,rh);T(i+1,X+c0/2,y+rh/2+1,{s:8,a:"center"});
      if(m){T(m[1]+":",X+c0+2,y+4,{b:1,s:7.5});wrapC(m[2],X+c0+2,y+8,c1-4,{s:7.5})}else wrapC(row,X+c0+2,y+6,c1-4,{s:7.5});
      const v=+r.ans[mq.id+"_"+i];doc.line(X+c0+c1,y+rh,X+W,y+rh);doc.line(X+W,y,X+W,y+rh);BANDS.forEach((b,k)=>{const cx=X+c0+c1+k*cc+cc/2,cy=y+rh/2;doc.circle(cx,cy,2,"S");if(v===k+1){doc.setFillColor(0);doc.circle(cx,cy,1.2,"F")}});y+=rh});
    /* mejora */
    y+=8;y+=wrapC(tq?tq.text:ITXT,X,y,W,{s:9.5})+2;
    const ans=((tq&&r.ans[tq.id]||"").trim())||"-",L=ans?doc.splitTextToSize(ans,W-2):[];const nl=Math.max(3,L.length);
    doc.setLineDashPattern([1.6,1.6],0);for(let k=0;k<nl;k++){const ly=y+7+k*8;doc.line(X,ly,X+W,ly);if(L[k]){doc.setLineDashPattern([],0);T(L[k],X+1,ly-1.6,{s:9});doc.setLineDashPattern([1.6,1.6],0)}}
    doc.setLineDashPattern([],0);
    doc.setTextColor(120);T(`Registro: ${nm(r.email)} · ficha ${pf.ficha||""} · ${per.label}`,X,288,{s:7});
    const fn=`${F.codigo} - ${ar.name} - ${nm(r.email)} - ${per.label}.pdf`.replace(/[\\/:*?"<>|]/g,"");
    await saveBlob(fn,doc.output("blob"));
  }catch(e){U.herr="No se pudo exportar el PDF: "+(e.message||e)}
  render();
}
function viewVig(){
  const v=vigInfo(),rg=S.vigencia||[];
  const bad=rg.some(x=>x.d&&x.h&&x.h<x.d);
  const ban=v.activa?`<div style="background:#e6f4ea;color:#1e7e34;padding:14px 18px;border-radius:8px;font-weight:700">✅ ENCUESTA ACTIVA — hoy (${fmtD(v.hoy)}) está dentro de un plazo.</div>`
   :`<div style="background:#fdecea;color:#b03a2e;padding:14px 18px;border-radius:8px;font-weight:700">⛔ ENCUESTA INACTIVA — ${v.hayRangos?"hoy ("+fmtD(v.hoy)+") está fuera de todos los plazos."+(v.proxima?" Se activará el "+fmtD(v.proxima)+".":""):"no hay plazos registrados."} Quien abra el link verá "${v.hayRangos?"La encuesta ha expirado":"La encuesta está inactiva"}".</div>`;
  return `<h3 style="margin:0 0 6px">Vigencia de la encuesta</h3>
  <p class="hint">Defina uno o más rangos de fechas (inclusive) en los que la encuesta estará activa. Fuera de esos rangos, o si no hay ninguno, el link mostrará que la encuesta expiró. Se usa la hora de Lima.</p>${ban}
  ${bad?`<div class="err" style="margin-top:10px">Hay un plazo donde la fecha final es anterior a la inicial.</div>`:""}
  <table style="margin-top:14px"><tr><th>DESDE</th><th>HASTA</th><th>DESCRIPCIÓN (opcional)</th><th></th></tr>
  ${rg.map((x,i)=>`<tr><td><input type="date" data-a="vg" data-i="${i}" data-k="d" value="${esc(x.d)}"></td><td><input type="date" data-a="vg" data-i="${i}" data-k="h" value="${esc(x.h)}"></td><td><input type="text" data-a="vgl" data-i="${i}" value="${esc(x.l||"")}" placeholder="Ej. Encuesta enero 2027"></td><td><button class="btn sm ghost" data-a="vgdel" data-v="${i}">Eliminar</button></td></tr>`).join("")||`<tr><td colspan="4" class="hint">Sin plazos: la encuesta está inactiva.</td></tr>`}</table>
  <p><button class="btn sm" data-a="vgadd">＋ Agregar plazo</button></p>`}
function pendData(){
  const u=user(),adm=u.role==="administrador",per=S.periods.find(p=>p.id===(U.per||cur().id))||cur();
  const mine=S.areas.filter(a=>adm||(u.areas||[]).includes(a.id));
  const enc=S.users.filter(x=>x.role==="encuestado");
  const done=(em,aid)=>per.res.some(r=>r.email===em&&r.area===aid);
  const info=x=>{const p=(per.prof||{})[x.email]||profOf(x.email)||{};return [p.ger,p.eq].filter(Boolean).join(" · ")};
  return {per,mine,list:mine.map(a=>{
    const ppl=enc.filter(x=>x.acc[a.id]);
    const falta=ppl.filter(x=>!done(x.email,a.id));
    return {a,tot:ppl.length,ok:ppl.length-falta.length,falta:falta.map(x=>({n:fullName(x),f:x.ficha,info:info(x),
      st:S.areas.filter(b=>x.acc[b.id]).map(b=>({b,ok:done(x.email,b.id),here:b.id===a.id}))}))}})}}
function viewPend(){
  const d=pendData(),per=d.per;
  const head=`<div class="row"><label style="font-weight:700">Periodo:</label>
  <select style="max-width:240px" data-a="per">${S.periods.slice().reverse().map(p=>`<option value="${p.id}" ${p.id===per.id?"selected":""}>${esc(p.label)}${p.open?" (abierta)":""}</option>`).join("")}</select></div>`;
  if(!d.mine.length)return head+`<p class="hint" style="margin-top:14px">No tiene procesos asignados. Pida al administrador que se los asigne en Usuarios ECRF.</p>`;
  const cards=d.list.map(x=>{const open=U.pa===x.a.id,n=x.falta.length;
    return `<div style="border:1px solid var(--line,#ddd);border-radius:8px;margin-top:12px;overflow:hidden">
    <button class="btn ghost" style="width:100%;text-align:left;display:flex;gap:10px;align-items:center;border:0;border-radius:0" data-a="pa" data-v="${x.a.id}">
      <span style="font-size:20px">${x.a.icon||""}</span><b style="flex:1">${esc(x.a.name)}</b>
      <span>${x.ok} de ${x.tot} completaron</span>
      <span style="padding:2px 10px;border-radius:12px;font-weight:700;color:#fff;background:${n?"#c0392b":"#27ae60"}">${n?n+" pendiente"+(n>1?"s":""):"Al día"}</span>
      <span>${open?"▲":"▼"}</span></button>
    ${open?`<div style="padding:4px 14px 14px">${n?`<table><tr><th>PERSONA</th><th>FICHA</th><th>GERENCIA · EQUIPO</th><th>SUS ENCUESTAS</th></tr>${x.falta.map(p=>`<tr><td><b>${esc(tc(p.n))}</b></td><td>${esc(p.f)}</td><td>${esc(p.info||"—")}</td><td>${p.st.map(t=>`<span style="display:inline-block;margin:2px 4px 2px 0;padding:2px 8px;border-radius:10px;font-size:12px;background:${t.ok?"#e6f4ea":"#fdecea"};color:${t.ok?"#1e7e34":"#b03a2e"}">${t.ok?"✓":"✗"} ${esc(t.b.name)}${t.here?" (falta esta)":""}</span>`).join("")}</td></tr>`).join("")}</table>`:`<p class="hint">Todas las personas con acceso a este formulario ya lo completaron.</p>`}</div>`:""}</div>`}).join("");
  return head+`<p class="hint" style="margin-top:12px">Pulse un formulario para ver quién falta completarlo. ${per.open?"":"(Esta ronda está cerrada.)"}</p>`+cards}
function viewHist(adm){
  const per=S.periods.find(p=>p.id===(U.per||cur().id))||cur();
  const enc=S.users.filter(u=>u.role==="encuestado");
  const esperadas=enc.reduce((n,u)=>n+S.areas.filter(a=>u.acc[a.id]).length,0);
  const tot=avg(per.res);
  const cards=S.areas.map(a=>{const rs=per.res.filter(r=>r.area===a.id),v=avg(rs);return `<div class="stat"><small>${a.icon} ${esc(a.name.toUpperCase())}</small><b>${v?v.toFixed(1):"—"}</b><small>${rs.length} respuesta(s)</small></div>`}).join("");
  const rows=per.res.map((r,i)=>{const a=area(r.area),v=avg([r]);return `<tr><td><b>${esc(nm(r.email))}</b>${(per.prof||{})[r.email]?`<br><small style="color:var(--mut)">${esc(per.prof[r.email].eq)} · ficha ${esc(per.prof[r.email].ficha)}</small>`:""}</td><td>${a?a.icon+" "+esc(a.name):esc(r.area)}</td><td class="c">${v?v.toFixed(1)+" / 5 · "+bandOf(v):"—"}</td><td>${esc(r.ts)}</td><td style="white-space:nowrap"><button class="btn ghost sm" data-a="det" data-v="${i}">${adm?"Ver / editar":"Ver"}</button> <button class="btn ghost sm" data-a="pdf" data-v="${i}">⬇ Exportar PDF</button></td></tr>`}).join("");
  return `<div class="row"><label style="font-weight:700">Periodo:</label>
  <select style="max-width:240px" data-a="per">${S.periods.slice().reverse().map(p=>`<option value="${p.id}" ${p.id===per.id?"selected":""}>${esc(p.label)}${p.open?" (abierta)":""}</option>`).join("")}</select>
  ${adm&&per.open&&!REMOTE?`<button class="btn sm" data-a="newper" style="margin-left:auto">＋ Nueva ronda</button>`:""}</div>
  <div class="stats"><div class="stat"><small>PROMEDIO GENERAL</small><b>${tot?tot.toFixed(1):"—"}</b><small>sobre ${NB()}</small></div>
  <div class="stat"><small>PARTICIPACIÓN</small><b>${per.res.length}/${esperadas}</b><small>áreas respondidas</small></div>
  <div class="stat"><small>ESTADO</small><b style="font-size:20px">${per.open?"Abierta":"Cerrada"}</b></div></div>
  <div class="stats">${cards}</div>${U.herr?`<div class="err">${esc(U.herr)}</div>`:""}
  ${rows?`<table><tr><th>ENCUESTADO</th><th>ÁREA</th><th class="c">PROMEDIO</th><th>FECHA</th><th></th></tr>${rows}</table>`:`<div class="ro">Aún no hay respuestas en este periodo.</div>`}`;
}
function viewDetail(adm){
  const per=S.periods.find(p=>p.id===(U.per||cur().id))||cur();
  const r=per.res[U.det.i],a=area(r.area),pf=(per.prof||{})[r.email];
  const ro=!(adm&&U.edit);
  return `<button class="btn ghost sm" data-a="back">← Volver</button>
  <h2 style="font-size:22px;margin-top:12px">${esc(nm(r.email))} · ${a.icon} ${esc(a.name)} · ${esc(per.label)}</h2>
  ${pf?`<div class="ro">Gerencia: ${esc(pf.ger)} · Equipo: ${esc(pf.eq)} · Ficha: ${esc(pf.ficha)}</div>`:""}
  ${a.qs.map((q,i)=>qHTML({...q,text:(i+1)+". "+q.text,req:0},r.ans,ro).replace(/data-a="ans"/g,'data-a="eans"').replace(/data-a="txt"/g,'data-a="etxt"')).join("")}
  <div class="nav"><span></span>${adm?`<span class="row">${U.edit?`<button class="btn" data-a="saveedit">Guardar cambios</button>`:`<button class="btn" data-a="startedit">✏️ Editar respuestas</button>`}<button class="btn red" data-a="rdel">${U.cdel?"¿Seguro? Eliminar respuesta":"🗑 Eliminar respuesta"}</button></span>`:""}</div>`;
}
function viewAcc(){
  const enc=S.users.filter(u=>u.role==="encuestado"&&!u.ex);
  return viewPadron()+`<h3 style="margin:28px 0 4px">Acceso por proceso</h3><p class="lead" style="margin-top:0">Aquí aparece automáticamente cada persona que registres arriba en “Fichas con sus nombres”. Equivale al Excel: <b>✓</b> = tiene acceso a esa área, <b>✗</b> = no. El encuestado solo recorre las áreas con ✓ y la encuesta termina al acabar la última.</p>
  <table><tr><th>ENCUESTADOS</th>${S.areas.map(a=>`<th class="c">${a.icon} ${esc(a.name.toUpperCase())}</th>`).join("")}</tr>
  ${enc.length?"":`<tr><td colspan="9" style="text-align:center;padding:16px">Agrega fichas arriba y aparecerán aquí.</td></tr>`}${enc.map(u=>`<tr><td><b>${esc(tc(fullName(u)))}</b><br><small style="color:var(--mut)">${(()=>{const p=profOf(u.email);return p?esc(p.ger)+" · Equipo "+esc(p.eq):"Gerencia y equipo: se registran al responder"})()}</small><br><small style="color:var(--mut)">ficha ${esc(u.ficha||"—")}</small></td>${S.areas.map(a=>{const on=u.acc[a.id];return `<td class="c"><button class="mk ${on?"v":"x"}" data-a="tog" data-v="${esc(u.email)}|${a.id}">${on?"✓":"✗"}</button></td>`}).join("")}</tr>`).join("")}</table>
  ${U.perr?`<div class="err">${esc(U.perr)}</div>`:""}
  <div class="note" style="margin-left:0">El nombre se toma del padrón de fichas de arriba. ${REMOTE?"Los cambios se guardan solos en el Google Sheet.":"En la versión real esta tabla sería una hoja de Google Sheets."}</div>`;
}

/* ===== Formato de encuesta (versiones) ===== */
function normT(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim()}
function fvLabel(f){const i=(S.formatos||[]).findIndex(x=>x.id===f.id);return "Versión "+(i<0?(S.formatos||[]).length+1:i+1)}
function fvSub(f){return [f.fmt.codigo,f.fmt.revision?"revisión "+f.fmt.revision:""].filter(Boolean).join(" · ")}
function fvAct(){return (S.formatos||[]).find(f=>f.id===S.fvAct)}
function slug(t){return normT(t).split(" ").slice(0,3).join("-").replace(/-+$/,"")||"proc"}
function makeFormatoFromState(name){
  const a0=S.areas[0],mq=a0&&a0.qs.find(q=>q.type==="matrix"),tq=a0&&a0.qs.find(q=>q.type==="text");
  return {id:"v"+Date.now(),name:name||"GPFO0410 versión 4 (inicial)",file:"",ts:new Date().toISOString(),fmt:{...S.formato},bands:BANDS.map(b=>[...b]),
    procesos:S.areas.map(a=>({pbold:a.pbold||a.name,ptext:a.ptext||""})),criterios:mq?[...mq.rows]:[...ROWS],mejora:tq?tq.text:ITXT,logo:null}
}
function applyBandsOnly(){const f=fvAct();if(f&&f.bands&&f.bands.length)BANDS=f.bands.map(b=>[...b])}
function applyFormato(f){
  S.oldAreas=S.oldAreas||[];
  const pool=[...S.areas,...S.oldAreas],used=new Set(),out=[];
  BANDS=f.bands.map(b=>[...b]);
  f.procesos.forEach((p,i)=>{
    const np=normT(p.pbold);
    let a=pool.find(x=>!used.has(x.id)&&(normT(x.pbold||x.name).startsWith(np)||np.startsWith(normT(x.pbold||x.name))||np.startsWith(normT(x.name))||normT(x.name).startsWith(np)));
    if(!a){let id=slug(p.pbold),k=2;while(pool.some(x=>x.id===id)||used.has(id))id=slug(p.pbold)+(k++);
      a={id,name:p.pbold.split(/ en | de las /)[0].slice(0,60),icon:"📋",proc:"PROCESO "+p.pbold.split(/ en | de las /)[0].toUpperCase().replace(/\.$/,"")+" - ECRF",qs:[]};pool.push(a)}
    used.add(a.id);a.pbold=p.pbold;a.ptext=p.ptext||"";
    const pre="p"+(i+1),oq=(a.qs||[]).find(q=>q.type==="matrix"),ot=(a.qs||[]).find(q=>q.type==="text");a.qs=[{id:oq?oq.id:pre+"_m",type:"matrix",text:"Seleccione una única opción por cada criterio evaluado de acuerdo a su nivel de satisfacción",rows:[...f.criterios],req:1},{id:ot?ot.id:pre+"_t",type:"text",text:f.mejora,hint:"(No es obligatorio)"}];
    out.push(a)});
  /* conserva las respuestas antiguas: sus preguntas viejas quedan en oldAreas */
  S.oldAreas=pool.filter(x=>!used.has(x.id));
  S.areas=out;S.formato={...f.fmt};S.fvAct=f.id;
  S.users.forEach(u=>{u.acc=u.acc||{};S.areas.forEach(a=>{if(u.acc[a.id]==null)u.acc[a.id]=0})});
  U.ar=null;
}
/* --- lectura del Word --- */
async function parseFormatoDocx(file){
  await loadLibs();
  const buf=await file.arrayBuffer(),z=new PizZip(buf);
  const dp=new DOMParser(),rd=n=>z.file(n)?dp.parseFromString(z.file(n).asText(),"application/xml"):null;
  const body=rd("word/document.xml");if(!body)throw new Error("El archivo no parece un Word válido.");
  const hdrs=Object.keys(z.files).filter(n=>/^word\/header\d*\.xml$/.test(n)).map(rd);
  const paras=d=>Array.from(d.getElementsByTagName("w:p")).map(p=>{
    const runs=Array.from(p.getElementsByTagName("w:r")).map(r=>{const t=Array.from(r.getElementsByTagName("w:t")).map(x=>x.textContent).join("");const b=r.getElementsByTagName("w:rPr")[0];const bb=b&&b.getElementsByTagName("w:b")[0];return {t,b:!!bb&&!/^(0|false)$/.test(bb.getAttribute("w:val")||"")}});
    return {runs,text:runs.map(r=>r.t).join("").replace(/\s+/g," ").trim()}});
  const bp=paras(body),hp=hdrs.flatMap(paras);
  const all=[...hp,...bp].map(p=>p.text).filter(Boolean);
  const grab=(re)=>{for(const t of all){const m=t.match(re);if(m)return m[1].trim()}return ""};
  const fmt={codigo:grab(/C[óo]digo:\s*(\S+)/i),revision:grab(/Revisi[óo]n:\s*(\S+)/i),aprobado:grab(/Aprobado:\s*(\S+)/i),fecha:grab(/Fecha:\s*(\d{4}[.\-/]\d{1,2}[.\-/]\d{1,2}|\S+)/i),titulo:(all.find(t=>/ENCUESTA/.test(t)&&t.length<120)||"").trim(),equipo:""};
  const txt=bp.map(p=>p.text);
  const iEq=txt.findIndex(t=>/EQUIPO EVALUADO/i.test(t));
  if(iEq>=0){fmt.equipo=txt.slice(iEq+1).find(t=>t&&!/^FECHA/i.test(t))||""}
  const iP=txt.findIndex(t=>/^PROCESO EVALUADO/i.test(t)),iI=txt.findIndex((t,i)=>i>iP&&/^Indicaciones/i.test(t));
  if(iP<0||iI<0)throw new Error("No encontré la sección “PROCESO EVALUADO” / “Indicaciones”.");
  const procesos=[];
  bp.slice(iP+1,iI).forEach(p=>{if(!p.text)return;
    const nb=s=>s.replace(/\s+/g," ");
    const pb=nb(p.runs.filter(r=>r.b).map(r=>r.t).join("")).trim(),pt=nb(p.runs.filter(r=>!r.b).map(r=>r.t).join("")).trim();
    procesos.push({pbold:pb||p.text,ptext:pb?(pt?(/^[:;,.]/.test(pt)?pt:" "+pt):""):""})});
  if(!procesos.length)throw new Error("No encontré procesos evaluados.");
  const iS=txt.findIndex((t,i)=>i>iI&&/^Seleccione/i.test(t));
  const bands=[];txt.slice(iI,iS<0?undefined:iS).forEach(t=>{const m=t.match(/^(\d)\s*=\s*(.+)$/);if(m)bands.push([m[2].trim(),m[1]])});
  /* criterios: filas de tabla cuyo primer celda es un número */
  const criterios=[];let hb=[];
  Array.from(body.getElementsByTagName("w:tr")).forEach(tr=>{
    const cells=Array.from(tr.childNodes).filter(n=>n.nodeName==="w:tc");if(cells.length<2)return;
    const ct=c=>paras(c).map(p=>p.text).filter(Boolean);
    const c0=ct(cells[0]).join(" ");
    if(/^\d+$/.test(c0)){let t=ct(cells[1]).join(" ").trim();if(!t)return;
      t=t.replace(/^([A-ZÁÉÍÓÚÑ ]{3,}):?\s+(?=\S)/,(m,a)=>/¿/.test(t.slice(m.length-1,m.length+1))||t.slice(a.length).trim().startsWith(":")||m.includes(":")||t.slice(m.length).startsWith("¿")?a.trim()+": ":m);
      t=t.replace(/\s+([?¡!.,:])/g,"$1").replace(/¿\s+/g,"¿");criterios.push(t)}
    else if(!hb.length&&cells.length>=5){const hs=cells.map(c=>ct(c).join(" "));if(hs.slice(-5).every(h=>/satisf/i.test(h)))hb=hs.slice(-5)}});
  if(!criterios.length)throw new Error("No encontré la tabla de criterios (filas numeradas).");
  let bs=bands.length>=2?bands:hb.map((h,i)=>[h,String(i+1)]);
  if(bs.length<2)throw new Error("No encontré la escala de calificación.");
  let mejora=(txt.slice(iS<0?iI:iS).find(t=>/mejorar/i.test(t))||"").replace(/[:\s]+$/,"").replace(/\s+([?])/g,"$1").trim();
  if(!mejora)mejora=ITXT;
  /* logo */
  let logo=null;const im=Object.keys(z.files).filter(n=>/^word\/media\/.+\.(png|jpe?g)$/i.test(n)).sort()[0];
  if(im){const u8=z.file(im).asUint8Array();if(u8.length<350000){let s2="";for(let i=0;i<u8.length;i+=0x8000)s2+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));logo=`data:image/${/\.png$/i.test(im)?"png":"jpeg"};base64,`+btoa(s2)}}
  return {id:"v"+Date.now(),name:(fmt.codigo?fmt.codigo+" ":"")+(fmt.revision?"revisión "+fmt.revision:file.name.replace(/\.docx$/i,"")),file:file.name,ts:new Date().toISOString(),fmt,bands:bs,procesos,criterios,mejora,logo};
}
function fvSummary(f){return `<div style="font-size:13.5px;line-height:1.5"><b>${esc(f.fmt.titulo||"")}</b><br>Código <b>${esc(f.fmt.codigo)}</b> · Revisión <b>${esc(f.fmt.revision)}</b> · Aprobado ${esc(f.fmt.aprobado)} · Fecha ${esc(f.fmt.fecha)}<br>Equipo evaluado: ${esc(f.fmt.equipo)}<br>
  <b>Escala:</b> ${f.bands.map(b=>esc(b[1])+" = "+esc(b[0])).join(" · ")}<br>
  <b>${f.procesos.length} proceso(s):</b><ol style="margin:4px 0 4px 20px;padding:0">${f.procesos.map(p=>`<li><b>${esc(p.pbold)}</b>${esc(p.ptext)}</li>`).join("")}</ol>
  <b>${f.criterios.length} criterio(s):</b><ol style="margin:4px 0 4px 20px;padding:0">${f.criterios.map(c=>`<li>${esc(c)}</li>`).join("")}</ol>
  <b>Pregunta final:</b> ${esc(f.mejora)}</div>`}
function viewFmt(){
  const act=fvAct(),vs=(S.formatos||[]).slice().reverse();
  return `<p class="lead" style="margin-top:0">Carga el formulario de encuesta en Word (.docx). La aplicación lee el código, procesos, escala, criterios y pregunta final, y adapta el formulario y los PDF a esa versión. Se guarda un historial para volver a una versión anterior o eliminarla.</p>
  <div class="row"><label class="btn" style="cursor:pointer">📤 Cargar formulario (.docx)<input type="file" accept=".docx" data-a="fmtup" style="display:none"></label>
  <span class="lead" style="margin:0">En uso: <b>${act?esc(fvLabel(act))+" ("+esc(fvSub(act))+")":"—"}</b></span></div>
  ${U.ferr?`<div class="err">${esc(U.ferr)}</div>`:""}${U.fok?`<div class="ok">${esc(U.fok)}</div>`:""}
  ${U.fnew?`<div class="stat" style="margin:14px 0;padding:16px;background:#fff8e1;border:1px solid #e6c200"><b style="font-size:16px;display:block;margin-bottom:6px">Se guardará como ${esc(fvLabel(U.fnew))}. Vista previa de lo que se leyó del archivo “${esc(U.fnew.file)}”</b>${fvSummary(U.fnew)}
    <div class="row" style="margin-top:12px"><button class="btn" data-a="fmtsave" data-v="1">✔ Guardar y usar esta versión</button><button class="btn ghost" data-a="fmtsave" data-v="0">Guardar sin activar</button><button class="btn ghost" data-a="fmtcancel">Cancelar</button></div></div>`:""}
  <h3 style="margin:22px 0 6px">Historial de versiones</h3>
  <table><tr><th>VERSIÓN</th><th>CARGADA</th><th>CONTENIDO</th><th></th></tr>${vs.map(f=>`<tr><td><b>${esc(fvLabel(f))}</b> <small>${esc(fvSub(f))}</small>${f.id===S.fvAct?` <span class="sec" style="margin:0 0 0 6px;padding:2px 8px">EN USO</span>`:""}<br><small style="color:var(--mut)">${esc(f.file||"formato inicial")}</small></td><td>${esc(fmtTs(f.ts))}</td><td><small>${f.procesos.length} procesos · ${f.criterios.length} criterios · escala 1–${f.bands.length}</small></td>
   <td style="white-space:nowrap">${f.id===S.fvAct?"":`<button class="btn ghost sm" data-a="fmtuse" data-v="${f.id}">Usar esta versión</button> `}<button class="btn ghost sm" data-a="fmtview" data-v="${f.id}">${U.fview===f.id?"Ocultar":"Ver"}</button> ${f.id===S.fvAct||vs.length<2?"":`<button class="btn red sm" data-a="fmtdel" data-v="${f.id}">${U.fdel===f.id?"¿Seguro? Eliminar":"🗑 Eliminar"}</button>`}</td></tr>${U.fview===f.id?`<tr><td colspan="4" style="background:#fafafa">${fvSummary(f)}</td></tr>`:""}`).join("")}</table>
  <div class="note" style="margin-left:0">Al cambiar de versión, las respuestas ya registradas se conservan. Los procesos que ya no estén en el formulario nuevo dejan de mostrarse a los encuestados, y los accesos de cada persona se mantienen para los procesos que coincidan por nombre. La versión en uso no se puede eliminar.</div>`;
}
function viewQs(){
  return `<p class="lead" style="margin-top:0">Edita los títulos, las preguntas y las afirmaciones del formulario. Las gerencias y equipos los edita el administrador en Dominios.</p>
  ${user().role==="administrador"?`<h3 style="margin:14px 0 6px">📄 Datos del formato (cabecera del PDF)</h3><div class="row">${[["titulo","Título del formato",360],["equipo","Equipo evaluado",300],["codigo","Código",110],["revision","Revisión",90],["aprobado","Aprobado",110],["fecha","Fecha del formato",130]].map(f=>`<label style="font-size:12px;font-weight:700">${f[1]}<br><input type="text" data-a="fmt" data-k="${f[0]}" value="${esc(S.formato[f[0]]||"")}" style="width:${f[2]}px"></label>`).join("")}</div>`:""}
  ${scopeAreas().length?"":`<div class="ro">No tienes procesos a cargo. El administrador te los asigna.</div>`}
  ${scopeAreas().map(a=>`<h3 style="margin:20px 0 6px">${a.icon} ${esc(a.name)}</h3>
  <label class="t" style="font-weight:700;font-size:14px">Título del proceso (es el título de la encuesta de este proceso)</label><input type="text" data-a="proc" data-v="${a.id}" value="${esc(a.proc||"")}">
  <label class="t" style="font-weight:700;font-size:14px;margin-top:10px">Proceso evaluado (texto en negrita y complemento)</label><div class="row"><input type="text" data-a="pbold" data-v="${a.id}" value="${esc(a.pbold||"")}" style="flex:2;min-width:240px"><input type="text" data-a="ptext" data-v="${a.id}" value="${esc(a.ptext||"")}" style="flex:3;min-width:240px" placeholder="Complemento (opcional)"></div>
  ${a.qs.map(q=>`<div style="background:#f1f9ff;border-radius:14px;padding:10px;margin:10px 0"><div class="qedit"><input type="text" value="${esc(q.text)}" data-a="qtext" data-v="${a.id}|${q.id}"><span class="pill" style="text-align:center">${{matrix:"Cuadro de calificación",scale:"Escala",choice:"Opciones",text:"Texto libre"}[q.type]}</span><button class="btn red sm" data-a="qdel" data-v="${a.id}|${q.id}">✕</button></div>
  ${q.type==="matrix"?q.rows.map((rw,i)=>`<div class="qedit"><input type="text" value="${esc(rw)}" data-a="mrow" data-v="${a.id}|${q.id}|${i}"><span></span><button class="btn red sm" data-a="rowdel" data-v="${a.id}|${q.id}|${i}">✕</button></div>`).join("")+`<button class="btn ghost sm" data-a="rowadd" data-v="${a.id}|${q.id}">＋ Añadir afirmación</button>`:""}</div>`).join("")}
  <div class="row"><select style="max-width:230px" id="nt-${a.id}"><option value="matrix">Cuadro de calificación</option><option value="text">Texto libre</option></select><button class="btn ghost sm" data-a="qadd" data-v="${a.id}">＋ Añadir pregunta</button></div>`).join("")}`;
}
/* ===== Render y eventos ===== */
function render(){
  const y=scrollY,u=U.panel?user():null;
  $("who").innerHTML=(!u?`<button class="usrbtn" data-a="stafflogin" title="Ingresar supervisor" aria-label="Ingresar supervisor"><svg viewBox="0 0 100 100" width="40" height="40" aria-hidden="true" style="pointer-events:none"><circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="50" cy="38" r="15.500" fill="currentColor"/><path d="M22 76c1-14 8-23 17-28 4 3 8 5 11 5s7-2 11-5c9 5 16 14 17 28-9 4-18 5-28 5s-19-1-28-5z" fill="currentColor"/></svg></button>`:"")+(u?`<span class="pill">${esc(tc(u.name))}</span><span class="pill role">${esc(u.role.toUpperCase())}</span><button class="btn ghost sm" data-a="logout">Salir</button>`:"");
  $("panel").innerHTML=u?`<div class="panelw">${viewStaff()}</div>`:viewForm();
  const mk=U.login?"1|"+(U.lerr||""):"";if(mk!==U._mk){U._mk=mk;$("modal").innerHTML=U.login?`<div class="mbk"><div class="mbx"><h3>🔐 Acceso de supervisor</h3><div style="color:var(--mut)">Ingresa con tu usuario y contraseña.</div>
   <label for="lu">Usuario</label><input type="text" id="lu" autocomplete="off" placeholder="Usuario">
   <label for="lp">Contraseña</label><input type="password" id="lp" autocomplete="off" placeholder="Contraseña">
   ${U.lerr?`<div class="err">${esc(U.lerr)}</div>`:""}
   <div class="row"><button class="btn ghost" data-a="lcancel">Cancelar</button><button class="btn" data-a="lgo">Ingresar</button></div></div></div>`:""}
  if(U.rf){const e=$(U.rf);U.rf=null;if(e)e.focus()}
  if(U.login&&U.focus){U.focus=0;const f=$("lu");f&&f.focus()}
  scrollTo(0,y);
}
function staffLogin(){
  const u=($("lu").value||"").trim().toLowerCase(),p=$("lp").value||"";
  if(REMOTE){if(U.lbusy)return;U.lbusy=true;
    call("login",{auth:{usr:u,pw:p}}).then(r=>{U.lbusy=false;
      if(!r.ok){U.lerr=r.error||"Usuario o contraseña incorrectos.";return render()}
      U.cred={usr:u,pw:p};sessionStorage.setItem("ecrf-cred",JSON.stringify(U.cred));buildStaff(r);
      U.login=false;U.lerr="";U.panel=true;U.tab="hist";U.det=null;U.per=null;if(!r.config&&r.user.role==="administrador")save();render();scrollTo(0,0)}).catch(()=>{U.lbusy=false;U.lerr="No se pudo conectar con el servidor.";render()});return}
  const m=S.users.find(x=>x.role!=="encuestado"&&String(x.usr||"").toLowerCase()===u&&x.pw===p);
  if(!m){U.lerr="Usuario o contraseña incorrectos.";return render()}
  U.login=false;U.lerr="";U.sess=m.email;U.panel=true;U.tab="hist";U.det=null;U.per=null;render();scrollTo(0,0);
}
document.addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest("[data-a=stafflogin]");if(b&&!U.login){U.login=true;U.lerr="";U.focus=1;render()}});
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-a]");if(!b||/^(SELECT|TEXTAREA|INPUT)$/.test(b.tagName))return;
  const a=b.dataset.a,v=b.dataset.v;
  if(a==="ans"){const ar=areaByKey(b.dataset.q);(U.draft[ar.id]=U.draft[ar.id]||{})[b.dataset.q]=isNaN(v)?v:+v;U.err="";render()}
  else if(a==="retry")boot();
  else if(a==="ident"&&REMOTE){const d=U.draft.__datos||{},f=(d.ficha||"").trim();U.tried=true;U.err="";
    if(!d.ger||!d.eq||!f){U.err="Complete gerencia, equipo y ficha.";return render()}
    U.busy=true;render();
    call("ident",{ficha:f}).then(r=>{U.busy=false;
      if(r.expired){U.vig=r.vig;U.err=""}
      else if(!r.ok)U.err=r.error||"Su ficha no está habilitada para esta encuesta.";
      else if(r.closed||!cur().open)U.err="La encuesta está cerrada en este momento.";
      else{U.enc={email:"f"+f,ficha:f,name:r.nombre,role:"encuestado",acc:Object.fromEntries(r.acc.map(x=>[x,1]))};
        (r.done||[]).forEach(k=>{U.enc.acc[k]=0});
        if(!r.acc.length)U.err="Su ficha no tiene procesos asignados en esta encuesta. Consulte con el administrador.";
        else if(!S.areas.some(x=>U.enc.acc[x.id]))U.err="Usted ya registró su respuesta en esta ronda de la encuesta. Solo se permite una respuesta por persona. Si necesita corregirla, comuníquese con el administrador.";
        else{Object.entries(r.prior||{}).forEach(([k,v])=>{U.draft[k]=v});U.locked=true;U.step=0;U.tried=false}}
      render();scrollTo(0,0)}).catch(()=>{U.busy=false;U.err="No se pudo conectar con el servidor. Inténtalo de nuevo.";render()})}
  else if(a==="ident"){const d=U.draft.__datos||{},u=idUser(),p=cur();U.tried=true;U.err="";
    if(!d.ger||!d.eq||!(d.ficha||"").trim())U.err="Complete gerencia, equipo y ficha.";
    else if(!u||u.role!=="encuestado")U.err="Su ficha no está habilitada para esta encuesta.";
    else if(!p.open)U.err="La encuesta está cerrada en este momento.";
    else if(!S.areas.some(x=>u.acc[x.id]))U.err="Su ficha no tiene procesos asignados. Consulte con el administrador.";
    if(!U.err){U.locked=true;U.step=0;U.tried=false;prefill()}render();scrollTo(0,0)}
  else if(a==="unlock"){U.locked=false;U.err="";render();scrollTo(0,0)}
  else if(a==="next"){U.step=(U.step||0)+1;U.err="";U.tried=false;render();scrollTo(0,0)}
  else if(a==="prev"){U.step=Math.max(0,(U.step||0)-1);U.err="";render();scrollTo(0,0)}
  else if(a==="submit")submitForm();
  else if(a==="redo"){U.locked=false;U.step=0;U.draft={__datos:{}};U.done=false;U.tried=false;U.err="";render();scrollTo(0,0)}
  else if(a==="stafflogin"){U.login=true;U.lerr="";U.focus=1;render()}
  else if(a==="lcancel"){U.login=false;U.lerr="";render()}
  else if(a==="lgo")staffLogin();
  else if(a==="enter"){const u=idUser();U.sess=u.email;U.panel=true;U.tab="hist";U.det=null;U.per=null;render();scrollTo(0,0)}
  else if(a==="logout"&&REMOTE){sessionStorage.removeItem("ecrf-cred");location.reload()}
  else if(a==="logout"){U.locked=false;U.step=0;U.sess=null;U.panel=false;U.draft={__datos:{}};U.done=false;U.tried=false;U.err="";render();scrollTo(0,0)}
  else if(a==="introend")hideIntro();
  else if(a==="intro")playIntro();
  else if(a==="xls")downloadXls();
  else if(a==="tab"){U.tab=v;U.det=null;U.edit=false;U.cdel=0;U.perr=U.derr=U.uerr="";render()}
  else if(a==="fmtuse"){const f=S.formatos.find(x=>x.id===v);if(f){applyFormato(f);U.fok="Ahora se usa: "+fvLabel(f);U.ferr="";save()}render()}
  else if(a==="fmtview"){U.fview=U.fview===v?null:v;render()}
  else if(a==="fmtdel"){if(U.fdel!==v){U.fdel=v}else{if(v!==S.fvAct&&S.formatos.length>1){S.formatos=S.formatos.filter(x=>x.id!==v);U.fok="Versión eliminada.";save()}U.fdel=null}render()}
  else if(a==="fmtcancel"){U.fnew=null;render()}
  else if(a==="fmtsave"){const f=U.fnew;if(f){S.formatos.push(f);if(v==="1"){applyFormato(f);U.fok="Formulario cargado y en uso: "+fvLabel(f)}else U.fok="Versión guardada (sin activar): "+fvLabel(f);U.fnew=null;U.ferr="";save()}render()}
  else if(a==="det"){U.det={i:+v};U.edit=false;render()}
  else if(a==="back"){U.det=null;U.edit=false;render()}
  else if(a==="startedit"){U.edit=true;render()}
  else if(a==="saveedit"){if(REMOTE){const per=S.periods.find(p=>p.id===(U.per||cur().id))||cur(),r=per.res[U.det.i];setSv("Guardando…");call("save",{auth:U.cred,section:"resupd",data:{id:r.id,ans:r.ans}}).then(x=>setSv(x.ok?"✓ Guardado en el Google Sheet":"⚠ "+(x.error||"No se pudo guardar"))).catch(()=>setSv("⚠ Sin conexión"))}else save();U.edit=false;render()}
  else if(a==="eans"){const per=S.periods.find(p=>p.id===(U.per||cur().id))||cur();per.res[U.det.i].ans[b.dataset.q]=isNaN(v)?v:+v;render()}
  else if(a==="tog"){const [em,ar]=v.split("|"),us=S.users.find(x=>x.email===em);us.acc[ar]=us.acc[ar]?0:1;save();render()}
  else if(a==="gadd"){const n=$("gnew").value.trim();U.derr="";if(!n)U.derr="Escriba el nombre de la gerencia.";else if(S.gerencias.some(g=>g.n.toLowerCase()===n.toLowerCase()))U.derr="Esa gerencia ya existe.";else{S.gerencias.push({n,eq:[]});save();U.rf="eqin-"+(S.gerencias.length-1)}render()}
  else if(a==="gdel"){S.gerencias.splice(+v,1);save();render()}
  else if(a==="eqadd")addEq(+v);
  else if(a==="eqdel"){const [g,e]=v.split("|");S.gerencias[+g].eq.splice(+e,1);save();render()}
  else if(a==="sarea"){const [em,ar]=v.split("|"),u=S.users.find(x=>x.email===em);u.areas=u.areas||[];u.areas=u.areas.includes(ar)?u.areas.filter(x=>x!==ar):u.areas.concat(ar);save();render()}
  else if(a==="repgo")genReport(v);
  else if(a==="tplsample"){U.rerr="";sampleTemplate().catch(e=>{U.rerr=e.message;render()})}
  else if(a==="tpldel"){delete S.templates[v];if(REMOTE)call("save",{auth:U.cred,section:"tpldel",data:{area:v}});U.rmsg=null;save();render()}
  else if(a==="pdf"){exportPdf(+v)}
  else if(a==="rv"){U.rv=v;render()}
  else if(a==="vgadd"){const h=todayS();S.vigencia.push({d:h,h:addDays(h,30),l:""});save();render()}
  else if(a==="vgdel"){S.vigencia.splice(+v,1);save();render()}
  else if(a==="pa"){U.pa=U.pa===v?null:v;render()}
  else if(a==="rdel"){if(!U.cdel){U.cdel=1;return render()}const per=S.periods.find(p=>p.id===(U.per||cur().id))||cur();const gone=per.res.splice(U.det.i,1)[0];if(REMOTE&&gone){setSv("Guardando…");call("save",{auth:U.cred,section:"resdel",data:{id:gone.id}}).then(x=>setSv(x.ok?"✓ Guardado en el Google Sheet":"⚠ "+(x.error||"No se pudo guardar"))).catch(()=>setSv("⚠ Sin conexión"))}U.cdel=0;U.det=null;U.edit=false;save();render()}
  else if(a==="padd"){const f=$("pf").value.trim(),n=$("pn").value.trim();U.derr="";if(!/^\d+$/.test(f)||!n)U.derr="Escriba la ficha (solo números) y el nombre.";else if(S.padron.some(x=>x.ficha===f))U.derr="Esa ficha ya está en el padrón.";else{S.padron.push({ficha:f,nombre:n});syncEnc();save()}render()}
  else if(a==="pdel"){S.padron.splice(+v,1);syncEnc();save();render()}
  else if(a==="udel"){S.users=S.users.filter(x=>x.email!==v);save();render()}
  else if(a==="sdel"){S.users=S.users.filter(x=>x.email!==v||x.email===U.sess);save();render()}
  else if(a==="sadd"){const n=$("sn").value.trim(),us=$("su").value.trim(),pw=$("sp").value,r=$("sr").value;U.uerr="";if(!n||!us||!pw)U.uerr="Complete nombre, usuario y contraseña.";else if(S.users.some(x=>String(x.usr||"").toLowerCase()===us.toLowerCase()))U.uerr="Ese usuario ya existe.";else{S.users.push({email:"s"+Date.now(),usr:us,pw,cel:$("sc").value.trim(),name:n.toUpperCase(),role:r,areas:[],acc:{fugas:0,macro:0,sectores:0,catint:0,catop:0,catsis:0}});save()}render()}
  else if(a==="adduser"){const f=$("nf").value.trim(),p=S.padron.find(x=>x.ficha===f);U.perr="";if(!/^\d+$/.test(f))U.perr="Escriba la ficha (solo números).";else if(!p)U.perr="Esa ficha no está en el padrón. Agrégala primero en Fichas con sus nombres.";else if(S.users.some(x=>String(x.ficha)===f))U.perr="Esa ficha ya está en la lista de encuestados.";else{S.users.push({email:"f"+f,ficha:f,name:p.nombre,role:"encuestado",acc:{fugas:0,macro:0,sectores:0,catint:0,catop:0,catsis:0}});save()}render()}
  else if(a==="newper"){const d=new Date(),id="p"+Date.now();S.periods.forEach(p=>p.open=false);S.periods.push({id,label:"Nueva ronda "+d.toISOString().slice(0,10),open:true,prof:{},res:[]});U.per=id;save();render()}
  else if(a==="qdel"){const [ar,qi]=v.split("|"),A=area(ar);A.qs=A.qs.filter(q=>q.id!==qi);save();render()}
  else if(a==="qadd"){const A=area(v),t=$("nt-"+v).value;A.qs.push(t==="matrix"?{id:"q"+Date.now(),type:"matrix",text:MTXT,rows:["Nueva afirmación"],req:1}:{id:"q"+Date.now(),type:"text",text:"Nueva pregunta"});save();render()}
  else if(a==="rowadd"){const [ar,qi]=v.split("|");area(ar).qs.find(q=>q.id===qi).rows.push("Nueva afirmación");save();render()}
  else if(a==="rowdel"){const [ar,qi,ix]=v.split("|"),q=area(ar).qs.find(q=>q.id===qi);if(q.rows.length>1){q.rows.splice(+ix,1);save();render()}}
});
document.addEventListener("input",e=>{
  const t=e.target;if(t.dataset&&t.dataset.num&&/\D/.test(t.value)){const p=t.selectionStart-(t.value.length-t.value.replace(/\D/g,"").length);t.value=t.value.replace(/\D/g,"");try{t.setSelectionRange(p,p)}catch(_){}}
  const a=t.dataset.a;if(!a)return;
  if(a==="dat"){const d=(U.draft.__datos=U.draft.__datos||{});d[t.dataset.k]=t.value;if(t.dataset.k==="ger"){d.eq="";render()}else if(t.dataset.k==="eq")render();else if(t.dataset.k==="ficha"){const bt=document.querySelector("[data-a=ident]");if(bt)bt.disabled=!(d.ger&&d.eq&&(d.ficha||"").trim()||false)||!!U.busy}}
  else if(a==="gers"){S.gerencias=t.value.split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{const k=l.indexOf(":");return k<0?{n:l,eq:[]}:{n:l.slice(0,k).trim(),eq:l.slice(k+1).split(",").map(x=>x.trim()).filter(Boolean)}});save()}
  else if(a==="fmt"){S.formato[t.dataset.k]=t.value;const fa=fvAct();if(fa)fa.fmt={...S.formato};save()}
  else if(a==="pbold"||a==="ptext"){area(t.dataset.v)[a]=t.value;save()}
  else if(a==="gname"){S.gerencias[+t.dataset.v].n=t.value;save()}
  else if(a==="pname"){S.padron[+t.dataset.v].nombre=t.value;const pf=S.padron[+t.dataset.v].ficha,u=S.users.find(x=>String(x.ficha)===pf&&x.role==="encuestado");if(u)u.name=t.value;save()}
  else if(a==="ustaff"){const u=S.users.find(x=>x.email===t.dataset.v);if(u){u[t.dataset.k]=t.dataset.k==="name"?t.value.toUpperCase():t.value;save()}}
  else if(a==="proc"){area(t.dataset.v).proc=t.value;save()}
  else if(a==="vgl"){S.vigencia[+t.dataset.i].l=t.value;save()}
  else if(a==="mrow"){const [ar,qi,ix]=t.dataset.v.split("|");area(ar).qs.find(q=>q.id===qi).rows[+ix]=t.value;save()}
  else if(a==="txt"){const ar=areaByKey(t.dataset.q);(U.draft[ar.id]=U.draft[ar.id]||{})[t.dataset.q]=t.value}
  else if(a==="etxt"){const per=S.periods.find(p=>p.id===(U.per||cur().id))||cur();per.res[U.det.i].ans[t.dataset.q]=t.value}
  else if(a==="qtext"){const [ar,qi]=t.dataset.v.split("|");area(ar).qs.find(q=>q.id===qi).text=t.value;save()}
});
document.addEventListener("change",e=>{const t=e.target;
  if(t.dataset&&t.dataset.a==="vg"){S.vigencia[+t.dataset.i][t.dataset.k]=t.value;save();render();return}
  if(t.dataset.a==="per"){U.per=t.value;U.det=null;render()}
  else if(t.dataset.a==="fmtup"){const f=t.files&&t.files[0];if(!f)return;U.ferr="";U.fok="";U.fnew=null;
    if(!/\.docx$/i.test(f.name)){U.ferr="El archivo debe ser Word (.docx).";return render()}
    parseFormatoDocx(f).then(r=>{U.fnew=r;render()}).catch(e=>{U.ferr="No se pudo leer el formulario: "+(e.message||e);render()});t.value=""}
  else if(t.dataset.a==="tplup"){const f=t.files&&t.files[0];if(!f)return;U.rerr="";
    if(!/\.docx$/i.test(f.name))U.rerr="El archivo debe ser Word (.docx).";
    else if(f.size>2.5*1024*1024)U.rerr="La plantilla pesa más de 2.5 MB; en este boceto es muy grande para guardarse.";
    if(U.rerr)return render();
    f.arrayBuffer().then(buf=>{S.templates=S.templates||{};S.templates[t.dataset.v]={name:f.name,b64:bufToB64(buf),ts:new Date().toISOString()};U.rmsg=null;if(REMOTE){const tp=S.templates[t.dataset.v];return call("save",{auth:U.cred,section:"tplset",data:{area:t.dataset.v,name:tp.name,ts:tp.ts,b64:tp.b64}}).then(x=>{if(!x.ok){delete S.templates[t.dataset.v];U.rerr=x.error||"No se pudo subir la plantilla."}render()})}save();render()}).catch(()=>{U.rerr="No se pudo leer el archivo.";render()})}
  else if(t.dataset.a==="urole"){const u=S.users.find(x=>x.email===t.dataset.v);if(u&&!(u.email===U.sess)){u.role=t.value;save()}render()}
  else if(t.dataset.a==="cuar"){U.ar=t.value;render()}
  else if(t.dataset.a==="dat"&&t.dataset.k==="ficha"){U.step=0;prefill();render()}
});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.dataset&&e.target.dataset.a==="eqin"){e.preventDefault();addEq(+e.target.dataset.v);return}
  if(e.key==="Enter"&&e.target.id==="gnew"){e.preventDefault();document.querySelector("[data-a=gadd]").click();return}
  if(e.key==="Enter"&&U.login&&e.target.closest&&e.target.closest("#modal")){staffLogin();return}if(e.key==="Escape"&&U.login){U.login=false;render();return}
  if(e.key==="Enter"&&e.target.dataset&&e.target.dataset.k==="ficha"){prefill();render()}});

/* ===== Intro animada ===== */
let introRaf=0,introOn=false;
function startStars(cv){
  const ctx=cv.getContext("2d");let w,h,st=[],last=performance.now(),shoot=null;
  const fit=()=>{const d=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*d;cv.height=h*d;ctx.setTransform(d,0,0,d,0,0);
    st=Array.from({length:Math.round(w*h/5200)},()=>({x:Math.random()*w,y:Math.random()*h*.85,r:Math.random()*1.4+.3,s:Math.random()*2+.6,p:Math.random()*6.28,v:Math.random()*4+1}))};
  fit();addEventListener("resize",fit);
  const loop=now=>{if(!introOn){removeEventListener("resize",fit);return}
    const dt=Math.min((now-last)/1000,.05);last=now;ctx.clearRect(0,0,w,h);
    for(const a of st){a.p+=a.s*dt;a.y+=a.v*dt*.5;if(a.y>h)a.y=0;const o=.35+.65*Math.abs(Math.sin(a.p));
      ctx.globalAlpha=o;ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,6.283);ctx.fill();
      if(a.r>1.2){ctx.globalAlpha=o*.5;ctx.fillRect(a.x-a.r*3,a.y-.4,a.r*6,.8);ctx.fillRect(a.x-.4,a.y-a.r*3,.8,a.r*6)}}
    if(!shoot&&Math.random()<.006)shoot={x:Math.random()*w*.8+w*.2,y:Math.random()*h*.3,l:0};
    if(shoot){shoot.l+=dt*700;const g=ctx.createLinearGradient(shoot.x,shoot.y,shoot.x+shoot.l*.7,shoot.y+shoot.l*.3);
      g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(1,"rgba(255,255,255,.9)");ctx.globalAlpha=1;ctx.strokeStyle=g;ctx.lineWidth=1.6;
      ctx.beginPath();ctx.moveTo(shoot.x,shoot.y);ctx.lineTo(shoot.x-shoot.l*.7,shoot.y-shoot.l*.3);ctx.stroke();if(shoot.l>420)shoot=null}
    introRaf=requestAnimationFrame(loop)};
  introRaf=requestAnimationFrame(loop);
}
const TREE_PTS=[[351, 382], [421, 223], [439, 199], [327, 405], [477, 240], [455, 419], [447, 254], [407, 302], [500, 226], [473, 358], [357, 266], [441, 292], [444, 50], [441, 343], [449, 173], [322, 431], [358, 426], [486, 389], [523, 386], [458, 104], [414, 261], [411, 427], [389, 253], [530, 323], [507, 344], [545, 408], [303, 373], [522, 277], [295, 411], [390, 361], [343, 352], [391, 404], [576, 436], [390, 279], [503, 409], [584, 401], [720, 345], [386, 222], [383, 434], [552, 289], [372, 305], [435, 75], [508, 309], [604, 419], [491, 284], [429, 131], [443, 387], [584, 125], [133, 142], [275, 209], [368, 342], [184, 249], [413, 198], [417, 359], [181, 87], [311, 75], [547, 154], [467, 302], [579, 62], [602, 203], [454, 146], [149, 91], [225, 124], [347, 292], [479, 170], [400, 336], [207, 155], [464, 68], [194, 181], [733, 170], [91, 106], [416, 396], [755, 211], [652, 61], [490, 130], [708, 46], [824, 35], [668, 116], [159, 180], [313, 230]];
let stageRaf=0;
function hideIntro(){const el=$("intro");introOn=false;cancelAnimationFrame(introRaf);cancelAnimationFrame(stageRaf);el.classList.add("hide");setTimeout(()=>{if(!introOn){el.hidden=true;el.innerHTML=""}},900)}
function playIntro(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  cancelAnimationFrame(introRaf);cancelAnimationFrame(stageRaf);
  const el=$("intro");el.classList.remove("hide");el.hidden=false;introOn=true;
  const pts=[[75,470],[330,468],[100,405],[305,400],[118,338],[285,332],[140,272],[262,266],[160,210],[240,205],[178,152],[222,148],[200,108]];
  let d="M"+pts[0][0]+" "+pts[0][1];
  for(let k=1;k<pts.length;k++){const A=pts[k-1],B=pts[k],dx=B[0]-A[0];
    d+=` C${(A[0]+dx*.3).toFixed(1)} ${A[1]+30} ${(B[0]+dx*.16).toFixed(1)} ${B[1]-26} ${B[0]} ${B[1]}`}
  const sp=[];for(let k=0;k<46;k++){sp.push(`<circle class="i-sp" cx="${(Math.random()*340+30).toFixed(0)}" cy="${(Math.random()*440+70).toFixed(0)}" r="${(Math.random()*1.6+.6).toFixed(1)}" style="animation-delay:${(.8+Math.random()*3.6).toFixed(2)}s"/>`)}
  el.innerHTML=`<canvas class="i-stars"></canvas>
  <div class="i-stage2"><svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
   <defs>
    <linearGradient id="gw" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7fd4ff"/><stop offset=".5" stop-color="#d8f3ff"/><stop offset="1" stop-color="#9ad9ff"/></linearGradient>
    <radialGradient id="gs"><stop offset="0" stop-color="#fff3b0"/><stop offset=".4" stop-color="#ffd25a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient>
    <filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="bl2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
   </defs>
   <path class="tw" d="${d}" pathLength="1" fill="none" stroke="#2fa8ff" stroke-width="30" stroke-linecap="round" opacity=".55" filter="url(#bl)"/>
   <path class="tw" d="${d}" pathLength="1" fill="none" stroke="#1d7fe0" stroke-width="17" stroke-linecap="round"/>
   <path class="tw" d="${d}" pathLength="1" fill="none" stroke="url(#gw)" stroke-width="11" stroke-linecap="round"/>
   <path class="tw" d="${d}" pathLength="1" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".9" transform="translate(-1.5 -2)" filter="url(#bl2)"/>
   <g>${sp.join("")}</g>
   <g id="istar" style="opacity:0;transform-origin:200px 92px"><circle cx="200" cy="92" r="46" fill="url(#gs)"/><path d="M200 66 L206.5 84 L225 84 L210 95.500 L215.800 114 L200 103 L184.200 114 L190 95.500 L175 84 L193.500 84Z" fill="#ffd45e" stroke="#fff2b8" stroke-width="1.500" stroke-linejoin="round"/></g>
  </svg></div>
  <div class="i-logo2" id="ilogo"><img src="logo.png" alt="SEDAPAL"></div>
  <button class="i-skip" data-a="introend">Saltar ›</button>`;
  startStars(el.querySelector(".i-stars"));
  const tw=[...el.querySelectorAll(".tw")],star=$("istar"),lg=$("ilogo"),t0=performance.now();
  const T0=.6,DT=4.2,TS=4.9,TL=5.3,TE=8.4,ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  tw.forEach(p=>{p.style.strokeDasharray="1 1";p.style.strokeDashoffset="1"});
  const loop=now=>{if(!introOn)return;const t=(now-t0)/1000;
    const k=Math.min(1,Math.max(0,(t-T0)/DT)),e=ease(k);tw.forEach(p=>p.style.strokeDashoffset=String(1-e));
    const a=Math.min(1,Math.max(0,(t-TS)/.9));star.style.opacity=a;star.style.transform=`scale(${.3+.7*(1-Math.pow(1-a,3))+(a>=1?Math.sin((t-TS-.9)*4)*.04:0)})`;
    lg.style.opacity=Math.min(1,Math.max(0,(t-TL)/1.2));
    if(t>=TE){hideIntro();return}
    stageRaf=requestAnimationFrame(loop)};
  stageRaf=requestAnimationFrame(loop);
}

render();if(REMOTE)boot();
