/** Offline editable application refresh; originals and the canonical registry stay intact. */
import fs from 'node:fs';
import path from 'node:path';
import pptxgen from 'pptxgenjs';
import JSZip from 'jszip';
import { repairContentTypes } from '../src/lib/pptx-content-types';
import type { SjbApplicationTemplate } from '../src/lib/sjb-application-templates';
import { SJB_EVENT, SJB_COLORS, SJB_LOGOS } from '../src/lib/san-juan-bowl';
import burst from '../src/assets/sjb-brand-burst/sjb-burst-transparent.png.asset.json';

const out = '/tmp/sjb-application-refresh-v3';
fs.mkdirSync(out, { recursive: true });
// Read the fixed original inventory without evaluating Vite's browser asset globs.
const inventory = fs.readFileSync('src/lib/sjb-application-templates.ts', 'utf8').match(/const originalTemplates[^=]*=\s*(\[[\s\S]*?\n\]);/);
if (!inventory?.[1]) throw new Error('Original template inventory is unavailable');
const SJB_APPLICATION_TEMPLATES = JSON.parse(inventory[1].replace(/(?:source|preview)\d+\.url/g, '""')) as SjbApplicationTemplate[];
const color = (id: string) => { const c = SJB_COLORS.find(c => c.id === id); if (!c) throw new Error(`Missing colour ${id}`); return c.hex.slice(1); };
const C = { navy: color('navy'), sky: color('sky'), gold: color('gold'), white: color('white') };
const burstResponse = await fetch(`http://localhost:8080${burst.url}`);
if (!burstResponse.ok) throw new Error('Supplied burst artwork is unavailable');
const burstData = `image/png;base64,${Buffer.from(await burstResponse.arrayBuffer()).toString('base64')}`;
const site = new URL(SJB_EVENT.websiteUrl).hostname.replace(/^www\./, '').toUpperCase();
for (const logo of SJB_LOGOS) {
 const response = await fetch(`http://localhost:8080${logo.png}`);
 if (!response.ok) throw new Error(`Logo download failed: ${response.status}`);
 fs.writeFileSync(path.join(out, `logo-${logo.id}.png`), Buffer.from(await response.arrayBuffer()));
}
const logoData = (dark: boolean) => `image/png;base64,${fs.readFileSync(path.join(out, `logo-${dark ? 'dark' : 'color'}.png`)).toString('base64')}`;
const slides = ['cover', 'section', 'agenda', 'text-image', 'comparison', 'timeline', 'partners', 'closing'];
type Template = typeof SJB_APPLICATION_TEMPLATES[number];
const manifest: { id: string; master: string; firstPage: number; lastPage: number; pages: number; width: number; height: number; source: string }[] = [];
function newDeck(t: Template, title: string) {
 const p = new pptxgen();
 p.defineLayout({ name: 'ARTWORK', width: t.width / 144, height: t.height / 144 }); p.layout = 'ARTWORK';
 p.author = 'TransPerfect'; p.company = 'TransPerfect'; p.subject = 'Editable review template, not for release'; p.title = title;
 p.lang = 'en-US'; return p;
}
function draw(p: pptxgen, t: Template, page: number) {
 const s = p.addSlide(), w = t.width / 144, h = t.height / 144;
 const dark = t.mode === 'dark', doc = ['letterhead', 'fact-sheet', 'report'].includes(t.family), portrait = h > w;
 const min = Math.min(w,h), m = min * .075, ink = dark ? C.white : C.navy, ground = dark ? C.navy : C.white;
 const scale = min / 7.5;
 const box = (x: number,y: number,bw: number,bh: number,fill: string) => s.addShape(p.ShapeType.rect,{x,y,w:bw,h:bh,line:{color:fill,transparency:100},fill:{color:fill}});
 const txt = (v: string,x: number,y: number,bw: number,bh: number,size: number,bold=false,opts: Record<string, unknown>={}) => s.addText(v,{x,y,w:bw,h:bh,fontFace:bold&&!doc?'Barlow Condensed':'Geist',fontSize:size*scale,color:ink,bold,margin:0,breakLine:false,valign:'mid',...opts});
 const badge = (x: number,y: number,size: number) => s.addImage({data:logoData(dark),x,y,w:size,h:size});
 const burstBadge = (x: number, y: number, bw: number) => {
  const bh = bw * 1086 / 1448;
  s.addImage({data:burstData,x,y,w:bw,h:bh});
  const size=bh*.66;badge(x+(bw-size)/2,y+(bh-size)/2,size);
 };
 const slant = (x: number,y: number,bw: number,bh: number,fill: string) => s.addShape(p.ShapeType.parallelogram,{x,y,w:bw,h:bh,adjustPoint:.16,line:{color:fill,transparency:100},fill:{color:fill}});
 s.background = { color: ground };
 // Flat ribbon geometry is supporting artwork, not a modification of the supplied badge.
 const ribbon = (y: number) => {slant(-m,y,w*.66,min*.065,C.sky);slant(w*.63,y,w*.4,min*.065,C.gold);box(0,y+min*.065,w,min*.009,dark?C.white:C.navy);};
 const footer = () => { slant(m,h-m*.82,w*.19,min*.025,C.gold);slant(m+w*.21,h-m*.82,w*.13,min*.025,C.sky);txt(site,m,h-m*.63,w-m*2,min*.2,11,true,{align:'right'}); };
 const header = (label: string) => { badge(m,m,min*.83/7.5);txt(label,m+min*.16,m,w-m*2-min*.2,min*.3,12,true,{align:'right'}); };
 if (doc) {
  const ls = min*.155; badge(m,m,ls); txt('TRANSPERFECT',m+ls+.18,m+.07,w-m*2-ls-.18,.2,10,true);txt(SJB_EVENT.shortName.toUpperCase(),m+ls+.18,m+.3,w-m*2-ls-.18,.28,17,true);
  slant(m,m+ls+.18,w*.55,.05,C.sky);slant(m+w*.57,m+ls+.18,w*.24,.05,C.gold); footer();
  const top=m+ls+.5, content=w-m*2;
  if(t.family==='letterhead') {
   txt('[Recipient / organisation]',m,top,content,.3,13,true);txt('[Date]',m,top+.48,content,.25,11);
   txt('[Subject]',m,top+1.18,content,.58,27,true);
   txt('[Approved correspondence]',m,top+2.05,content,h-top-3.8,12,false,{valign:'top',lineSpacingMultiple:1.4});
   txt('[Name and role]',m,h-m-1.0,content,.35,12,true);
  } else if(t.family==='fact-sheet') {
   txt('EVENT FACT SHEET',m,top,content,.65,29,true);txt(SJB_EVENT.name,m,top+.78,content,.42,17,true);
   const facts=[['GAME DATE',SJB_EVENT.datesLabel],['VENUE',SJB_EVENT.venue],['LOCATION',SJB_EVENT.city],['KICKOFF',SJB_EVENT.kickoffLabel],['MATCHUP',`${SJB_EVENT.away.name} vs ${SJB_EVENT.home.name}`]];
   facts.forEach(([label,value],i)=>{const y=top+1.35+i*.65;box(m,y+.55,content,.008,C.sky);txt(label??'',m,y,content*.3,.3,10,true);txt(value??'',m+content*.33,y,content*.67,.5,13,true);});
   txt('[Approved event overview]',m,top+4.45,content,.3,14,true);txt('[Additional confirmed information and contact]',m,top+4.85,content,.5,11);
  } else if(page===0) {
   txt('EVENT REPORT',m,top,content,.4,13,true);txt('[Report title]',m,top+.75,content,1.3,38,true);slant(m,top+2.25,content*.38,.08,C.gold);
   s.addImage({data:burstData,x:w*.52,y:top+2.5,w:w*.4,h:w*.4*1086/1448});
   txt(SJB_EVENT.name,m,top+2.75,content*.53,.9,19,true);txt(SJB_EVENT.datesLabel,m,top+3.85,content*.53,.55,13);txt('[Author / department]',m,top+4.55,content,.5,13);
  } else {
   txt('[Section title]',m,top,content,.7,29,true);
   ['Approved summary','Key findings','Next steps'].forEach((name,i)=>{const y=top+1.1+i*1.5;txt(`0${i+1}`,m,y,.4,.4,14,true,{color:C.navy});txt(name.toUpperCase(),m+.55,y,content-.55,.4,15,true);box(m+.55,y+.52,content-.55,.012,C.gold);txt(i===1?'[Sourced findings and citations]':i===2?'[Approved actions]':'[Approved summary]',m+.55,y+.7,content-.55,.75,12,false,{valign:'top'});});
  }
 } else if(t.family==='presentation' && page>1 && page<7) {
  header(SJB_EVENT.shortName.toUpperCase()); const kind=slides[page]??'agenda';
  txt(`[${kind==='text-image'?'Headline':kind==='partners'?'Partner headline':kind==='timeline'?'Timeline headline':kind==='comparison'?'Comparison headline':'Agenda title'}]`,m,min*.19,w-m*2,min*.13,38,true);
  if(kind==='text-image') {
   txt('[Approved body copy]',m,min*.36,w*.43,h*.38,24,false,{valign:'top'});
   box(w*.55,min*.34,w*.38,h*.42,C.sky);txt('[Approved image]',w*.58,min*.47,w*.32,.65,22,true,{color:C.navy,align:'center'});
  } else {
   const count=kind==='comparison'?2:kind==='partners'?3:4,gap=min*.05,cw=(w-m*2-gap*(count-1))/count;
   for(let i=0;i<count;i++){const x=m+i*(cw+gap);slant(x,min*.35,cw,min*.055,i%2?C.sky:C.gold);txt(`0${i+1}`,x,min*.43,cw,.6,38,true);txt(kind==='partners'?'[Partner logo]':`[${kind==='timeline'?'Milestone':'Item'} ${i+1}]`,x,min*.55,cw,.8,23,true);txt('[Approved detail]',x,min*.69,cw,1.1,19,false,{valign:'top'});}
  }footer();
 } else {
  const seq=t.family==='av-sequence'||t.family==='portrait-sequence';
  const kind=t.family==='presentation'?(slides[page]??'cover'):seq?(['opening','holding','lower-third','closing'][page]??'opening'):t.family;
  if(kind==='lower-third') {
   // Full canvas is a static editable source; alpha output stays with the original SVG.
   box(0,h*.69,w,h*.31,ground);ribbon(h*.69);badge(m,h*.74,min*.17);
   txt('[SPEAKER NAME]',m+min*.22,h*.755,w-m*2-min*.22,h*.1,40,true);
   txt('[Role / organisation]',m+min*.22,h*.865,w-m*2-min*.22,h*.06,20);
   txt(site,m,h*.95,w-m*2,h*.025,10,true,{align:'right'});
  } else if(portrait) {
   burstBadge(w*.04,m,w*.92);ribbon(h*.37);
   const title=kind==='holding'?'WELCOME':kind==='closing'?'[CLOSING HEADLINE]':kind==='section'?'[SECTION TITLE]':SJB_EVENT.shortName.toUpperCase();
   txt(title,m,h*.44,w-m*2,h*.13,48,true,{align:'center',italic:true});
   slant(w*.16,h*.60,w*.68,min*.022,C.gold);
   txt(SJB_EVENT.datesLabel,m,h*.645,w-m*2,h*.047,23,true,{align:'center'});
   txt(SJB_EVENT.venue,m,h*.705,w-m*2,h*.06,21,true,{align:'center'});
   txt(SJB_EVENT.city,m,h*.775,w-m*2,h*.04,18,false,{align:'center'});footer();
  } else {
   burstBadge(w*.57,h*.17,w*.42);
   slant(-m,h*.15,w*.58,min*.075,C.sky);slant(w*.04,h*.15+min*.085,w*.38,min*.035,C.gold);
   const title=kind==='holding'?'WELCOME':kind==='closing'?'[CLOSING HEADLINE]':kind==='section'?'[SECTION TITLE]':SJB_EVENT.shortName.toUpperCase();
   txt('TRANSPERFECT',m,h*.24,w*.5,.3,16,true);
   txt(title,m,h*.32,w*.53,h*.23,50,true,{italic:true});
   slant(m,h*.60,w*.49,min*.025,C.gold);
   txt(kind==='section'?'[Section introduction]':SJB_EVENT.datesLabel,m,h*.645,w*.54,.44,23,true);
   txt(SJB_EVENT.venue,m,h*.724,w*.54,.38,20);txt(SJB_EVENT.city,m,h*.8,w*.54,.3,16);footer();
  }
 }
 s.addNotes('TransPerfect editable Bowl template · Review, not for release. Preserve supplied logo. Replace bracketed text with approved copy. Static screen artwork, no video or alpha-export claim. Confirm print or AV supplier specifications before delivery.');
 return s;
}
const eligible = SJB_APPLICATION_TEMPLATES.filter(t=>t.surface==='motion'||t.surface==='documents');
const groups = new Map<string,Template[]>();
for(const t of eligible) {
 const key=t.family==='presentation'?t.id:t.surface==='documents'?`documents-${t.id.endsWith('-a4')?'a4':'letter'}`:t.width===3840?`av-uhd-${t.mode}`:t.height>t.width?`av-portrait-${t.mode}`:`av-hd-${t.mode}`;
 groups.set(key,[...(groups.get(key)??[]),t]);
}
for(const [key,templates] of groups) {
 const first=templates[0];if(!first) continue;
 const master=newDeck(first,`${SJB_EVENT.shortName} · ${key} · Review`);let current=1;
 for(const t of templates) {
  const individual=newDeck(t,`${SJB_EVENT.shortName} · ${t.title} · ${t.mode} · Review`);
  for(let i=0;i<t.pages;i++){draw(master,t,i);draw(individual,t,i);}
  const source=`sjb-application-${t.id}-v3.pptx`;await individual.writeFile({fileName:path.join(out,source)});
  manifest.push({id:t.id,master:key,firstPage:current,lastPage:current+t.pages-1,pages:t.pages,width:t.width,height:t.height,source});current+=t.pages;
 }
 await master.writeFile({fileName:path.join(out,`sjb-master-${key}-v3.pptx`)});
}
fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify(manifest,null,2));
// Static templates carry restrictions in document metadata, not presenter notes.
// Omit notes parts to avoid conflicting Office/schema child-order requirements.
for (const name of fs.readdirSync(out).filter(name => name.endsWith('.pptx'))) {
 const file = path.join(out, name), zip = await JSZip.loadAsync(fs.readFileSync(file));
 for (const part of Object.keys(zip.files)) {
  if (part.startsWith('ppt/notes')) { zip.remove(part); continue; }
  if (part.endsWith('.rels')) {
   const entry = zip.file(part); if (!entry) continue;
   zip.file(part, (await entry.async('string')).replace(/<Relationship\b[^>]*Type="[^"]*\/notes(?:Master|Slide)"[^>]*\/>/g, ''));
  }
 }
 const presentation = zip.file('ppt/presentation.xml');
 if (presentation) zip.file('ppt/presentation.xml', (await presentation.async('string')).replace(/<p:notesMasterIdLst\b[^>]*>[\s\S]*?<\/p:notesMasterIdLst>/g, ''));
 await repairContentTypes(zip);
 fs.writeFileSync(file, await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
}
console.log(`Restyled ${eligible.length} templates in ${groups.size} size-specific Canva import masters; ${manifest.reduce((n,t)=>n+t.pages,0)} total pages.`);
