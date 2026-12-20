/* Projekti shkollor X-5: të dhënat janë fiktive. */
"use strict";

const STORAGE_KEY = "x5-school-competitions-v1";
const initialData = {
  teams: [
    {id:1,name:"Alfa",className:"X-1",captain:"Arti Demo"},
    {id:2,name:"Beta",className:"X-2",captain:"Bora Demo"},
    {id:3,name:"Gamma",className:"X-3",captain:"Dren Demo"},
    {id:4,name:"Delta",className:"X-4",captain:"Era Demo"}
  ],
  competitions: [
    {id:1,title:"Kuizi i diturisë",category:"Akademike",date:"2026-12-12"},
    {id:2,title:"Gara e matematikës",category:"Akademike",date:"2026-12-15"},
    {id:3,title:"Turneu sportiv",category:"Sport",date:"2026-12-18"}
  ],
  participations: [
    {id:1,teamId:1,competitionId:1,status:"Regjistruar"},
    {id:2,teamId:2,competitionId:1,status:"Regjistruar"},
    {id:3,teamId:3,competitionId:2,status:"Regjistruar"},
    {id:4,teamId:4,competitionId:3,status:"Regjistruar"}
  ],
  results: [
    {id:1,teamId:1,competitionId:1,points:90,note:"Vendi i parë"},
    {id:2,teamId:2,competitionId:1,points:78,note:"Vendi i dytë"},
    {id:3,teamId:3,competitionId:2,points:85,note:"Rezultat shembull"}
  ]
};
let data = loadData();
let activeTab = "teams";
let editingId = null;

const $ = (id) => document.getElementById(id);
function clone(value){ return JSON.parse(JSON.stringify(value)); }
function loadData(){
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : clone(initialData);
  } catch (error) {
    console.warn("Të dhënat lokale nuk u lexuan; po përdoren shembujt.", error);
    return clone(initialData);
  }
}
function saveData(){
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
  catch (error) { showMessage("Nuk u ruajtën të dhënat në shfletues.", true); }
}
function nextId(items){ return items.reduce((max,item)=>Math.max(max,item.id),0)+1; }
function byId(items,id){ return items.find(item=>item.id===Number(id)); }
function teamName(id){ return byId(data.teams,id)?.name || "Ekip i panjohur"; }
function competitionName(id){ return byId(data.competitions,id)?.title || "Garë e panjohur"; }
function safeText(value){ return String(value ?? ""); }
function makeCell(row,value){
  const cell=document.createElement("td");
  cell.textContent=safeText(value);
  row.appendChild(cell);
  return cell;
}
function makeOption(select,value,label){
  const option=document.createElement("option");
  option.value=String(value); option.textContent=label; select.appendChild(option);
}
function showMessage(message,isError=false){
  const el=$("formMessage"); el.textContent=message; el.classList.toggle("error",isError);
}
function createInput(labelText,name,type="text",required=true){
  const label=document.createElement("label"); label.className="field";
  const span=document.createElement("span"); span.textContent=labelText;
  const input=document.createElement("input"); input.name=name; input.type=type; input.required=required;
  if(type==="number"){input.min="0";input.step="1";}
  label.append(span,input); return label;
}
function createSelect(labelText,name,items,labelFn){
  const label=document.createElement("label"); label.className="field";
  const span=document.createElement("span"); span.textContent=labelText;
  const select=document.createElement("select"); select.name=name; select.required=true;
  makeOption(select,"","Zgjidh...");
  items.forEach(item=>makeOption(select,item.id,labelFn(item)));
  label.append(span,select); return label;
}
function renderForm(){
  const host=$("formFields"); host.replaceChildren();
  const titles={teams:"ekip",competitions:"garë",participations:"pjesëmarrje",results:"rezultat"};
  $("formTitle").textContent=(editingId?"Ndrysho ":"Shto ")+titles[activeTab];
  if(activeTab==="teams"){
    host.append(createInput("Emri i ekipit","name"),createInput("Klasa","className"),createInput("Kapiteni (fiktiv)","captain"));
  } else if(activeTab==="competitions"){
    host.append(createInput("Emri i garës","title"),createInput("Kategoria","category"),createInput("Data","date","date"));
  } else if(activeTab==="participations"){
    host.append(createSelect("Ekipi","teamId",data.teams,x=>x.name),createSelect("Gara","competitionId",data.competitions,x=>x.title),createInput("Statusi","status"));
  } else {
    host.append(createSelect("Ekipi","teamId",data.teams,x=>x.name),createSelect("Gara","competitionId",data.competitions,x=>x.title),createInput("Pikët","points","number"),createInput("Shënim","note", "text", false));
  }
  $("saveButton").textContent=editingId?"Ruaj ndryshimet":"Ruaj";
  $("cancelEdit").hidden=!editingId;
}
function columns(){
  return {
    teams:[["ID","id"],["Ekipi","name"],["Klasa","className"],["Kapiteni","captain"]],
    competitions:[["ID","id"],["Gara","title"],["Kategoria","category"],["Data","date"]],
    participations:[["ID","id"],["Ekipi",x=>teamName(x.teamId)],["Gara",x=>competitionName(x.competitionId)],["Statusi","status"]],
    results:[["ID","id"],["Ekipi",x=>teamName(x.teamId)],["Gara",x=>competitionName(x.competitionId)],["Pikët","points"],["Shënimi","note"]]
  }[activeTab];
}
function rows(){
  return data[activeTab].filter(item=>{
    const query=$("searchInput").value.trim().toLocaleLowerCase("sq");
    const values=columns().map(([,key])=>typeof key==="function"?key(item):item[key]);
    return values.join(" ").toLocaleLowerCase("sq").includes(query);
  });
}
function renderTable(){
  const head=$("tableHead"); const body=$("tableBody");
  head.replaceChildren(); body.replaceChildren();
  const headerRow=document.createElement("tr");
  columns().forEach(([label])=>{const th=document.createElement("th");th.textContent=label;headerRow.appendChild(th);});
  const actionHead=document.createElement("th");actionHead.textContent="Veprime";headerRow.appendChild(actionHead);head.appendChild(headerRow);
  const filtered=rows();
  filtered.forEach(item=>{
    const tr=document.createElement("tr");
    columns().forEach(([,key])=>makeCell(tr,typeof key==="function"?key(item):item[key]));
    const actionCell=document.createElement("td"); const actions=document.createElement("div");actions.className="row-actions";
    const edit=document.createElement("button");edit.type="button";edit.className="small-action edit-action";edit.textContent="Ndrysho";edit.addEventListener("click",()=>startEdit(item.id));
    const remove=document.createElement("button");remove.type="button";remove.className="small-action delete-action";remove.textContent="Fshi";remove.addEventListener("click",()=>deleteItem(item.id));
    actions.append(edit,remove);actionCell.appendChild(actions);tr.appendChild(actionCell);body.appendChild(tr);
  });
  $("emptyState").hidden=filtered.length>0;
}
function renderCards(){
  const cards=$("competitionCards");cards.replaceChildren();
  data.competitions.forEach(item=>{
    const article=document.createElement("article");article.className="competition-card";
    const emoji=document.createElement("div");emoji.className="emoji";emoji.textContent=item.category.toLowerCase().includes("sport")?"⚽":"🧠";
    const title=document.createElement("h3");title.textContent=item.title;
    const date=document.createElement("p");date.textContent=`${item.category} · ${item.date}`;
    const pill=document.createElement("span");pill.className="pill";pill.textContent=`${data.participations.filter(p=>p.competitionId===item.id).length} ekipe të regjistruara`;
    article.append(emoji,title,date,pill);cards.appendChild(article);
  });
}
function renderTeams(){
  const host=$("teamCards");host.replaceChildren();
  data.teams.forEach(team=>{
    const card=document.createElement("article");card.className="team-card";
    const avatar=document.createElement("span");avatar.className="team-avatar";avatar.textContent=team.name.slice(0,2).toUpperCase();
    const details=document.createElement("div");const name=document.createElement("strong");name.textContent=team.name;
    const meta=document.createElement("small");meta.textContent=`Klasa ${team.className} · ${team.captain}`;
    details.append(name,meta);card.append(avatar,details);host.appendChild(card);
  });
}
function renderLeaderboard(){
  const host=$("leaderboard");host.replaceChildren();
  const totals=data.teams.map(team=>({team,points:data.results.filter(r=>r.teamId===team.id).reduce((sum,r)=>sum+Number(r.points),0)})).sort((a,b)=>b.points-a.points);
  totals.forEach((entry,index)=>{
    const row=document.createElement("div");row.className="leader-row";
    const rank=document.createElement("span");rank.className="rank";rank.textContent=`#${index+1}`;
    const info=document.createElement("div");const name=document.createElement("strong");name.textContent=entry.team.name;
    const cls=document.createElement("small");cls.textContent=`Klasa ${entry.team.className}`;info.append(name,cls);
    const points=document.createElement("span");points.className="points";points.textContent=`${entry.points} pikë`;
    row.append(rank,info,points);host.appendChild(row);
  });
}
function renderStats(){
  $("statCompetitions").textContent=data.competitions.length;
  $("statTeams").textContent=data.teams.length;
  $("statParticipations").textContent=data.participations.length;
  $("statResults").textContent=data.results.length;
}
function renderAll(){
  renderStats();renderCards();renderTeams();renderLeaderboard();renderForm();renderTable();
  $("listTitle").textContent={teams:"Lista e ekipeve",competitions:"Lista e garave",participations:"Lista e pjesëmarrjeve",results:"Lista e rezultateve"}[activeTab];
  $("listDescription").textContent={teams:"Menaxho ekipet pjesëmarrëse.",competitions:"Menaxho garat shkollore.",participations:"Lidh ekipet me garat (N:M).",results:"Regjistro pikët e ekipeve."}[activeTab];
}
function startEdit(id){
  const item=byId(data[activeTab],id);if(!item)return;editingId=id;renderForm();
  Object.entries(item).forEach(([key,value])=>{const field=$("dataForm").elements.namedItem(key);if(field)field.value=value;});
  showMessage("Po ndryshon një regjistrim ekzistues.");
  $("formTitle").scrollIntoView({behavior:"smooth",block:"center"});
}
function deleteItem(id){
  if(!window.confirm("A je i sigurt që dëshiron ta fshish këtë regjistrim?"))return;
  if(activeTab==="teams"){
    data.participations=data.participations.filter(x=>x.teamId!==id);
    data.results=data.results.filter(x=>x.teamId!==id);
  }
  if(activeTab==="competitions"){
    data.participations=data.participations.filter(x=>x.competitionId!==id);
    data.results=data.results.filter(x=>x.competitionId!==id);
  }
  data[activeTab]=data[activeTab].filter(x=>x.id!==id);
  saveData();renderAll();showMessage("Regjistrimi u fshi.");
}
function validReferences(item){
  if(item.teamId && !byId(data.teams,item.teamId))return false;
  if(item.competitionId && !byId(data.competitions,item.competitionId))return false;
  return true;
}
$("dataForm").addEventListener("submit",event=>{
  event.preventDefault();
  const form=new FormData(event.currentTarget);const item={};
  for(const [key,value] of form.entries())item[key]=value.trim();
  if(activeTab==="results"){
    item.points=Number(item.points);
    if(!Number.isInteger(item.points)||item.points<0){showMessage("Pikët duhet të jenë numër i plotë 0 ose më i madh.",true);return;}
  }
  if(activeTab==="participations"||activeTab==="results"){
    item.teamId=Number(item.teamId);item.competitionId=Number(item.competitionId);
    if(!validReferences(item)){showMessage("Zgjedh ekip dhe garë që ekzistojnë.",true);return;}
  }
  if(activeTab==="participations" && data.participations.some(x=>x.teamId===item.teamId&&x.competitionId===item.competitionId&&x.id!==editingId)){
    showMessage("Ky ekip është regjistruar tashmë në këtë garë.",true);return;
  }
  if(activeTab==="teams" && data.teams.some(x=>x.name.toLowerCase()===item.name.toLowerCase()&&x.id!==editingId)){
    showMessage("Ekziston një ekip me këtë emër.",true);return;
  }
  if(editingId){Object.assign(byId(data[activeTab],editingId),item);editingId=null;showMessage("Ndryshimet u ruajtën.");}
  else{item.id=nextId(data[activeTab]);data[activeTab].push(item);showMessage("Regjistrimi u shtua.");}
  saveData();event.currentTarget.reset();renderAll();
});
$("cancelEdit").addEventListener("click",()=>{editingId=null;$("dataForm").reset();showMessage("");renderForm();});
$("searchInput").addEventListener("input",renderTable);
document.querySelectorAll(".tab").forEach(button=>button.addEventListener("click",()=>{
  activeTab=button.dataset.tab;editingId=null;$("searchInput").value="";
  document.querySelectorAll(".tab").forEach(tab=>tab.classList.toggle("active",tab===button));
  showMessage("");renderAll();
}));
renderAll();
