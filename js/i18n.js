/* Tiny bilingual (AR/EN) i18n core · Dalia Alotibi */
/* ---------- tiny i18n core (shared) ---------- */
const T={_name:["Dalia Alotibi","داليا العتيبي"],_site:["Website","الموقع"],
h1:["TimeWeaver","حائك الجداول"],
lead:["List the courses, trainers and weekly sessions. The builder places every session so that no trainer or room is double-booked, spreads each course across the week, and color-codes trainers.","أدخل المقررات والمدربين وعدد الجلسات أسبوعياً. يوزع المنشئ الجلسات بحيث لا يتعارض مدرب أو قاعة، ويوزع كل مقرر على أيام الأسبوع، ويلوّن كل مدرب بلون."],
courses:["Courses","المقررات"],c:["Course","المقرر"],tr:["Trainer","المدرب"],n:["/week","أسبوعياً"],add:["+ Add course","+ إضافة مقرر"],
rooms:["Rooms (comma separated)","القاعات (افصل بفاصلة)"],slots:["Time slots","الفترات"],days:["Working days","أيام العمل"],
go:["Build schedule","أنشئ الجدول"],demo:["Demo data","بيانات تجريبية"],print:["Print","طباعة"],
d0:["Sun","الأحد"],d1:["Mon","الاثنين"],d2:["Tue","الثلاثاء"],d3:["Wed","الأربعاء"],d4:["Thu","الخميس"],
unplaced:["⚠ Could not place: ","⚠ تعذّر جدولة: "],all:["✓ All sessions placed with zero conflicts.","✓ تمت جدولة كل الجلسات بدون أي تعارض."],
time:["Time","الوقت"],
};
let LANG=(()=>{try{return localStorage.getItem("da-lang")||"ar"}catch(e){return "ar"}})();
const t=k=>(T[k]||[k,k])[LANG==="ar"?1:0];
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
document.getElementById("langBtn").textContent=LANG==="ar"?"EN":"عربي";
try{localStorage.setItem("da-lang",LANG)}catch(e){}
if(typeof onLang==="function")onLang();}
document.getElementById("langBtn").onclick=()=>{LANG=LANG==="ar"?"en":"ar";applyLang()};
document.getElementById("yr").textContent=new Date().getFullYear();
