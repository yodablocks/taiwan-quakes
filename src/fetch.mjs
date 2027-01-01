// Download one or more years of felt-earthquake reports from the CWA.
// Usage: node src/fetch.mjs 2027 [2028 ...]
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('..',import.meta.url));
const site='https://scweb.cwa.gov.tw/en-us/earthquake/';
const years=process.argv.slice(2).map(Number);
const now=new Date(Date.now()+8*36e5).toISOString().slice(0,10); // date in Taiwan
if(!years.length||years.some(y=>!Number.isInteger(y)||y<1995||y>+now.slice(0,4))){console.error('Usage: node src/fetch.mjs YEAR [YEAR ...]   (1995 to now)');process.exit(1)}
const cols=['EventNo','MaxIntensity','OriginTime','MagnitudeValue','Depth','Description','Description'];
for(const y of years){
  const f=new URLSearchParams({draw:'1',start:'0',length:'-1','order[0][column]':'2','order[0][dir]':'asc','search[value]':'','search[regex]':'false',Search:'',txtSDate:y+'-1-1',txtEDate:y+'-12-31',cblEventNo:''});
  cols.forEach((n,i)=>{const c='columns['+i+']';f.set(c+'[data]',i);f.set(c+'[name]',n);f.set(c+'[searchable]','true');f.set(c+'[orderable]','true');f.set(c+'[search][value]','');f.set(c+'[search][regex]','false')});
  for(const k of 'txtSscale txtEscale txtSdepth txtEdepth txtLonS txtLonE txtLatS txtLatE ddlCity ddlTown ddlCitySta ddlStation txtIntensityB txtIntensityE txtLon txtLat txtKM ddlStationName txtSDatePWS txtEDatePWS txtSscalePWS txtEscalePWS ddlMark'.split(' '))f.set(k,'');
  const r=await fetch(site+'ajaxhandler',{method:'POST',headers:{'X-Requested-With':'XMLHttpRequest',Referer:site+'data'},body:f});
  if(!r.ok)throw new Error(y+': HTTP '+r.status);
  const j=await r.json();
  if(!j.data?.length||j.data.length!==j.recordsFiltered)throw new Error(y+': got '+j.data?.length+' rows, expected '+j.recordsFiltered);
  fs.writeFileSync(root+'data/raw/cwa-'+y+'.json',JSON.stringify({year:y,fetched:now,data:j.data}).replace(/\],\[/g,'],\n['));
  console.log(y,j.data.length,'reports'+(now<=y+'-12-31'?' (year not finished, partial data)':''));
}
