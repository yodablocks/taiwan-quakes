// Build the HTML maps (docs/) and clean data files (data/) from data/raw. No network, no dependencies.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('..',import.meta.url));
const geo=JSON.parse(fs.readFileSync(root+'data/raw/twn-adm1.geojson','utf8'));
const I={'5.1':'5-','5.5':'5+','6.1':'6-','6.5':'6+'};
const place=s=>{const m=s.match(/i\.e\. ([\d.]+) km ([NSEW]+) of (.+)/);return m?'À '+m[1].replace('.',',')+' km '+(/^[EW]/.test(m[2])?"à l'":'au ')+m[2].replace(/W/g,'O')+' de '+m[3].replace(/^(Chiayi|Hsinchu) County$/,'$1 (comté)').replace(/^(Chiayi|Hsinchu) City$/,'$1 (ville)').replace(/ (County|City)$/,''):s};
const X=l=>(l-119.3)/4*916,Y=b=>(25.52-b)/3.92*980,land=[];
for(const f of geo.features){const ps=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;let d='';for(const p of ps){const r=p[0];if(!r.some(c=>c[0]>119.3&&c[0]<123.3&&c[1]>21.6&&c[1]<25.52))continue;for(const ring of p){let last='';d+='M';for(const c of ring){const s=X(c[0]).toFixed(1)+' '+Y(c[1]).toFixed(1);if(s!==last)d+=(last?'L':'')+s;last=s}d+='Z'}}if(d)land.push(d)}
const js=v=>{const s=JSON.stringify(v);if(s.includes('<'))throw new Error('unexpected markup in data');return s};
const YEARS=fs.readdirSync(root+'data/raw').map(f=>f.match(/^cwa-(\d{4})\.json$/)?.[1]).filter(Boolean).map(Number).sort();
fs.mkdirSync(root+'docs',{recursive:true});
const tpl=fs.readFileSync(root+'src/template.html','utf8');
const strip=({id,time,...q})=>q;
for(const year of YEARS){
const {data:raw,fetched}=JSON.parse(fs.readFileSync(root+'data/raw/cwa-'+year+'.json','utf8'));
const all=raw.map(r=>({id:r[0],no:/^\d+$/.test(r[1].trim())?r[1].trim():'',time:r[2].replace(' ','T')+'+08:00',t:Date.parse(r[2].replace(' ','T')+'+08:00'),m:+r[3],d:+r[4],i:I[r[6]]||r[6],x:+r[7],y:+r[8],p:place(r[5])})).sort((a,b)=>a.t-b.t);
if(all.some(q=>[q.t,q.m,q.d,q.x,q.y].some(v=>!Number.isFinite(v))||!q.time.startsWith(year+'-'))) throw new Error('bad row '+year);
const num=all.filter(q=>q.no),set=new Set(num.map(q=>+q.no)),max=Math.max(...set);
if(set.size!==max) throw new Error('missing numbers in '+year);
fs.writeFileSync(root+'data/quakes-'+year+'.json',JSON.stringify(all,null,1));
fs.writeFileSync(root+'data/quakes-'+year+'.csv','number,time_taiwan,magnitude_ml,depth_km,max_intensity,lon,lat\n'+all.map(q=>[q.no,q.time,q.m,q.d,q.i,q.x,q.y].join(',')).join('\n')+'\n');
const make=(name,title,isAll,rows)=>{const h=tpl.replace('/*TITLE*/',title).replace('/*FETCHED*/',new Intl.DateTimeFormat('fr-FR',{dateStyle:'long',timeZone:'UTC'}).format(new Date(fetched))).replace('/*YEARS*/',JSON.stringify(YEARS)).replace('/*YEAR*/',String(year)).replace('/*ALL*/',String(isAll)).replace('/*QUAKES*/',()=>js(rows)).replace('/*LAND*/',()=>js(land));fs.writeFileSync(root+'docs/'+name,h);return h.length};
const keep=all.filter(q=>q.no||q.m>=4).map(strip);
const s1=make(year+'.html','Taïwan '+year+' : les séismes numérotés',false,keep),s2=make(year+'-tous.html','Taïwan '+year+' : tous les séismes ressentis',true,all.map(strip));
console.log(year,'numbered',num.length,'max no',max,'felt',all.length,'unnumbered M>=4',keep.length-num.length,'bytes',s1,s2);
}
const last=YEARS.at(-1);
fs.writeFileSync(root+'docs/index.html','<!doctype html><meta charset="utf-8"><title>Taiwan Quakes</title><meta http-equiv="refresh" content="0;url='+last+'.html"><a href="'+last+'.html">Taiwan Quakes '+last+'</a>\n');
