/* TimeWeaver · Dalia Alotibi */
const $=id=>document.getElementById(id);const COLORS=["#f3d0c1","#b9e4d3","#d7c6f2","#ffe0a3","#bcd7f5","#f5c2d6","#cfe8a9","#f2c7a5"];
let courses=[],days=[true,true,true,true,true],result=null;
const DEMO=[["Networking Basics","Dalia",3],["Cybersecurity Awareness","Noura",2],["Python 101","Dalia",2],["Power BI","Sara",2],["AI Skills","Dalia",1],["Office Pro","Noura",3]];
function rows(){$("rows").innerHTML=courses.map((c,i)=>`<div class="row"><input value="${c[0]}" data-i="${i}" data-k="0"><input value="${c[1]}" data-i="${i}" data-k="1"><input type="number" min="1" max="5" value="${c[2]}" data-i="${i}" data-k="2"><button data-del="${i}">×</button></div>`).join("");
 $("rows").querySelectorAll("input").forEach(e=>e.oninput=()=>{courses[e.dataset.i][e.dataset.k]=e.dataset.k==="2"?+e.value:e.value});
 $("rows").querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{courses.splice(b.dataset.del,1);rows()});}
function dayPills(){$("days").innerHTML=days.map((on,i)=>`<button class="pill ${on?"on":""}" data-d="${i}" style="${on?"background:linear-gradient(135deg,var(--rose),var(--copper));color:#2e1739":""}">${t("d"+i)}</button>`).join("");
 $("days").querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{days[b.dataset.d]=!days[b.dataset.d];dayPills()});}
const list=id=>$(id).value.split(",").map(s=>s.trim()).filter(Boolean);
/* Greedy solver: most-constrained course first; spread sessions over different days; least-loaded day first */
function solve(){const D=days.map((on,i)=>on?i:-1).filter(i=>i>=0),R=list("rooms"),S=list("slots");
 const grid={},busyT={},load={},unplaced=[];D.forEach(d=>load[d]=0);
 const trainers=[...new Set(courses.map(c=>c[1]))];
 const jobs=courses.map((c,i)=>({i,name:c[0],tr:c[1],n:Math.max(1,+c[2]||1)})).sort((a,b)=>b.n-a.n);
 for(const j of jobs){const usedDays=new Set();
  for(let k=0;k<j.n;k++){let placed=false;
   const order=[...D].sort((a,b)=>(usedDays.has(a)-usedDays.has(b))||(load[a]-load[b]));
   for(const d of order){for(const s of S){if(busyT[`${j.tr}|${d}|${s}`])continue;const r=R.find(r=>!grid[`${d}|${s}|${r}`]);if(!r)continue;
     grid[`${d}|${s}|${r}`]=j;busyT[`${j.tr}|${d}|${s}`]=1;usedDays.add(d);load[d]++;placed=true;break}
    if(placed)break}
   if(!placed)unplaced.push(j.name)}}
 result={D,R,S,grid,unplaced,trainers};draw();}
function draw(){if(!result)return;const{D,R,S,grid,unplaced,trainers}=result;const col=tr=>COLORS[trainers.indexOf(tr)%COLORS.length];
 $("tt").innerHTML=`<tr><th>${t("time")}</th>${D.map(d=>`<th>${t("d"+d)}</th>`).join("")}</tr>`+S.map(s=>`<tr><th>${s}</th>${D.map(d=>`<td>${R.map(r=>{const j=grid[`${d}|${s}|${r}`];return j?`<div class="ev" style="background:${col(j.tr)}">${j.name}<small>${j.tr} · ${r}</small></div>`:""}).join("")}</td>`).join("")}</tr>`).join("");
 $("msg").innerHTML=unplaced.length?`<div class="warn">${t("unplaced")}${[...new Set(unplaced)].join("، ")}</div>`:`<div class="ok2">${t("all")}</div>`;
 $("leg").innerHTML=trainers.map(tr=>`<span style="background:${col(tr)}">${tr}</span>`).join("");}
function csv(){if(!result)return;const{D,R,S,grid}=result;const L=[["Day","Time","Room","Course","Trainer"]];
 D.forEach(d=>S.forEach(s=>R.forEach(r=>{const j=grid[`${d}|${s}|${r}`];if(j)L.push([t("d"+d),s,r,j.name,j.tr])})));
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["﻿"+L.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n")],{type:"text/csv"}));a.download="schedule.csv";a.click();}
$("add").onclick=()=>{courses.push(["","",1]);rows()};$("go").onclick=solve;$("demo").onclick=()=>{courses=DEMO.map(r=>[...r]);rows();solve()};
$("csv").onclick=csv;$("print").onclick=()=>window.print();
function onLang(){dayPills();draw()}
courses=DEMO.map(r=>[...r]);rows();solve();

applyLang();
