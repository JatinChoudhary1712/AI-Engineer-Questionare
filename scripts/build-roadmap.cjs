// Rebuild the local canonical hierarchy and question index without changing source Q&A.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const readFile = p => fs.readFileSync(path.join(root, p), 'utf8');
const read = p => readFile(p).replace(/\r\n/g, '\n');
const sha256 = text => crypto.createHash('sha256').update(text).digest('hex');
const check = process.argv.includes('--check');
const generated = new Map();
const legacyAnchors = [...read('artifacts/legacy-roadmap.html').matchAll(/<a href="([^"]+?question-(\d+))">([^<]+)<\/a>/g)];
const sourcePath = sheet => decodeURIComponent(sheet.href).replace(/index\.html$/, 'script.js');
const state = {window:{}};
vm.runInNewContext(read('study-data.js'), state);
const sheets = state.window.STUDY_CHAPTERS;
const clean = s => s.replace(/\*\*/g, '').replace(/`/g, '').trim();
const phases = [];
let phase, chapter, topic, project, fenced = false;
for (const line of read('artifacts/canonical-roadmap.md').split(/\r?\n/)) {
  const heading = line.match(/^## .*?(PHASE (\d+)|CAPSTONE) - (.+)$/);
  if (heading) {
    phase = {id:heading[2] === undefined ? 'capstone' : Number(heading[2]), title:heading[3], chapters:[], projects:[], goal:''};
    phases.push(phase); chapter = topic = project = null; continue;
  }
  if (/^## /.test(line)) {phase = null; continue;}
  if (!phase) continue;
  if (/^```/.test(line)) {fenced = !fenced; if(topic)topic.lines.push(line); else if(chapter)chapter.lines.push(line); continue;}
  if (fenced) {if(topic)topic.lines.push(line);else if(chapter)chapter.lines.push(line);continue;}
  if (/^>/.test(line)) {phase.goal = clean(line.replace(/^>\s*/,''));continue;}
  if (/^### .*Projects/.test(line)) {chapter = topic = null; continue;}
  const proj = line.match(/^\*\*[^A-Za-z]*(Easy|Medium|Hard): (.+)\*\*$/);
  if (proj) {project={id:`${phase.id}-${proj[1].toLowerCase()}`,difficulty:proj[1],title:proj[2],lines:[]};phase.projects.push(project);continue;}
  if (/^### /.test(line)) {
    const title = line.slice(4).trim();
    chapter={id:(title.match(/^\d+\.\d+/)||[])[0] || `${phase.id}-${phase.chapters.length}`,title,topics:[],lines:[],pointSerial:0};
    phase.chapters.push(chapter);topic=project=null;continue;
  }
  if (project) {project.lines.push(line);continue;}
  if (!chapter || line === '---') continue;
  if (/^\*\*[^*]+\*\*:?$/.test(line)) {
    topic={id:`${chapter.id}-topic-${chapter.topics.length}`,title:clean(line),lines:[],points:[]};chapter.topics.push(topic);continue;
  }
  const point = line.match(/^(\s*)(?:-|\d+\.) (.+)$/);
  if(point) {
    const item={id:`${chapter.id}-point-${chapter.pointSerial++}`,title:clean(point[2]),lines:[],points:[],indent:point[1].length};
    if(topic)topic.points.push(item);else chapter.topics.push(item);
  }
  if(/^\|/.test(line) && !/^\|[\s|-]+\|$/.test(line)) {
    const cells=line.split('|').slice(1,-1).map(clean);
    if(!['Model','DB','Database','AI Engineer'].includes(cells[0]))chapter.topics.push({id:`${chapter.id}-point-${chapter.pointSerial++}`,title:cells[0],lines:[cells.slice(1).join(' · ')],points:[]});
  }
  if(topic)topic.lines.push(line);else chapter.lines.push(line);
}
const hash = text => {let h=2166136261;for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);return(h>>>0).toString(36);};
const questions=[];const mappings=[];
for(const sheet of sheets) {
  const source=read(sourcePath(sheet));
  const start=source.indexOf('const topics =');
  const end=source.indexOf('const questions =');
  if(start<0||end<=start)throw Error('Unknown source format: '+sheet.id);
  const topics=vm.runInNewContext(source.slice(0,end)+';topics');
  const official=phases.find(p=>p.id===sheet.phase)?.chapters.find(c=>c.id===sheet.id);
  if(!official)throw Error('Unmapped sheet '+sheet.id);
  official.sheetId=sheet.id;
  const nodes=official.topics.flatMap(t=>[t,...t.points]);
  const norm=s=>clean(s).replace(/&amp;/g,'&').replace(/&quot;/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const anchors=legacyAnchors.filter(m=>decodeURIComponent(m[1]).startsWith(decodeURIComponent(sheet.href)))
    .map(m=>({at:Number(m[2]),node:nodes.find(t=>norm(t.title)===norm(m[3]))})).filter(a=>a.node);
  const seenKeys=new Map();
  let n=0;
  for(const [i,group] of topics.entries()) {
    // Numbered source groups follow the revised sheet outline. Legacy offsets belong to older sheets.
    const numberedGroup=group.title.match(/^\d+\.\d+\s+[\u2014\u2013-]\s+(.+)$/);
    const label=norm(numberedGroup?.[1] || group.title);
    let target=nodes.find(t=>norm(t.title)===label);
    if(!target&&!numberedGroup) {
      target=anchors.find(a=>a.at===n+1)?.node;
      if(!target)target=nodes.find(t=>norm(t.title).startsWith(label+' ') || label.startsWith(norm(t.title)+' '));
      if(!target&&sheet.id==='6.3') {
        const provider=group.title.split(':')[0];
        const providerTopic=official.topics.find(t=>norm(t.title).includes(norm(provider==='Gemini'?'Google AI':provider)));
        if(providerTopic)target=providerTopic.points.find(t=>norm(t.title).includes(norm(group.title.split(':').slice(1).join(':'))))||providerTopic;
      }
      if(sheet.id==='6.3'&&i===0)target=official.topics.find(t=>t.title==='OpenAI API').points[0];
      if(!target&&sheet.id==='6.2')target=nodes.find(t=>norm(t.title).startsWith(norm(group.title.split(' - ')[0])+' '));
      if(!target&&sheet.id==='8.5'&&i>0&&i<9)target=official.topics.find(t=>t.title==='Advanced RAG Techniques')?.points[i-1];
      if(!target&&sheet.id==='6.4'&&group.title==='Fallback safety and compatibility')target=official.topics.find(t=>t.title==='Error Handling & Fallback');
      if(!target&&topics.length===official.topics.length&&sheet.id!=='8.4')target=official.topics[i];
    }
    const topicId=target?.id || `${sheet.id}-supplement-${i}`;
    if(!target) {
      official.supplements ||= [];
      official.supplements.push({id:topicId,title:group.title,lines:[],points:[]});
    }
    mappings.push({sheet:sheet.id,sourceTopic:group.title,canonicalTopic:target?.title||null,topicId,questions:group.questions.length,review:!target&&!numberedGroup});
    for(const [question] of group.questions) {
      const markedText=typeof question==="string" && question.match(/^<span[^>]*>(.*?)<\/span>\s*<span[^>]*>Review Later<\/span>$/s)?.[1];
      const text=typeof question==="string" ? markedText||question : question?.text;
      if(typeof text!=="string"||!text.trim())throw Error(`Invalid question in ${sheet.id}: ${n+1}`);
      n++;
      // The original reader included the badge text in saved review keys.
      const reviewLater=Boolean(markedText||question.reviewLater);
      const keyText=reviewLater ? `${text} Review Later` : text;
      const previousKey=reviewLater ? `${sheet.id}:${hash(markedText ? question : text)}` : null;
      const baseKey=`${sheet.id}:${hash(keyText)}`;
      const occurrence=(seenKeys.get(baseKey)||0)+1;
      seenKeys.set(baseKey,occurrence);
      const key=occurrence===1 ? baseKey : `${baseKey}-${occurrence}`;
      questions.push({chapterId:sheet.id,phase:sheet.phase,id:`question-${String(n).padStart(2,'0')}`,key,text,sourceTopic:group.title,topicId,...(previousKey ? {previousKey} : {})});
    }
  }
  sheet.count=n;
  sheet.topics=topics.length;
}
if(new Set(questions.map(q=>q.key)).size!==questions.length)throw Error('Duplicate stable keys');
const output={source:'https://github.com/PrinceSinghhub/Ultimate-AI-Engineer-Roadmap-2026',retrieved:'2026-11-04',phases,questions};
generated.set('study-data.js','// Chapter metadata for the static study interface.\nwindow.STUDY_CHAPTERS = '+JSON.stringify(sheets,null,2)+';\n');
generated.set('roadmap-data.js','// Generated by scripts/build-roadmap.cjs. Source Q&A remains in the original sheets.\nwindow.RECALL_ROADMAP = '+JSON.stringify(output,null,2)+';\n');
const fingerprints=sheets.map(s=>({id:s.id,sha256:sha256(read(sourcePath(s)))}));
generated.set('artifacts/content-audit.json',JSON.stringify({sheets:sheets.length,questions:questions.length,phaseCounts:phases.map(p=>({phase:p.id,sheets:sheets.filter(s=>s.phase===p.id).length,questions:questions.filter(q=>q.phase===p.id).length,officialChapters:p.chapters.length})),mappings,fingerprints},null,2));
const portalPages=['index.html','phase.html','resources.html',...fs.readdirSync(root,{withFileTypes:true})
  .filter(entry=>entry.isDirectory()&&/^PHASE \d+ - /.test(entry.name)&&fs.existsSync(path.join(root,entry.name,'index.html')))
  .map(entry=>path.join(entry.name,'index.html'))];
const assets=new Set(['study-data.js','roadmap-data.js','study-ui.js','recall-app.js','theme.js','study-interface.js']);
const versions=new Map();
for(const page of [...portalPages,...sheets.map(sheet=>decodeURIComponent(sheet.href))]) {
  const html=read(page);
  // The reader uses the question keys from the generated roadmap.
  const updated=html.replace(/(^[ \t]*<script src="[^"]*study-ui\.js(?:\?v=[^"]*)?" defer><\/script>)(\r?\n)([ \t]*<script src="[^"]*roadmap-data\.js(?:\?v=[^"]*)?" defer><\/script>)/gm,'$3$2$1')
    .replace(/(<script src=")([^"?]+\.js)(?:\?v=[^"]*)?(")/g,(tag,start,src,end)=>{
      if(!assets.has(path.basename(src))&&src!=='script.js')return tag;
      const file=path.posix.normalize(path.posix.join(path.dirname(page).split(path.sep).join('/'),decodeURIComponent(src)));
      if(!versions.has(file))versions.set(file,sha256(generated.get(file)??read(file)).slice(0,12));
      return `${start}${src}?v=${versions.get(file)}${end}`;
    });
  generated.set(page,updated);
}
const stale=[];
for(const [file,content] of generated) {
  const original=readFile(file);
  if(original.replace(/\r\n/g,'\n')===content)continue;
  if(check)stale.push(file);
  else fs.writeFileSync(path.join(root,file),original.includes('\r\n')?content.replace(/\n/g,'\r\n'):content);
}
if(stale.length)throw Error(`Run node scripts/build-roadmap.cjs to update: ${stale.join(', ')}`);
console.log(JSON.stringify({phases:phases.length,sheets:sheets.length,questions:questions.length,projects:phases.reduce((n,p)=>n+p.projects.length,0),mappingReview:mappings.filter(m=>m.review)},null,2));
