/* Shared product shell. Original sheet renderers remain the source of all answers. */
(() => {
  'use strict';
  const root = new URL('.', document.currentScript.src);
  const data = window.RECALL_ROADMAP;
  const sheets = window.STUDY_CHAPTERS;
  if (!data || !sheets) return;
  const questions = data.questions;
  const home = new URL('index.html', root);
  const current = sheets.find(c => decodeURIComponent(new URL(c.href, root).pathname) === decodeURIComponent(location.pathname));
  const reading = Boolean(current && document.querySelector('#questions'));
  const el = (tag, cls, text) => { const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n; };
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths = {
    brain:'M12 18V5a3 3 0 0 0-5.8-1A4 4 0 0 0 3 11a4 4 0 0 0 2 7 4 4 0 0 0 7 2M12 5a3 3 0 0 1 5.8-1A4 4 0 0 1 21 11a4 4 0 0 1-2 7 4 4 0 0 1-7 2M8 6v3H5m14 0h-3V6M5 14h3v4m8 0v-4h3',
    quiz:'M9 11l3 3 8-8M20 12v8H4V4h11',
    overview:'m3 10 9-7 9 7v11H3V10m6 11v-8h6v8',
    roadmap:'m12 3 10 6-10 6L2 9l10-6M2 13l10 6 10-6M2 17l10 6 10-6',
    search:'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
    revision:'M3 10a9 9 0 0 1 16-5l2 3M21 3v5h-5M21 14a9 9 0 0 1-16 5l-2-3M3 21v-5h5',
    bookmarks:'M5 3h14v19l-7-5-7 5V3',
    projects:'m7 5-6 7 6 7m10-14 6 7-6 7M14 2l-4 20',
    book:'M12 5C8 2 4 3 1 4v17c4-2 7-2 11 0 4-2 7-2 11 0V4c-3-1-7-2-11 1v16',
    check:'M8 12l3 3 5-6M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
    chart:'M3 22v-7h4v7M10 22V8h4v14M17 22V2h4v20',
    sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
    moon:'M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10',
    eye:'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
    resources:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
    interviews:'M4 5h16v12H9l-5 4V5m4 4h8m-8 4h5',
    ux:'M3 3h8v8H3V3m10 0h8v5h-8V3m0 7h8v11h-8V10M3 13h8v8H3v-8',
    miscellaneous:'M8 4h8m-7-2h6v4H9V2M6 4H4v18h16V4h-2M8 11h8m-8 5h6',
    jobs:'M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M3 7h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z',
    inference:'M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    'inference-map':'M13 2 3 14h9l-1 8 10-12h-9l1-8z',
    'interview-experience':'M23 7l-7 5 7 5V7zM14 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z',
    'digital-avatar':'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
    menu:'M3 6h18M3 12h18M3 18h18', arrow:'M4 12h16m-6-6 6 6-6 6',chevron:'m9 5 7 7-7 7',
    panel:'M15 18l-6-6 6-6'
  };
  const icon = name => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.book}"/></svg>`;
  const sheetById = new Map(sheets.map(s => [s.id, s]));
  const qsByPhase = new Map();
  const qsByChapter = new Map();
  const qsByTopic = new Map();
  for (const q of questions) {
    if (!qsByPhase.has(q.phase)) qsByPhase.set(q.phase, []);
    qsByPhase.get(q.phase).push(q);
    if (!qsByChapter.has(q.chapterId)) qsByChapter.set(q.chapterId, []);
    qsByChapter.get(q.chapterId).push(q);
    if (!qsByTopic.has(q.topicId)) qsByTopic.set(q.topicId, []);
    qsByTopic.get(q.topicId).push(q);
  }
  const url = (view, extra={}) => {if(view==='quiz')return new URL('quiz.html',root).href;const separate=view==='phase'||(view==='resources'&&!extra.new&&!extra.edit);const u=separate?new URL(view==='phase'?'phase.html':'resources.html',root):new URL(home);if(!separate)u.searchParams.set('page',view);for(const [k,v] of Object.entries(extra))u.searchParams.set(k,v);return u.href;};
  const questionURL = q => new URL((sheetById.get(q.chapterId)?.href||'')+'?view=reading#'+q.id,root).href;
  const sheetURL = s => new URL(s.href+'?view=reading',root).href;
  const load = (key,fallback) => {try {const value=JSON.parse(localStorage.getItem(key));return value&&typeof value==='object'&&!Array.isArray(value)?value:fallback;} catch{return fallback;}};
  const loadProgress = key => {const values=load(key,{});return window.RecallQuestionProgress?.(values,questions) ?? values;};
  let reviewed=loadProgress('recall.reviewed.v1'), bookmarks=loadProgress('recall.bookmarks.v1'), projects=load('recall.projects.v1',{}), checklistDone=load('recall.checklist.v1',{}), inferenceDone=load('recall.inference.v1',{});
  const notebookKey='recall.notebooks.v1',draftKey='recall.notebook-drafts.v1';
  let notebookEntries=load(notebookKey,{}), notebookDrafts=load(draftKey,{});
  const notebookTypes={
    resources:{title:'Saved Resources',description:'Things you find on X, Instagram, or anywhere else. Keep them here for later.',hint:'Save an article, post, video, or a topic you want to explore. Add why it matters to you.',example:'e.g. Harness engineering — explore this later',types:['Article / post','Video','Topic to explore','Tool / course'],detail:'What I want to explore',statuses:['To explore','In progress','Done']},
    interviews:{title:'Interview Prep',description:'Real interview questions, shared experiences, and your own preparation notes.',hint:'Keep real questions, interview rounds, and experiences from people who have been there.',example:'e.g. AI engineer interview — RAG system design',types:['Interview question','Interview experience','Question set'],detail:'Question or interview experience',statuses:['To prepare','Practising','Ready']},
    ux:{title:'UX Principles',description:'19 UI/UX, motion, and behavioural psychology principles for building intuitive interfaces.',hint:'Save a UX law, motion principle, or interaction pattern with a practical example.',example:'e.g. Fitts’s Law — enlarge primary CTA targets',types:['Animation & Motion','UX Laws & Psychology'],detail:'Principle & practical example',statuses:['Reference','To try','Applied']},
    miscellaneous:{title:'Miscellaneous',description:'A place for career tasks, LinkedIn improvements, ideas, and everything in between.',hint:'Remember the small things: update LinkedIn, improve your portfolio, or follow up on an idea.',example:'e.g. Improve my LinkedIn About section',types:['Task','Career / profile','Idea','General note'],detail:'Details / next steps',statuses:['To do','In progress','Done']}
  };
  // User-requested public resources. Import each once; keep subsequent edits and deletions.
  const shirinResourceTable=[
    {group:'RAG & Retrieval',info:'Diagnose a wrong RAG response when the relevant document is already indexed.',url:'https://lnkd.in/d-CxdyUR'},
    {group:'RAG & Retrieval',info:'Select document chunk lengths and overlap settings.',url:'https://lnkd.in/di2emDTW'},
    {group:'RAG & Retrieval',info:'Decide when to combine hybrid retrieval with a reranker.',url:'https://lnkd.in/d-Mrncn8'},
    {group:'Agents',info:'Choose between an autonomous agent and a fixed workflow.',url:'https://lnkd.in/d-CxdyUR'},
    {group:'Agents',info:'Plan a RAG-based insurance claims agent with a token budget.',url:'https://lnkd.in/d9ukGNiJ'},
    {group:'Agents',info:'Architect an AI agent for customer support.',url:'https://lnkd.in/d9ukGNiJ'},
    {group:'Evals',info:'Create evaluation cases and assess whether a release is ready.',url:'https://lnkd.in/d-CxdyUR'},
    {group:'Evals',info:'Assess an agent’s execution, beyond its final response.',url:'https://lnkd.in/d-CxdyUR'},
    {group:'LLM System Design',info:'Build a pipeline that batches requests to language models.',url:'https://lnkd.in/d9ukGNiJ'},
    {group:'LLM System Design',info:'Lower serving latency and inference spending at scale.',url:'https://lnkd.in/d__s7RAb'},
    {group:'LLM System Design',info:'Handle large multimodal uploads in an AI chat product.',url:'https://lnkd.in/d9ukGNiJ'},
    {group:'LLM System Design',info:'Architect a low-latency conversational voice application.',url:'https://lnkd.in/d9ukGNiJ'},
    {group:'Production & Debugging',info:'Expose model behavior through a dependable application interface.',url:'https://lnkd.in/d-CxdyUR'},
    {group:'Production & Debugging',info:'Investigate and stop an agent that repeatedly loops.',url:'https://lnkd.in/di2emDTW'},
    {group:'Production & Debugging',info:'Address confidently incorrect model responses in a sensitive workflow.',url:'https://lnkd.in/d9ukGNiJ'},
    {group:'Production & Debugging',info:'Discuss a deployed AI project, a failure, and evidence that the fix worked.',url:'https://lnkd.in/diqkiz9A'}
  ];
  const bundledResources=[
    {
      id:'aiengg-swiggy-slms-search',category:'resources',
      title:'How Swiggy uses SLMs - AI Engineering Case Study #2',
      source:'AI Engg · Gaurav Sen',type:'Article / post',status:'To explore',
      url:'https://aiengg.dev/blog/how-swiggy-is-using-slms-to-improve-search',
      content:'Case study on how Swiggy fine-tuned small language models (all-mpnet-base-v2 and all-MiniLM-L6-v2) to understand contextual food search queries within 100 ms on CPU servers:\n\n• Problem: Plain text search (BM25) misses intent-heavy queries like "Karnataka famous sweets" or "healthy snacks for binge watch" that share no words with the target dish.\n• Stage 1 (TSDAE on 996k past orders): Self-supervised denoising auto-encoder training on historical search-to-order documents to align Indian food semantics.\n• Stage 2 (300k curated query–dish pairs): Contrastive fine-tuning on LLM-assisted, human-verified pairs covering regional cuisines, diets, and preparation styles.\n• Results: Evaluated on 5,000+ queries across 20 cuisines and 10+ diets — improved from 0.61 MAP / 0.39 P@1 (BM25) and 0.82 MAP (pre-trained) to 0.95 MAP, 0.93 P@1, and 0.89 P@5.',
      notes:''
    },
    {
      id:'github-ml-system-design-case-studies',category:'resources',
      title:'A Curated List of ML System Design Case Studies',
      source:'GitHub · Engineer1999',type:'Article / post',status:'To explore',
      url:'https://github.com/Engineer1999/A-Curated-List-of-ML-System-Design-Case-Studies',
      content:'A curated collection of 300+ real-world ML and AI system design case studies from leading engineering teams (Netflix, Uber, Airbnb, DoorDash, Meta, Swiggy, LinkedIn, and more).\n\n• Covers recommendations, search & ranking, LLMs & GenAI, RAG, fraud detection, ads, forecasting, pricing, and MLOps infrastructure.\n• Useful for studying production architecture trade-offs and preparing for ML/AI System Design interviews.',
      notes:''
    },
    {
      id:'linkedin-ai-interview-resources-7523388742007586817',category:'resources',
      title:'AI Engineer interview questions and resources — Shirin Khosravi Jam',
      source:'LinkedIn · Shirin Khosravi Jam',type:'Article / post',status:'To explore',
      url:'https://www.linkedin.com/posts/shirin-khosravi-jam_ai-engineer-interview-questions-and-resources-activity-7523388742007586817-Vt52',
      originalUrl:'https://lnkd.in/p/gPkEt-bj',
      resourceTable:shirinResourceTable,
      content:'A collection of 16 AI engineering interview practice prompts, grouped into five areas:\n\n• RAG & retrieval: diagnose incorrect answers, choose chunking settings, and combine retrieval methods.\n• Agents: choose between an agent and a fixed workflow; design claims-processing and customer-support systems.\n• Evaluations: build a test set, assess changes before release, and examine agent behavior.\n• LLM system design: batching, latency and cost, multimodal uploads, and voice applications.\n• Production & debugging: reliable application interfaces, looping agents, factual errors, and lessons from shipped systems.\n\nThe post includes links to supporting preparation resources. Open the source to explore those links.',
      notes:''
    },
    {
      id:'youtube-1-million-requests-W4EwfEU8CGA',category:'resources',
      title:'Let’s Handle 1 Million Requests per Second, It’s Scarier Than You Think!',
      source:'YouTube',type:'Video',status:'To explore',
      url:'https://www.youtube.com/watch?v=W4EwfEU8CGA',
      originalUrl:'https://youtu.be/W4EwfEU8CGA',
      content:'System design deep-dive on handling 1 million requests per second, scaling bottlenecks, load balancing, caching, and infrastructure trade-offs.',
      notes:''
    },
    {
      id:'rag-interview-100-1nh2EyRFnIlD3S4s3mTeLWizVjFqzEun4aMDqJtI3l60',category:'interviews',
      title:'100 RAG Interview Questions — With Detailed Answers',
      source:'Google Docs · 2026 study guide',type:'Question set',status:'To prepare',
      url:'https://docs.google.com/document/d/1nh2EyRFnIlD3S4s3mTeLWizVjFqzEun4aMDqJtI3l60/mobilebasic',
      content:'A RAG interview study guide with 100 numbered questions and detailed answers, verified across five categories of 20 questions each:\n\n1. RAG Fundamentals — questions 1–20.\n2. Chunking & Embeddings — questions 21–40.\n3. Vector DBs & Retrieval — questions 41–60.\n4. Evaluation — questions 61–80.\n5. Production & Advanced RAG — questions 81–100.\n\nTopics include retrieval failures, embedding choices, vector indexes, hybrid retrieval, evaluation, citations, production architecture, and advanced retrieval patterns.\n\nThe guide suggests answering aloud before reading the explanation, identifying weak areas, and practising mock interviews. Use the source document for the complete questions and answers.',
      notes:''
    },
    ...[
      [1,'Exaggeration','Animation & Motion','Make important movements slightly more noticeable to communicate an action clearly.','A notification icon briefly bounces when a new notification arrives.'],
      [2,'Origin awareness','Animation & Motion','Animation should communicate where an element comes from and where it goes.','A small profile icon expands into a profile panel.'],
      [3,'Staggering','Animation & Motion','Animate multiple elements with small time delays instead of simultaneously.','Dashboard cards appear one after another.'],
      [4,'Squash and stretch','Animation & Motion','Change an object’s shape slightly during movement to create a sense of flexibility and physicality.','A button compresses when clicked and expands when released.'],
      [5,'Rubber banding','Animation & Motion','Give users elastic feedback when they reach the boundary of a scrollable area.','An iPhone screen slightly bounces when you scroll beyond the end of a list.'],
      [6,'Density threshold','Animation & Motion','Adapt visual elements and motion according to the amount of information being displayed.','A map clusters individual location markers when too many appear together.'],
      [7,'Anticipation','Animation & Motion','Prepare users for an upcoming action through a small visual cue.','A button slightly compresses before triggering a major transition.'],
      [8,'Fitts’s Law','UX Laws & Psychology','The larger and closer a target is, the easier and faster it is to click or tap.','Make the primary CTA button large and easy to reach.'],
      [9,'Slow in, slow out','Animation & Motion','Objects accelerate when starting and decelerate when stopping.','A sidebar smoothly slides into the screen instead of appearing abruptly.'],
      [10,'Hick’s Law','UX Laws & Psychology','More choices generally increase the time required to make a decision.','Instead of displaying 20 options in one menu, organize them into meaningful categories.'],
      [11,'Follow-through','Animation & Motion','Parts of an element continue moving briefly after its main movement stops.','A dropdown menu settles with a slight bounce after opening.'],
      [12,'Arcs','Animation & Motion','Natural movement often follows curved paths rather than perfectly straight lines.','An animated notification travels along a curved path into an inbox icon.'],
      [13,'Von Restorff Effect','UX Laws & Psychology','An element that visually stands out from similar elements is more likely to be remembered.','Highlight the recommended pricing plan with a distinctive visual treatment.'],
      [14,'Timing','Animation & Motion','The duration and speed of an animation influence how users perceive it.','A subtle hover effect takes 150–200 milliseconds, while a larger page transition may take longer.'],
      [15,'Interruptible motion','UX Laws & Psychology','Users should be able to interrupt or control animations rather than being forced to wait.','Allow users to close a modal while its entrance animation is playing.'],
      [16,'Secondary action','Animation & Motion','Add supporting animations that reinforce the primary action without distracting from it.','A successful form submission displays a checkmark animation.'],
      [17,'Solid drawing','Animation & Motion','Maintain clear shapes, proportions, depth, and visual consistency.','Icons and animated illustrations should retain their proportions during movement.'],
      [18,'Frequency of use','UX Laws & Psychology','Frequently used features should be easier to discover and access.','Put commonly used dashboard actions in prominent locations.'],
      [19,'Peak-end rule','UX Laws & Psychology','People tend to remember an experience based heavily on its most intense moment and how it ends.','End an onboarding journey with a satisfying success screen instead of an abrupt redirect.']
    ].map(([order,title,type,summary,example])=>({
      id:`ux-principle-${order}`,category:'ux',order,title:`#${order} · ${title}`,
      source:type,type,status:'Reference',
      content:`${summary}\n\nExample: ${example}`,notes:''
    })),
    {
      id:'isometric-illustration-pipeline',category:'miscellaneous',
      title:'Isometric Illustration — Standard Workflow (Design & Animation Pipeline)',
      source:'Figma · SVG · React · Framer Motion',type:'General note',status:'To do',
      url:'',
      content:`Follow these steps whenever you want to create a new animated isometric illustration.\n\nPhase 1 — Planning\n• Concept Definition — Decide what object or system you want to illustrate.\n• Reference Collection — Collect relevant design references.\n• Style Selection — Decide colors, materials, lighting and visual style.\n\nPhase 2 — Figma Design\n• Canvas Setup — Create a frame with an isometric grid and 30° projection.\n• Base Construction — Design the platform and basic geometry.\n• Object Modelling — Construct objects using individual vector shapes.\n• Detailing — Add icons, borders, textures and smaller components.\n• Shading & Lighting — Apply gradients, highlights and shadows to create depth.\n• Scene Composition — Arrange objects and add connecting paths if required.\n• Layer Organization — Group and name individual vector layers for animation.\n\nPhase 3 — Development\n• SVG Export — Export the completed Figma design.\n• SVG Optimization — Remove unnecessary paths and metadata while preserving animatable groups.\n• React Conversion — Convert SVG into a reusable React/TypeScript component.\n• Theme Support — Implement light and dark modes.\n• Responsive Design — Ensure correct scaling across screen sizes.\n\nPhase 4 — Animation\n• Animation Planning — Identify which elements should move.\n• Motion Implementation — Animate elements using Framer Motion or GSAP.\n• Interactivity — Add hover, click and transition effects if required.\n• Performance Optimization — Optimize rendering and support reduced-motion preferences.\n• Testing & Integration — Test and integrate the component into the website.\n\nTechnology Stack\n• Figma — Design\n• SVG — Export\n• React — Develop\n• Framer Motion — Animate\n\nWorkflow name: Isometric Illustration Design & Animation Pipeline.\nReuse this pipeline for servers, databases, AI agents, network architectures, cloud infrastructure and other technical illustrations.`,
      notes:''
    }
  ];
  const resourceIdentity=value=>{try{const u=new URL(value);const doc=u.pathname.match(/\/document\/d\/([^/]+)/);if(doc)return 'google-doc:'+doc[1];const yt=u.hostname.includes('youtu.be')?u.pathname.slice(1):(u.hostname.includes('youtube.com')?u.searchParams.get('v'):null);if(yt)return 'youtube:'+yt;return u.origin+u.pathname.replace(/\/$/,'');}catch{return value;}};
  const bundledImportKey='recall.bundled-resources.v1',importedResources=load(bundledImportKey,{});
  let importsChanged=false;
  for(const item of bundledResources){
    if(importedResources[item.id]===true)continue;
    const identities=[resourceIdentity(item.url),resourceIdentity(item.originalUrl)];
    const exists=Object.values(notebookEntries).some(saved=>saved&&(saved.id===item.id||(saved.url&&identities.includes(resourceIdentity(saved.url)))));
    if(!exists){const now=new Date().toISOString();notebookEntries[item.id]={...item,createdAt:now,updatedAt:now};}
    importedResources[item.id]=true;importsChanged=true;
  }
  // Enrich already-saved copies without replacing their personal fields or restoring deleted items.
  const shirinResource=bundledResources.find(r=>r.id==='linkedin-ai-interview-resources-7523388742007586817');
  for(const [id,item]of Object.entries(notebookEntries)){
    if(item&&(item.id===shirinResource.id||[shirinResource.url,shirinResource.originalUrl].map(resourceIdentity).includes(resourceIdentity(item.url)))&&!Array.isArray(item.resourceTable)){
      notebookEntries[id]={...item,resourceTable:shirinResourceTable};importsChanged=true;
    }
  }
  if(importsChanged)try{localStorage.setItem(notebookKey,JSON.stringify(notebookEntries));localStorage.setItem(bundledImportKey,JSON.stringify(importedResources));}catch{ /* Resources remain available for this visit when storage is unavailable. */ }
  const notebookItems=category=>Object.values(notebookEntries).filter(item=>item&&typeof item.id==='string'&&typeof item.title==='string'&&notebookTypes[item.category]&&(!category||item.category===category)).sort((a,b)=>category==='ux'?(a.order??999)-(b.order??999)||(b.updatedAt||'').localeCompare(a.updatedAt||''):(b.updatedAt||'').localeCompare(a.updatedAt||''));
  const externalURL=value=>{try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}};
  const announce=el('p','sr-only');announce.setAttribute('role','status');announce.setAttribute('aria-live','polite');
  const toastNotice=el('div','toast-notice');toastNotice.setAttribute('role','status');toastNotice.setAttribute('aria-live','polite');
  let toastTimer;
  const reducedMotion=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const popElement=node=>{if(!node||reducedMotion())return;node.classList.remove('is-popping');void node.offsetWidth;node.classList.add('is-popping');};
  const arcBurst=(anchor,symbol='★')=>{if(!anchor||reducedMotion())return;const r=anchor.getBoundingClientRect();const b=el('span','ux-arc-burst',symbol);b.setAttribute('aria-hidden','true');b.style.left=(r.left+r.width/2)+'px';b.style.top=(r.top+r.height/2)+'px';document.body.append(b);b.addEventListener('animationend',()=>b.remove(),{once:true});setTimeout(()=>b.remove(),700);};
  const attachRubberBand=node=>{
    if(!node||reducedMotion())return;
    node.classList.add('ux-rubberband');
    let pull=0,timer;
    const reset=()=>{pull=0;node.classList.remove('is-pulling');node.style.transform='';};
    node.addEventListener('wheel',e=>{
      const atTop=node.scrollTop<=0&&e.deltaY<0;
      const atBottom=node.scrollTop+node.clientHeight>=node.scrollHeight-1&&e.deltaY>0;
      if(!atTop&&!atBottom)return;
      pull=Math.max(-14,Math.min(14,pull-e.deltaY*0.12));
      node.classList.add('is-pulling');
      node.style.transform=`translateY(${pull.toFixed(1)}px)`;
      clearTimeout(timer);
      timer=setTimeout(reset,90);
    },{passive:true});
  };
  const showToast=msg=>{
    toastNotice.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg><span>${esc(msg)}</span>`;
    toastNotice.classList.remove('show');void toastNotice.offsetWidth;
    toastNotice.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toastNotice.classList.remove('show'),2200);
  };
  window.showToast=showToast;
  const save = (key,value) => {try{localStorage.setItem(key,JSON.stringify(value));}catch{announce.textContent='Your change works for this visit. Browser storage is unavailable.';}};
  const savedQuestion = (chapter, position) => {
    const list = qsByChapter.get(chapter) || [];
    if (position.chapterId !== chapter) return;
    const matchesText = q => q.text === position.question || `${q.text} Review Later` === position.question;
    return (position.questionKey && list.find(q => q.key === position.questionKey || q.previousKey === position.questionKey))
      || list.find(q => q.id === position.questionId && (!position.question || matchesText(q)))
      || list.find(matchesText);
  };
  const countDone = list => list.filter(q=>reviewed[q.key]===true).length;
  const percent = list => list.length?Math.round(countDone(list)/list.length*100):0;
  const badge = count => `<span class="availability ${count?'available':'upcoming'}">${count?'Available':'Coming Soon'}</span>`;
  const phaseName = p => p.id==='capstone'?'Capstone':`Phase ${p.id}`;
  const allNodes = c => [...c.topics.flatMap(t=>[t,...t.points]),...(c.supplements||[])];
  const nodeQuestions = (c,t) => {
    const out = [];
    for (const id of [t.id, ...t.points.map(p => p.id)]) {
      const arr = qsByTopic.get(id);
      if (arr) for (const q of arr) if (q.chapterId === c.id) out.push(q);
    }
    return out;
  };
  document.body.classList.add('recall-app');
  if(!reading) document.body.classList.add('portal-page');
  try{if(localStorage.getItem('recall.sidebar-collapsed.v1')==='1')document.body.classList.add('sidebar-collapsed');}catch{}
  document.querySelectorAll('.app-header,.app-sidebar,.mobile-navigation').forEach(n=>n.remove());
  const sidebar=el('aside','recall-sidebar');sidebar.id='recall-sidebar';
  const brandRow=el('div','recall-brand-row');
  const brand=el('a','recall-brand');brand.href=home.href;brand.innerHTML=`${icon('brain')}<span><strong>Recall</strong><small>AI Engineering</small></span>`;
  const collapseBtn=el('button','sidebar-collapse-btn');collapseBtn.type='button';collapseBtn.innerHTML=icon('panel');
  const syncCollapseLabel=()=>{const collapsed=document.body.classList.contains('sidebar-collapsed');collapseBtn.setAttribute('aria-label',collapsed?'Expand sidebar':'Collapse sidebar');collapseBtn.title=collapsed?'Expand sidebar':'Collapse sidebar';};
  collapseBtn.onclick=()=>{const collapsed=document.body.classList.toggle('sidebar-collapsed');try{localStorage.setItem('recall.sidebar-collapsed.v1',collapsed?'1':'0');}catch{}syncCollapseLabel();};
  syncCollapseLabel();
  brandRow.append(brand,collapseBtn);
  const nav=el('nav','product-nav');nav.setAttribute('aria-label','Main navigation');
  const navGroups=[
    {id:'study',label:'Study',subgroups:[
      {label:'Core',items:[['overview','Overview'],['roadmap','Roadmap'],['questions','Question Bank'],['quiz','MCQ Quiz']]},
      {label:'Review & Progress',items:[['revision','Revision'],['bookmarks','Bookmarks'],['checklist','Checklist']]}
    ]},
    {id:'build',label:'Build & Systems',subgroups:[
      {label:'Projects',items:[['projects','Projects'],['digital-avatar','Digital Avatar']]},
      {label:'Inference Lab',items:[['inference','Inference Engine'],['inference-map','LLM Inference P&S']]}
    ]},
    {id:'career',label:'Career & Interviews',subgroups:[
      {label:'Interviewing',items:[['interviews',notebookTypes.interviews.title],['interview-experience','Interview Experience']]},
      {label:'Job Search',items:[['jobs','Job Websites']]}
    ]},
    {id:'library',label:'Library & Notes',subgroups:[
      {label:'Reading & Design',items:[['resources',notebookTypes.resources.title],['ux',notebookTypes.ux.title]]},
      {label:'Notes',items:[['miscellaneous',notebookTypes.miscellaneous.title]]}
    ]}
  ];
  const navItems=navGroups.flatMap(g=>g.subgroups.flatMap(sg=>sg.items));
  let collapsedNavGroups=load('recall.nav-groups.v1',{});
  const inferenceWeeks=[
    {id:'w1',title:'Week 1 — From Matmul to Text',summary:'Build the core Qwen3 transformer forward pass and text generation loop using raw array operations.',items:[
      'Implement Attention & Grouped-Query Attention (GQA) from raw array ops',
      'Implement RoPE (Rotary Position Embedding), RMSNorm, and SwiGLU MLP layers',
      'Load Qwen3 model weights and tokenizer without high-level abstractions',
      'Build token decoding and sampling loop to generate text'
    ]},
    {id:'w2',title:'Week 2 — A Faster Single Request',summary:'Profile bottlenecks and speed up single-request prefill and decode.',items:[
      'Profile single-request prefill vs. decode latency',
      'Implement KV Cache to avoid recomputing past key/value tensors',
      'Add packed 4-bit weight quantization for memory-bandwidth speedup',
      'Optimize decode matvec kernels and tiled prefill attention'
    ]},
    {id:'w3',title:'Week 3 — Build a Mini vLLM',summary:'Add production LLM serving features for concurrent multi-request throughput.',items:[
      'Implement Continuous Batching across concurrent requests',
      'Add Chunked Prefill to balance TTFT and inter-token latency',
      'Build Paged KV Cache to eliminate memory fragmentation',
      'Implement Paged FlashAttention kernel'
    ]},
    {id:'w4',title:'Week 4 — Local Coding Agent',summary:'Reuse your inference engine to power a local tool-using coding agent.',items:[
      'Connect the inference engine to a local coding agent loop',
      'Implement tool-calling and execution handling',
      'Add conversation history compaction and context management',
      'Run agent evaluation benchmarks'
    ]}
  ];
  const inferenceKey=(wId,item)=>`${wId}::${item}`;
  const inferenceTotals=()=>{let total=0,done=0;for(const w of inferenceWeeks){total+=w.items.length;for(const it of w.items)if(inferenceDone[inferenceKey(w.id,it)]===true)done++;}return{total,done};};
  const checklistSections = () => Array.isArray(window.RECALL_CHECKLIST) ? window.RECALL_CHECKLIST : [];
  const checklistKey = (secId, item) => `${secId}::${item}`;
  const checklistTotals = () => {
    const secs = checklistSections();
    let total = 0, done = 0;
    for (const s of secs) {
      total += s.items.length;
      for (const item of s.items) if (checklistDone[checklistKey(s.id, item)] === true) done++;
    }
    return { total, done };
  };
  for(const g of navGroups){
    const group=el('div','nav-group');
    group.setAttribute('role','group');
    group.setAttribute('aria-label',g.label);
    group.dataset.navGroup=g.id;
    const isCollapsed=collapsedNavGroups[g.id]===true;
    if(isCollapsed)group.classList.add('is-collapsed');
    const toggle=el('button','nav-group-toggle');
    toggle.type='button';
    toggle.setAttribute('aria-expanded',String(!isCollapsed));
    toggle.innerHTML=`<span>${esc(g.label)}</span><span class="nav-group-chevron" aria-hidden="true">${icon('chevron')}</span>`;
    toggle.onclick=()=>{
      const collapsed=group.classList.toggle('is-collapsed');
      toggle.setAttribute('aria-expanded',String(!collapsed));
      collapsedNavGroups[g.id]=collapsed;
      save('recall.nav-groups.v1',collapsedNavGroups);
    };
    const body=el('div','nav-group-body');
    for(const sg of g.subgroups){
      const subgroup=el('div','nav-subgroup');
      subgroup.append(el('p','nav-subgroup-label',sg.label));
      const links=el('div','nav-subgroup-links');
      for(const [key,title] of sg.items){
        const a=el('a');a.href=url(key);a.dataset.page=key;a.dataset.tooltip=title;
        a.innerHTML=icon(key==='questions'?'search':key==='checklist'?'check':key)+`<span>${title}</span>`;
        if(key==='bookmarks'){const b=el('span','nav-badge',String(Object.keys(bookmarks).filter(k=>bookmarks[k]).length));b.dataset.badgeFor='bookmarks';if(b.textContent==='0')b.hidden=true;a.append(b);}
        if(key==='checklist'){const {done,total}=checklistTotals();const b=el('span','nav-badge',`${done}/${total}`);b.dataset.badgeFor='checklist';if(!total)b.hidden=true;a.append(b);}
        if(key==='inference'){const {done,total}=inferenceTotals();const b=el('span','nav-badge',`${done}/${total}`);b.dataset.badgeFor='inference';if(!total)b.hidden=true;a.append(b);}
        a.setAttribute('aria-label',title);
        links.append(a);
      }
      subgroup.append(links);
      body.append(subgroup);
    }
    group.append(toggle,body);
    nav.append(group);
  }
  const syncBadges=(animate=false)=>{
    const bCount=Object.keys(bookmarks).filter(k=>bookmarks[k]).length;
    const bEl=nav.querySelector('[data-badge-for="bookmarks"]');
    if(bEl){bEl.textContent=String(bCount);bEl.hidden=bCount===0;if(animate&&bCount>0)popElement(bEl);}
    const cEl=nav.querySelector('[data-badge-for="checklist"]');
    if(cEl){const {done,total}=checklistTotals();cEl.textContent=`${done}/${total}`;cEl.hidden=!total;if(animate&&done>0)popElement(cEl);}
    const iEl=nav.querySelector('[data-badge-for="inference"]');
    if(iEl){const {done,total}=inferenceTotals();iEl.textContent=`${done}/${total}`;iEl.hidden=!total;if(animate&&done>0)popElement(iEl);}
  };
  const theme=el('div','theme-control');theme.innerHTML=icon('sun')+'<label class="sr-only" for="product-theme">Color theme</label><select id="product-theme"><option value="light">Light</option><option value="dark">Dark</option><option value="eye">Eye Protection</option><option value="system">System</option></select>';
  const themeSelect=theme.querySelector('select');themeSelect.value=window.RecallTheme?.mode||'system';
  themeSelect.addEventListener('change',()=>window.RecallTheme?.set(themeSelect.value, themeSelect));
  window.addEventListener('recall:theme',()=>{themeSelect.value=window.RecallTheme?.mode||'system';});
  sidebar.append(brandRow,nav,theme);
  const header=el('header','recall-topbar');
  const menu=el('button','drawer-toggle');menu.type='button';menu.innerHTML=icon('menu');menu.setAttribute('aria-label','Open navigation');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-controls',sidebar.id);
  const topbarSection=el('div','topbar-section');
  const global=el('div','global-search');global.innerHTML=icon('search')+'<label class="sr-only" for="global-search">Search questions, topics, or chapters</label><input id="global-search" type="search" placeholder="Search questions, topics, chapters..." autocomplete="off" aria-controls="search-results" aria-expanded="false"><kbd>Ctrl + K</kbd>';
  const searchInput=global.querySelector('input');
  const avatar=el('span','user-avatar','J');avatar.setAttribute('aria-label','Jatin');
  const themeShortcut=el('button','topbar-theme');themeShortcut.type='button';
  const nextTheme=(cur)=>cur==='light'?'dark':cur==='dark'?'eye':'light';
  const syncThemeShortcut=()=>{
    const cur=window.RecallTheme?.current||'light';
    const next=nextTheme(cur);
    const label=next==='dark'?'Switch to dark theme':next==='eye'?'Switch to eye-protection theme':'Switch to light theme';
    const iconName=next==='dark'?'moon':next==='eye'?'eye':'sun';
    themeShortcut.innerHTML=icon(iconName);themeShortcut.setAttribute('aria-label',label);themeShortcut.title=label;
  };
  themeShortcut.addEventListener('click',()=>window.RecallTheme?.set(nextTheme(window.RecallTheme.current), themeShortcut));
  window.addEventListener('recall:theme',syncThemeShortcut);syncThemeShortcut();
  header.append(menu,topbarSection,global,themeShortcut,avatar);
  const scrim=el('button','drawer-scrim');scrim.setAttribute('aria-label','Close navigation');
  const closeDrawer=()=>{document.body.classList.remove('drawer-open');menu.setAttribute('aria-expanded','false');sidebar.removeAttribute('role');sidebar.removeAttribute('aria-modal');};
  menu.onclick=()=>{const open=document.body.classList.toggle('drawer-open');menu.setAttribute('aria-expanded',String(open));if(open){sidebar.setAttribute('role','dialog');sidebar.setAttribute('aria-modal','true');sidebar.setAttribute('aria-label','Navigation');sidebar.querySelector('a').focus();}else closeDrawer();};scrim.onclick=closeDrawer;
  document.body.prepend(sidebar,header,scrim);document.body.append(announce,toastNotice);
  attachRubberBand(sidebar);
  const results=el('section','search-results');results.id='search-results';results.hidden=true;results.setAttribute('aria-label','Search results');global.append(results);
  let searchIndex=null;
  const getSearchIndex=()=>{
    if(searchIndex)return searchIndex;
    searchIndex=[];
    for(const p of data.phases) {
      searchIndex.push({title:`${phaseName(p)} — ${p.title}`,context:'Roadmap',href:url('phase',{phase:p.id}),count:(qsByPhase.get(p.id)||[]).length});
      for(const c of p.chapters){searchIndex.push({title:c.title,context:`${phaseName(p)} · ${p.title}`,href:url('phase',{phase:p.id,chapter:c.id}),count:(qsByChapter.get(c.id)||[]).length});
        for(const t of allNodes(c))searchIndex.push({title:t.title,context:c.title,href:url('phase',{phase:p.id,chapter:c.id,topic:t.id}),count:nodeQuestions(c,t).length});
      }
      for(const project of p.projects)searchIndex.push({title:project.title,context:`${phaseName(p)} · ${project.difficulty} project`,href:url('projects',{project:project.id}),project:true});
    }
    for(const q of questions)searchIndex.push({title:q.text,context:`${q.chapterId} ${sheetById.get(q.chapterId)?.title||''} · ${q.sourceTopic}`,href:questionURL(q),count:1});
    return searchIndex;
  };
  let searchTimer;
  searchInput.addEventListener('focus',()=>getSearchIndex(),{once:true});
  searchInput.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{
    results.replaceChildren();const terms=searchInput.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    results.hidden=!terms.length;searchInput.setAttribute('aria-expanded',String(Boolean(terms.length)));if(!terms.length)return;
    const personalResults=notebookItems().map(item=>({title:item.title,context:notebookTypes[item.category].title,searchText:[item.notes,item.content,item.source].join(' '),href:url(item.category,{item:item.id}),personal:true}));
    const matches=getSearchIndex().concat(personalResults).filter(r=>terms.every(t=>(r.title+' '+r.context+' '+(r.searchText||'')).toLowerCase().includes(t)));
    results.append(el('p','search-caption',`${matches.length} results${matches.length>40?' · showing first 40':''}`));
    if(!matches.length)results.append(el('p','empty-state','No results. Try another question, topic, or chapter.'));
    for(const r of matches.slice(0,40)){const a=el('a','search-result');a.href=r.href;a.innerHTML=`<span><strong>${esc(r.title)}</strong><small>${esc(r.context)}</small></span>${r.personal?'<span class="availability">Personal note</span>':r.project?'<span class="availability">Project</span>':badge(r.count)}`;results.append(a);}
  },100);});
  document.addEventListener('click',e=>{if(!global.contains(e.target)){results.hidden=true;searchInput.setAttribute('aria-expanded','false');}});
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchInput.focus();searchInput.select();}
    if(e.key==='Escape'){results.hidden=true;searchInput.setAttribute('aria-expanded','false');if(document.body.classList.contains('drawer-open')){closeDrawer();menu.focus();}}
    if(!results.hidden&&['ArrowDown','ArrowUp'].includes(e.key)){const links=[...results.querySelectorAll('a')];if(!links.length)return;e.preventDefault();const at=links.indexOf(document.activeElement);links[(at+(e.key==='ArrowDown'?1:-1)+links.length)%links.length].focus();}
    if(e.key==='Tab'&&document.body.classList.contains('drawer-open')){const controls=[...sidebar.querySelectorAll('a,select,#recall-fs-widget button')];const first=controls[0],last=controls.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
  });
  let main;
  const updateNav=view=>nav.querySelectorAll('a').forEach(a=>{
    if(a.dataset.page===view){
      a.setAttribute('aria-current','page');
      const group=a.closest('.nav-group');
      if(group&&group.classList.contains('is-collapsed')){
        group.classList.remove('is-collapsed');
        const toggle=group.querySelector('.nav-group-toggle');
        if(toggle)toggle.setAttribute('aria-expanded','true');
      }
    }else a.removeAttribute('aria-current');
  });
  function setGloveStep(root,step){
    const s=Math.max(1,Math.min(6,step));
    root.dataset.step=String(s);
    root.querySelectorAll('[data-glove-step]').forEach(b=>b.setAttribute('aria-selected',String(Number(b.dataset.gloveStep)===s)));
    root.querySelectorAll('[data-glove-panel]').forEach(p=>p.classList.toggle('is-active',Number(p.dataset.glovePanel)===s));
    const badge=root.querySelector('[data-glove-badge]');
    if(badge)badge.textContent=`Step ${s} of 6`;
    const prev=root.querySelector('[data-glove-nav="prev"]');
    const next=root.querySelector('[data-glove-nav="next"]');
    if(prev)prev.disabled=s<=1;
    if(next)next.disabled=s>=6;
  }
  function setGloveWindow(root,idx){
    const sents=[['I','drink','tea'],['I','drink','coffee'],['I','like','tea']];
    const i=((idx%9)+9)%9;
    root.dataset.win=String(i);
    const sIdx=Math.floor(i/3),tIdx=i%3,words=sents[sIdx],center=words[tIdx],ctx=[];
    if(tIdx>0)ctx.push(words[tIdx-1]);
    if(tIdx<words.length-1)ctx.push(words[tIdx+1]);
    root.querySelectorAll('[data-glove-win]').forEach(b=>{
      const bi=Number(b.dataset.gloveWin),bs=Math.floor(bi/3),bt=bi%3;
      b.classList.toggle('is-center',bi===i);
      b.classList.toggle('is-ctx',bs===sIdx&&Math.abs(bt-tIdx)===1);
    });
    const note=root.querySelector('[data-glove-win-note]');
    if(note)note.textContent=`Center word: "${center}" | Window (size = 1) neighbors: ${ctx.join(', ')} -> Co-occurrence pairs: ${ctx.map(c=>`(${center}, ${c})`).join(', ')}`;
  }
  document.addEventListener('click',e=>{
    const tab=e.target.closest('[data-glove-step]');
    if(tab){const root=tab.closest('.glove-viz');if(root)setGloveStep(root,Number(tab.dataset.gloveStep));return;}
    const nav=e.target.closest('[data-glove-nav]');
    if(nav){const root=nav.closest('.glove-viz');if(!root)return;const cur=Number(root.dataset.step||1);setGloveStep(root,cur+(nav.dataset.gloveNav==='next'?1:-1));return;}
    const winBtn=e.target.closest('[data-glove-win]');
    if(winBtn){const root=winBtn.closest('.glove-viz');if(root)setGloveWindow(root,Number(winBtn.dataset.gloveWin));return;}
    const winNav=e.target.closest('[data-glove-win-nav]');
    if(winNav){const root=winNav.closest('.glove-viz');if(!root)return;const cur=Number(root.dataset.win||0);setGloveWindow(root,(cur+(winNav.dataset.gloveWinNav==='next'?1:-1)+9)%9);return;}
    const coBtn=e.target.closest('[data-glove-cell]');
    if(coBtn){
      const root=coBtn.closest('.glove-viz');if(!root)return;
      root.querySelectorAll('[data-glove-cell].is-selected').forEach(b=>b.classList.remove('is-selected'));
      coBtn.classList.add('is-selected');
      const note=root.querySelector('[data-glove-co-note]');
      if(note)note.textContent=coBtn.dataset.gloveNote||'';
      return;
    }
    const decBtn=e.target.closest('[data-dec-action]');
    if(decBtn){
      const root=decBtn.closest('.dec-viz');if(!root)return;
      const act=decBtn.dataset.decAction;
      if(act==='reset'){
        root.dataset.greedy='0';root.dataset.sampling='0';
        root.dataset.counts=JSON.stringify({greedy:{Tea:0,Coffee:0,Water:0,Milk:0},sampling:{Tea:0,Coffee:0,Water:0,Milk:0}});
        root.querySelectorAll('.dec-seg').forEach(s=>s.classList.remove('is-highlighted'));
        root.querySelectorAll('[data-dec-log]').forEach(l=>{l.innerHTML='<span class="dec-empty">Click Run to generate tokens.</span>';});
        updateDecFreq(root,'greedy');updateDecFreq(root,'sampling');
        return;
      }
      const dist=[['Tea',0.45],['Coffee',0.35],['Water',0.15],['Milk',0.05]];
      let picked='Tea';
      if(act==='sampling'){
        let r=Math.random(),acc=0;
        for(const [tok,p] of dist){acc+=p;if(r<=acc){picked=tok;break;}}
      }
      const counts=root.dataset.counts?JSON.parse(root.dataset.counts):{greedy:{Tea:0,Coffee:0,Water:0,Milk:0},sampling:{Tea:0,Coffee:0,Water:0,Milk:0}};
      const n=Number(root.dataset[act]||0)+1;
      root.dataset[act]=String(n);
      counts[act][picked]=(counts[act][picked]||0)+1;
      root.dataset.counts=JSON.stringify(counts);
      root.querySelectorAll('.dec-seg').forEach(s=>s.classList.toggle('is-highlighted',s.dataset.decTok===picked));
      const log=root.querySelector(`[data-dec-log="${act}"]`);
      if(log){
        const empty=log.querySelector('.dec-empty');if(empty)empty.remove();
        const item=document.createElement('div');item.className='dec-attempt';
        item.innerHTML=`<span>Attempt ${n}</span><strong>${picked}</strong>`;
        log.prepend(item);
      }
      updateDecFreq(root,act);
      return;
    }
    const arBtn=e.target.closest('[data-ar-action]');
    if(arBtn){
      const root=arBtn.closest('.ar-viz');if(!root)return;
      const steps=[
        [['is',80],['looks',12],['appears',8]],
        [['blue',70],['clear',20],['dark',10]],
        [['.',75],['today',20],['and',5]],
        [['<EOS>',90],['It',7],['Today',3]]
      ];
      if(arBtn.dataset.arAction==='reset'){
        root.dataset.arStep='0';
        root.dataset.arTokens=JSON.stringify(['The','sky']);
        renderArViz(root,steps,0,['The','sky'],false,false);
        return;
      }
      const stepIdx=Number(root.dataset.arStep||0);
      if(stepIdx>=steps.length)return;
      const dist=steps[stepIdx];
      let bestTok=dist[0][0],bestPct=dist[0][1];
      for(const [tok,pct] of dist){if(pct>bestPct){bestPct=pct;bestTok=tok;}}
      const tokens=root.dataset.arTokens?JSON.parse(root.dataset.arTokens):['The','sky'];
      tokens.push(bestTok);
      const nextStep=stepIdx+1;
      const done=bestTok==='<EOS>'||nextStep>=steps.length;
      root.dataset.arStep=String(nextStep);
      root.dataset.arTokens=JSON.stringify(tokens);
      renderArViz(root,steps,nextStep,tokens,true,done);
    }
  });
  function renderArViz(root,steps,stepIdx,tokens,highlightLast,done){
    const badge=root.querySelector('[data-ar-badge]');
    if(badge)badge.textContent=done?`Completed (${steps.length} of ${steps.length})`:`Step ${stepIdx+1} of ${steps.length}`;
    const seq=root.querySelector('[data-ar-seq]');
    if(seq){
      seq.innerHTML='';
      tokens.forEach((t,i)=>{
        const sp=document.createElement('span');
        sp.className='ar-tok'+(highlightLast&&i===tokens.length-1?' is-new':'');
        sp.textContent=t;
        seq.append(sp);
      });
    }
    const dist=steps[Math.min(stepIdx,steps.length-1)];
    let bestTok=dist[0][0],bestPct=dist[0][1];
    for(const [tok,pct] of dist){if(pct>bestPct){bestPct=pct;bestTok=tok;}}
    const bars=root.querySelector('[data-ar-bars]');
    if(bars){
      bars.innerHTML='';
      for(const [tok,pct] of dist){
        const row=document.createElement('div');row.className='ar-bar-row';
        const lbl=document.createElement('span');lbl.className='ar-bar-tok';lbl.textContent=tok;
        const trk=document.createElement('div');trk.className='ar-bar-track';
        const fl=document.createElement('div');fl.className='ar-bar-fill'+(tok===bestTok?' is-top':'');fl.style.width=pct+'%';
        trk.append(fl);
        const pc=document.createElement('span');pc.className='ar-bar-pct';pc.textContent=pct+'%';
        row.append(lbl,trk,pc);bars.append(row);
      }
    }
    const sel=root.querySelector('[data-ar-selected]');
    if(sel)sel.textContent=done?'<EOS>':bestTok;
    const genBtn=root.querySelector('[data-ar-action="next"]');
    if(genBtn)genBtn.disabled=done;
    const st=root.querySelector('[data-ar-status]');
    if(st){st.hidden=!done;st.textContent=done?'Generation complete: <EOS> token selected.':'';}
  }
  const SAMP_DIST=[['Tea',45],['Coffee',35],['Water',15],['Milk',4],['Car',1]];
  function updateTopK(root,k){
    const K=Math.max(1,Math.min(5,Number(k)||3));
    const valEl=root.querySelector('[data-topk-val]');
    if(valEl)valEl.textContent=String(K);
    const eligible=SAMP_DIST.slice(0,K);
    const sum=eligible.reduce((a,b)=>a+b[1],0);
    root.querySelectorAll('[data-topk-row]').forEach(row=>{
      const idx=Number(row.dataset.topkRow);
      const isIn=idx<K;
      row.classList.toggle('is-out',!isIn);
      const icon=row.querySelector('.topk-icon');
      if(icon)icon.textContent=isIn?'✓':'✕';
      const ren=row.querySelector('[data-topk-renorm]');
      if(ren){
        if(isIn){const p=SAMP_DIST[idx][1];ren.textContent=`→ ${(p/sum*100).toFixed(1)}%`;}
        else ren.textContent='';
      }
    });
    const list=root.querySelector('[data-topk-list]');
    if(list)list.textContent=eligible.map(d=>d[0]).join(', ');
    const sumEl=root.querySelector('[data-topk-sum]');
    if(sumEl)sumEl.textContent=`Original sum: ${sum}% → Renormalized: 100%`;
  }
  function getTopPState(p){
    const threshold=Number(p);
    const eps=1e-9;
    let cum=0,crossed=false;
    const rows=SAMP_DIST.map(([tok,pct])=>{
      cum+=pct;
      const included=!crossed;
      if(!crossed&&cum/100>=threshold-eps)crossed=true;
      return {tok,pct,cum,included};
    });
    const inc=rows.filter(r=>r.included);
    const total=inc.reduce((a,r)=>a+r.pct,0);
    return {threshold,rows,inc,total};
  }
  function updateTopP(root,p,pickedTok){
    const {threshold,rows,inc,total}=getTopPState(p);
    const valEl=root.querySelector('[data-topp-val]');
    if(valEl)valEl.textContent=`${threshold.toFixed(2)} (${Math.round(threshold*100)}%)`;
    const marker=root.querySelector('[data-topp-marker]');
    if(marker)marker.style.left=`${Math.max(0,Math.min(100,threshold*100))}%`;
    const mTag=root.querySelector('[data-topp-mtag]');
    if(mTag)mTag.textContent=`${Math.round(threshold*100)}%`;
    root.querySelectorAll('[data-topp-seg]').forEach(seg=>{
      const tok=seg.dataset.toppSeg;
      const r=rows.find(x=>x.tok===tok);
      if(!r)return;
      seg.classList.toggle('is-out',!r.included);
      seg.classList.toggle('is-picked',Boolean(pickedTok&&tok===pickedTok));
    });
    const tbody=root.querySelector('[data-topp-tbody]');
    if(tbody){
      tbody.innerHTML=rows.map(r=>`<tr><td><strong>${r.tok}</strong></td><td>${r.pct}%</td><td>${r.cum}%</td><td><span class="topp-status ${r.included?'topp-status--in':'topp-status--out'}">${r.included?'Included':'Excluded'}</span></td></tr>`).join('');
    }
    const cand=root.querySelector('[data-topp-cands]');
    if(cand)cand.textContent=inc.map(r=>r.tok).join(', ');
    const totEl=root.querySelector('[data-topp-total]');
    if(totEl)totEl.textContent=`${total}%`;
    const cntEl=root.querySelector('[data-topp-count]');
    if(cntEl)cntEl.textContent=String(inc.length);
    const renBox=root.querySelector('[data-topp-renorm]');
    if(renBox){
      renBox.innerHTML=inc.map(r=>{
        const np=(r.pct/total)*100;
        const picked=pickedTok&&r.tok===pickedTok;
        return `<div class="topp-renorm-row${picked?' is-picked':''}"><span class="ar-bar-tok">${r.tok}</span><div class="ar-bar-track"><div class="ar-bar-fill is-top" style="width:${np.toFixed(1)}%;"></div></div><span style="text-align:right;font-variant-numeric:tabular-nums;">${r.pct}% &rarr; <strong>${np.toFixed(1)}%</strong></span></div>`;
      }).join('');
    }
    const msg=root.querySelector('[data-topp-msg]');
    if(msg)msg.textContent=pickedTok?`Sampled token: ${pickedTok}`:'';
  }
  document.addEventListener('input',e=>{
    const tk=e.target.closest('[data-topk-slider]');
    if(tk){const root=tk.closest('.topk-viz');if(root)updateTopK(root,tk.value);return;}
    const tp=e.target.closest('[data-topp-slider]');
    if(tp){const root=tp.closest('.topp-viz');if(root)updateTopP(root,tp.value,null);}
  });
  document.addEventListener('click',e=>{
    const btn=e.target.closest('[data-topp-action]');
    if(!btn)return;
    const root=btn.closest('.topp-viz');if(!root)return;
    const slider=root.querySelector('[data-topp-slider]');
    if(btn.dataset.toppAction==='reset'){
      if(slider)slider.value='0.80';
      updateTopP(root,0.80,null);
      return;
    }
    const p=slider?Number(slider.value):0.80;
    const {inc,total}=getTopPState(p);
    let r=Math.random()*total,acc=0,picked=inc[inc.length-1].tok;
    for(const item of inc){acc+=item.pct;if(r<=acc){picked=item.tok;break;}}
    updateTopP(root,p,picked);
  });
  function updateDecFreq(root,mode){
    const counts=root.dataset.counts?JSON.parse(root.dataset.counts):{greedy:{Tea:0,Coffee:0,Water:0,Milk:0},sampling:{Tea:0,Coffee:0,Water:0,Milk:0}};
    const total=Number(root.dataset[mode]||0);
    const box=root.querySelector(`[data-dec-freq="${mode}"]`);if(!box)return;
    for(const tok of ['Tea','Coffee','Water','Milk']){
      const c=counts[mode]?.[tok]||0;
      const pct=total?Math.round((c/total)*100):0;
      const cell=box.querySelector(`[data-dec-f="${tok}"]`);
      if(cell)cell.textContent=`${c} (${pct}%)`;
    }
  }
  if(reading){
    updateNav('roadmap');
    topbarSection.innerHTML=`<span>Phase ${current.phase}</span><small>/</small><span>${esc(current.id)} ${esc(current.title)}</span>`;
    document.querySelectorAll('#questions details').forEach(detail=>{
      const q=qsByChapter.get(current.id)?.find(q=>q.id===detail.id);if(!q)return;
      detail.querySelectorAll('.answer p').forEach(p=>{if(/^(Remember|One-liner|Takeaway):/i.test(p.textContent.trim()))p.classList.add('takeaway-line');});
      const btn=el('button','bookmark-button');btn.type='button';
      const sync=()=>{btn.textContent=bookmarks[q.key]?'Remove bookmark':'Bookmark';btn.setAttribute('aria-pressed',String(Boolean(bookmarks[q.key])));};
      btn.onclick=()=>{if(bookmarks[q.key])delete bookmarks[q.key];else bookmarks[q.key]=true;save('recall.bookmarks.v1',bookmarks);sync();syncBadges(true);popElement(btn);if(bookmarks[q.key])arcBurst(btn,'★');announce.textContent=bookmarks[q.key]?'Question bookmarked.':'Bookmark removed.';showToast(bookmarks[q.key]?'Question bookmarked ★':'Bookmark removed');};sync();
      const actions=detail.querySelector('.review-actions') || document.querySelector('#study-answer .review-actions');
      if(actions)actions.append(btn);
    });
    const chapterNav=el('nav','reader-chapters');chapterNav.setAttribute('aria-label','Chapter navigation');chapterNav.innerHTML=`<p class="reader-phase">Phase ${current.phase}</p><strong>${esc(data.phases.find(p=>p.id===current.phase).title)}</strong>`;
    for(const s of sheets.filter(s=>s.phase===current.phase)){const a=el('a','',`${s.id} ${s.title}`);a.href=sheetURL(s);if(s.id===current.id)a.setAttribute('aria-current','page');chapterNav.append(a);}
    sidebar.insertBefore(chapterNav,theme);
    const toc=el('aside','reader-toc');toc.setAttribute('aria-label','On this page');toc.append(el('strong','','On this page'));
    const tocLinks=[];
    document.querySelectorAll('#questions .topic').forEach((section,i)=>{section.id='reader-topic-'+i;const h2=section.querySelector('h2');const num=h2.querySelector('.topic-number')?.textContent||'';const label=num?h2.textContent.replace(num,num+' ').trim():h2.textContent;const a=el('a','',label);a.href='#'+section.id;toc.append(a);tocLinks.push({section,a});});
    if(typeof IntersectionObserver!=='undefined'&&tocLinks.length){
      const obs=new IntersectionObserver(entries=>{
        for(const e of entries){if(e.isIntersecting){tocLinks.forEach(l=>l.a.classList.toggle('is-active',l.section===e.target));}}
      },{rootMargin:'-80px 0px -70% 0px'});
      tocLinks.forEach(l=>obs.observe(l.section));
    }
    const back=el('a','reader-back','← All chapters');back.href=url('phase',{phase:current.phase,chapter:current.id});toc.append(back);document.body.append(toc);
    return;
  }
  document.querySelectorAll('.hero,.page-tools').forEach(n=>n.remove());
  main=document.querySelector('main')||el('main');main.className='recall-main';main.id='study-content';main.tabIndex=-1;if(!main.parentNode)document.body.append(main);
  const pageHeading=(title,description)=>`<div class="page-heading"><h1>${esc(title)}</h1><p>${esc(description)}</p></div>`;
  const placeholder=()=>el('p','coming-placeholder','Learning material for this section is being prepared.');
  function notes(lines,hasPoints=false){
    const block=el('div','roadmap-notes');let code=null;
    for(const line of lines){
      if(/^```/.test(line)){if(code){block.append(code);code=null;}else code=el('pre');continue;}
      if(code){code.textContent+=line+'\n';continue;}
      if(!line.trim() || /^\|/.test(line) || (hasPoints&&/^\s*(?:-|\d+\.) /.test(line)))continue;
      const p=el('p');p.innerHTML=esc(line.replace(/^\s*- /,'')).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');block.append(p);
    }if(code)block.append(code);return block;
  }
  function roadmapRow(p){
    const qs=questions.filter(q=>q.phase===p.id),available=sheets.filter(s=>s.phase===p.id).length;
    const row=el('a','phase-row phase-page-link');row.id='phase-'+p.id;row.href=url('phase',{phase:p.id});
    const summary=el('div','phase-link-content');summary.innerHTML=`<span class="phase-number">${p.id==='capstone'?'C':p.id}</span><strong>${esc(phaseName(p))} — ${esc(p.title)}</strong><span class="phase-count">${available} chapters <span>·</span> ${qs.length} questions${qs.length&&countDone(qs)?` · ${percent(qs)}%`:''}</span>${badge(qs.length)}<span class="chevron">${icon('chevron')}</span>`;
    row.append(summary);return row;
  }
  const laterChapters=new Set(['4.6']);
  function phaseChapters(p){
    const body=el('div','phase-chapter-list');
      for(const c of p.chapters){const cq=questions.filter(q=>q.chapterId===c.id);const isLater=laterChapters.has(c.id);const chapterDetail=el('details',isLater?'chapter-row-detail chapter-later':'chapter-row-detail');chapterDetail.id='chapter-'+c.id;
        const statusBadge=isLater?'<span class="availability later">Do later</span>':badge(cq.length);
        const s=el('summary');s.innerHTML=`<strong>${esc(c.title)}</strong><span class="chapter-count">${cq.length?`${cq.length} questions · ${percent(cq)}% reviewed`:''}</span>${statusBadge}<span class="chevron">${icon('chevron')}</span>`;chapterDetail.append(s);
        const content=el('div','chapter-topics');
        if(cq.length){const a=el('a','primary-button',`Open learning sheet ${c.id} →`);a.href=sheetURL(sheets.find(s=>s.id===c.id));content.append(a);}else content.append(placeholder());
        if(c.lines.filter(l=>l.trim()).length)content.append(notes(c.lines,c.topics.length>0));
        const group=(title,nodes)=>{if(!nodes?.length)return;const tree=el('ul','topic-tree');for(const t of nodes)tree.append(topicNode(c,t));content.append(el('h3','topic-group-title',title),tree);};
        group('In the learning sheet',c.supplements);
        group('Roadmap topics',c.topics);
        chapterDetail.append(content);body.append(chapterDetail);
      }return body;
  }
  function phasePage(params){
    const p=data.phases.find(p=>String(p.id)===params.get('phase'));
    if(!p){main.innerHTML=pageHeading('Phase not found','Choose a phase from the AI Engineering Roadmap.');const a=el('a','primary-button','Back to roadmap');a.href=url('roadmap');main.append(a);return;}
    document.title=`${phaseName(p)} — ${p.title} | Recall`;
    const qs=questions.filter(q=>q.phase===p.id),available=sheets.filter(s=>s.phase===p.id),done=countDone(qs);
    const trail=el('nav','phase-breadcrumb');trail.setAttribute('aria-label','Breadcrumb');trail.innerHTML=`<a href="${url('roadmap')}">← All phases</a><span>/</span><span aria-current="page">${esc(phaseName(p))}</span>`;
    main.append(trail);
    const hero=el('section','phase-page-hero');hero.innerHTML=`<div class="phase-page-eyebrow"><span>${esc(phaseName(p).toUpperCase())}</span>${badge(qs.length)}</div><h1>${esc(p.title)}</h1><p>${esc(p.goal||'Explore the topics and learning points in this part of your AI engineering journey.')}</p><div class="phase-page-metrics"><span><strong>${p.chapters.length}</strong> roadmap sections</span><span><strong>${available.length}</strong> available sheets</span><span><strong>${qs.length}</strong> questions</span></div>`;main.append(hero);
    const layout=el('div','phase-page-layout'),chaptersPanel=el('section','phase-chapters-panel');chaptersPanel.innerHTML=`<div class="phase-section-title"><h2>${p.id===0?'Orientation sections':'Chapters & topics'}</h2><span>${p.chapters.length} sections</span></div>`;
    if(!qs.length)chaptersPanel.append(placeholder());chaptersPanel.append(phaseChapters(p));
    const aside=el('aside','phase-learning-panel');aside.setAttribute('aria-label','Phase progress and navigation');
    const progress=el('section','phase-progress-panel');progress.innerHTML='<h2>Your progress</h2>';
    if(qs.length){progress.innerHTML+=`<strong class="phase-progress-value">${percent(qs)}%</strong><progress max="${qs.length}" value="${done}" aria-label="Phase questions reviewed"></progress><p>${done} of ${qs.length} questions reviewed</p>`;
      let saved=load('recall.position.v1',{});const resume=available.find(s=>s.id===saved.chapterId)||available[0],question=savedQuestion(resume.id,saved);
      const start=el('a','primary-button',question?'Continue learning →':'Start learning →');start.href=question?questionURL(question):sheetURL(resume);progress.append(start);
    }else progress.append(el('p','','Learning material for this phase is being prepared. Explore the chapter outlines below.'));
    aside.append(progress);
    const order=el('section','phase-order-panel');order.innerHTML='<h2>In this phase</h2>';
    for(const c of p.chapters){const a=el('a','',c.title);a.href='#chapter-'+c.id;a.addEventListener('click',()=>{const target=document.getElementById('chapter-'+c.id);if(target)target.open=true;});order.append(a);}aside.append(order);
    const idx=data.phases.indexOf(p),next=data.phases[idx+1];if(next){const a=el('a','phase-next-link');a.href=url('phase',{phase:next.id});a.innerHTML=`<small>Up next · ${esc(phaseName(next))}</small><strong>${esc(next.title)} →</strong>`;aside.append(a);}
    layout.append(chaptersPanel,aside);main.append(layout);
    const chapter=params.get('chapter');if(chapter){const target=document.getElementById('chapter-'+chapter);if(target)target.open=true;}
    const topic=params.get('topic');if(topic){const target=document.getElementById('topic-'+topic);if(target){for(let node=target;node&&node!==main;node=node.parentElement)if(node.tagName==='DETAILS')node.open=true;target.scrollIntoView({block:'center'});}}
  }
  // Only nodes with children or questions expand; everything else is a plain leaf.
  function topicNode(c,t){
    const tq=nodeQuestions(c,t),own=tq.filter(q=>q.topicId===t.id),item=el('li','topic-node');
    const text=t.lines.length?notes(t.lines,t.points.length>0):null;
    if(!t.points.length&&!own.length){
      const leaf=el('div','topic-leaf');leaf.id='topic-'+t.id;leaf.append(el('span','topic-title',t.title));if(text)leaf.append(text);item.append(leaf);return item;
    }
    const detail=el('details','topic-row');detail.id='topic-'+t.id;
    const s=el('summary');s.innerHTML=`<span class="chevron">${icon('chevron')}</span><span class="topic-title">${esc(t.title)}</span>${tq.length?`<small>${tq.length} questions · ${percent(tq)}% reviewed</small>`:''}`;detail.append(s);
    const body=el('div','topic-body');
    if(text)body.append(text);
    for(const q of own){const a=el('a','topic-question',q.text);a.href=questionURL(q);body.append(a);}
    if(t.points.length){const tree=el('ul','topic-tree');for(const point of t.points)tree.append(topicNode(c,point));body.append(tree);}
    detail.append(body);item.append(detail);return item;
  }
  function overview(){
    const done=countDone(questions),pct=percent(questions);
    const remaining=Math.max(0,questions.length-done);
    const bookmarkedCount=Object.keys(bookmarks).filter(k=>bookmarks[k]).length;
    const completedChapters=sheets.filter(s=>{const cq=questions.filter(q=>q.chapterId===s.id);return cq.length&&countDone(cq)===cq.length;}).length;
    let position=load('recall.position.v1',{}),last;try{last=localStorage.getItem('recall.last-chapter');}catch{}
    const resume=sheets.find(s=>s.id===(position.chapterId||last))||sheets[0];
    const q=savedQuestion(resume.id,position);const p=data.phases.find(p=>p.id===resume.phase);
    const priorityPool=questions.filter(item=>item.chapterId===resume.id&&reviewed[item.key]!==true);
    const priorities=(priorityPool.length?priorityPool:questions.filter(item=>reviewed[item.key]!==true)).slice(0,3);
    main.innerHTML=`<div class="dashboard-header"><section class="dashboard-intro"><p class="greeting">Welcome back, Jatin</p><h1>AI Engineering Workspace</h1><p>Track mastery across 19 roadmap phases, active recall sheets, and interview prep.</p><p class="highlight-legend" aria-label="Highlight colour guide" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;color:var(--foreground);font-size:13px"><span style="background:rgba(250,204,21,0.35);border-radius:4px;padding:1px 6px">Definition</span><span style="background:rgba(59,130,246,0.22);border-radius:4px;padding:1px 6px">Formula</span><span style="background:rgba(34,197,94,0.22);border-radius:4px;padding:1px 6px">Example</span><span style="background:rgba(236,72,153,0.20);border-radius:4px;padding:1px 6px">Important</span></p></section></div>
      <section class="stats-row" aria-label="Learning statistics">${[['book',questions.length,'Questions'],['roadmap',sheets.length,'Chapters'],['check',done,'Reviewed'],['chart',pct+'%','Overall Progress']].map(([i,n,label])=>`<div class="stat">${icon(i)}<span><strong>${n}</strong><small>${label}</small></span></div>`).join('')}</section>
      <section class="dashboard-cards"><article class="progress-card"><div><h2>Mastery Progress</h2><div class="progress-line"><progress max="${questions.length}" value="${done}" aria-label="Overall progress"></progress><span>${pct}%</span></div><p>${done} of ${questions.length} questions reviewed</p></div><div class="progress-meta-pills"><span class="meta-pill"><strong>${remaining}</strong> remaining</span><span class="meta-pill"><strong>${completedChapters}/${sheets.length}</strong> chapters done</span><span class="meta-pill"><strong>${bookmarkedCount}</strong> bookmarked</span></div></article><article class="continue-card"><div><p class="eyebrow-label">Continue Learning</p><h2>${esc(resume.id+' '+resume.title)}</h2><p class="resume-phase">Phase ${p.id} · ${esc(p.title)}</p><div class="continue-actions"><a class="primary-button" href="${esc(q?questionURL(q):sheetURL(resume))}">Resume ${icon('arrow')}</a><a class="outline-button" href="${url('revision')}">Quick Revision</a></div></div><svg class="contours" viewBox="0 0 260 150" fill="none" aria-hidden="true"><path d="M0 150c35-65 50 3 80-57s45 20 80-45 60-30 100-12M20 165c35-65 50 3 80-57s45 20 80-45 60-30 100-12M40 180c35-65 50 3 80-57s45 20 80-45 60-30 100-12" stroke="currentColor"/></svg></article></section>
      ${priorities.length?`<section class="revision-priority-card" aria-label="Up next for revision"><div class="section-heading"><div><h2>Up Next for Revision</h2><p>Unreviewed questions from your active learning path.</p></div><a href="${url('revision')}">View all (${remaining}) ${icon('arrow')}</a></div><div class="revision-priority-list">${priorities.map(item=>`<a class="priority-item" href="${questionURL(item)}"><small>${esc(item.chapterId)} · ${esc(item.sourceTopic)}</small><strong>${esc(item.text)}</strong></a>`).join('')}</div></section>`:''}
      <section class="personal-dashboard-grid" aria-label="Your learning and personal collections"><article class="workspace-card roadmap-preview"><div class="workspace-card-heading"><span class="workspace-card-icon">${icon('roadmap')}</span><span class="workspace-eyebrow">LEARNING PATH</span></div><div class="section-heading"><div><h2>AI Engineering Roadmap</h2><p>From fundamentals to production-ready AI systems.</p></div></div><div id="roadmap-preview-list"></div><footer class="workspace-card-footer"><span>${data.phases.length-1} phases + Capstone</span><a href="${url('roadmap')}">View all ${icon('arrow')}</a></footer></article></section>`;
    for(const p of data.phases.slice(0,5)){
      const row=el('a','compact-phase');row.href=url('phase',{phase:p.id});
      const count=questions.filter(q=>q.phase===p.id).length;
      row.innerHTML=`<span class="phase-number">${p.id}</span><strong>${esc(phaseName(p)+' — '+p.title)}</strong><span class="phase-dot ${count?'has-content':''}" role="img" aria-label="${count?'Available':'Coming Soon'}"></span><span class="chevron">${icon('chevron')}</span>`;
      main.querySelector('#roadmap-preview-list').append(row);
    }
    for(const category of Object.keys(notebookTypes))main.querySelector('.personal-dashboard-grid').append(notebookCard(category));
  }
  function notebookCard(category){
    const config=notebookTypes[category],items=notebookItems(category),card=el('article','workspace-card');
    card.dataset.collection=category;
    card.innerHTML=`<div class="workspace-card-heading"><span class="workspace-card-icon">${icon(category)}</span><span class="workspace-eyebrow">${category==='resources'?'SAVE NOW, EXPLORE LATER':category==='interviews'?'PREPARE WITH REAL EXPERIENCES':category==='ux'?'DESIGN INTUITIVE INTERFACES':'YOUR IDEAS & NEXT STEPS'}</span><a class="workspace-add" href="${url(category,{new:'1'})}" aria-label="Add to ${config.title}">+ Add</a></div><div class="section-heading"><div><h2>${config.title}</h2><p>${esc(config.description)}</p></div></div>`;
    const preview=el('div','notebook-preview');
    if(!items.length){const empty=el('div','notebook-card-empty');empty.innerHTML=`${icon(category)}<strong>${category==='resources'?'A good find deserves a place.':category==='interviews'?'Your next interview starts here.':'A little less to keep in your head.'}</strong><p>${esc(config.hint)}</p><a href="${url(category,{new:'1'})}">+ Add your first ${category==='resources'?'resource':category==='interviews'?'interview note':'note'}</a>`;preview.append(empty);}
    for(const item of items.slice(0,3)){
      const link=el('a','notebook-preview-item');link.href=url(category,{item:item.id});link.innerHTML=`<span><strong>${esc(item.title)}</strong><small>${esc(item.source||item.type||'Personal note')}${item.notes?' · Has notes':''}</small></span><span class="notebook-status">${esc(config.statuses.includes(item.status)?item.status:config.statuses[0])}</span>`;preview.append(link);
    }
    const footer=el('footer','workspace-card-footer');footer.innerHTML=`<span>${items.length} saved ${items.length===1?'item':'items'}</span><a href="${url(category)}">View all ${icon('arrow')}</a>`;
    card.append(preview,footer);
    if(category==='resources'){const heading=card.querySelector('.section-heading h2'),a=el('a','resource-card-title',config.title);a.href=url(category);heading.replaceChildren(a);}
    return card;
  }
  function notebookPage(category,params){
    const config=notebookTypes[category];
    main.innerHTML=pageHeading(config.title,config.description);
    const toolbar=el('div','notebook-toolbar');
    const search=el('input');search.type='search';search.placeholder='Search titles, details, or notes...';search.setAttribute('aria-label','Search saved items');
    const filter=el('select');filter.setAttribute('aria-label','Filter saved items by status');
    for(const text of ['All statuses',...config.statuses]){const option=el('option','',text);option.value=text==='All statuses'?'':text;filter.append(option);}
    const typeFilter=el('select');typeFilter.setAttribute('aria-label','Filter saved items by type');
    for(const text of ['All types',...config.types]){const option=el('option','',text);option.value=text==='All types'?'':text;typeFilter.append(option);}
    const add=el('a','primary-button','+ Add item');add.href=url(category,{new:'1'});
    const exportButton=el('button','notebook-secondary','Export notes');exportButton.type='button';
    exportButton.onclick=()=>{const blob=new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),items:notebookItems()},null,2)],{type:'application/json'});const blobURL=URL.createObjectURL(blob);const link=el('a');link.href=blobURL;link.download='recall-personal-notes.json';link.click();setTimeout(()=>URL.revokeObjectURL(blobURL),1000);};
    toolbar.append(search,typeFilter,filter,exportButton,add);main.append(toolbar,el('p','notebook-storage-note','Saved in this browser. Export your notes to keep a backup.'));
    const layout=el('div','notebook-layout'),listPane=el('section','notebook-list-pane'),listTitle=el('h2','', 'Your saved items'),count=el('p','notebook-list-count'),list=el('div','notebook-list'),editor=el('section','notebook-editor');
    listPane.setAttribute('aria-label','Saved items');listPane.append(listTitle,count,list);layout.append(listPane,editor);main.append(layout);
    let activeId=null;
    function drawList(){
      const terms=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean),items=notebookItems(category).filter(item=>(!filter.value||(item.status||config.statuses[0])===filter.value)&&(!typeFilter.value||(item.type||config.types[0])===typeFilter.value)&&terms.every(term=>[item.title,item.content,item.notes,item.source,item.type].join(' ').toLowerCase().includes(term)));
      count.textContent=`${items.length} ${items.length===1?'item':'items'}`;list.replaceChildren();
      if(!items.length)list.append(el('p','notebook-list-empty',notebookItems(category).length?'No items match your search.':'Nothing saved yet. Add a link, question, or idea and make it your own.'));
      for(const item of items){const a=el('a','notebook-list-item');a.href=url(category,{item:item.id,...(category==='resources'?{edit:'1'}:{})});if(item.id===activeId)a.setAttribute('aria-current','true');a.innerHTML=`<small>${esc(item.source||item.type||'Personal note')}</small><strong>${esc(item.title)}</strong><span>${esc(item.status||config.statuses[0])}${item.notes?' · Has notes':''}</span>`;list.append(a);}
    }
    function edit(item,isNew=false){
      activeId=isNew?null:item.id;drawList();editor.replaceChildren();
      const draftId=category+':'+(activeId||'new');
      const storedDraft=notebookDrafts[draftId]||notebookDrafts[category],draftMatches=storedDraft&&storedDraft.itemId===(activeId||'new');
      const value=draftMatches?{...item,...storedDraft.values}:item;
      const form=el('form','notebook-form');form.innerHTML=`<div class="notebook-editor-heading"><div><p class="workspace-eyebrow">${isNew?'CAPTURE SOMETHING NEW':'YOUR PERSONAL COLLECTION'}</p><h2>${isNew?'Add an item':'Edit item'}</h2></div><span class="draft-state" role="status">${draftMatches?'Draft restored':''}</span></div><div class="notebook-edit-columns"><div class="notebook-detail-fields"></div><div class="personal-note-panel"><h3>My notes</h3><p>Your takeaways, thoughts, or what you want to do next.</p></div></div>`;
      const fields=form.querySelector('.notebook-detail-fields'),notePanel=form.querySelector('.personal-note-panel'),controls={};
      function field(key,label,tag='input',options){
        const wrap=el('label','notebook-field',label),input=el(tag);input.name=key;input.id='notebook-'+key;input.setAttribute('aria-label',label);
        if(tag==='select')for(const text of options){const o=el('option','',text);o.value=text;input.append(o);}
        input.value=typeof value[key]==='string'?value[key]:(options?.[0]||'');controls[key]=input;wrap.append(input);(key==='notes'?notePanel:fields).append(wrap);return input;
      }
      const title=field('title','Title');title.required=true;title.maxLength=200;title.placeholder=config.example;
      const source=field('source','Source / company (optional)');source.placeholder=category==='interviews'?'Company, role, or person who shared it':'X, Instagram, LinkedIn, or a website';source.maxLength=200;
      const link=field('url','Source link (optional)');link.type='url';link.placeholder='https://...';link.addEventListener('input',()=>link.setCustomValidity(''));
      field('type','Type','select',config.types);field('status','Status','select',config.statuses);
      const content=field('content',config.detail,'textarea');content.rows=6;content.placeholder=category==='interviews'?'Paste the question, describe the interview rounds, or capture someone’s experience...':'Capture the idea, context, or what you want to do...';
      const personal=field('notes','Personal notes','textarea');personal.rows=15;personal.placeholder='Write your own notes here...';
      if(Array.isArray(item.resourceTable)&&item.resourceTable.length){
        form.classList.add('has-resource-table');
        const tableSection=el('section','shared-resource-section');tableSection.setAttribute('aria-label','Resources shared in the post');
        tableSection.innerHTML='<h3>Resources shared by Shirin</h3><div class="shared-resource-table-wrap"><table class="shared-resource-table"><caption>Interview practice topics and the resource links shared in the post</caption><thead><tr><th scope="col">Main info</th><th scope="col">Link</th></tr></thead><tbody></tbody></table></div>';
        for(const resource of item.resourceTable){if(!resource||typeof resource.info!=='string'||!externalURL(resource.url))continue;const row=el('tr'),info=el('td'),linkCell=el('td');info.append(el('small','',resource.group||''),el('span','',resource.info));const a=el('a','',new URL(resource.url).host+new URL(resource.url).pathname+' ↗');a.href=externalURL(resource.url);a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','Open resource: '+resource.info);linkCell.append(a);row.append(info,linkCell);tableSection.querySelector('tbody').append(row);}
        const foldout=el('details','resource-item-details'),summary=el('summary','','Edit item details');foldout.append(summary);
        while(fields.firstChild)foldout.append(fields.firstChild);fields.append(tableSection,foldout);
      }
      const actions=el('div','notebook-form-actions'),submit=el('button','primary-button','Save item');submit.type='submit';
      const cancel=el('a','notebook-secondary','Back to overview');cancel.href=url('overview');actions.append(submit,cancel);
      if(!isNew){const remove=el('button','notebook-delete','Delete item');remove.type='button';remove.onclick=()=>{
        const removed=notebookEntries[item.id];notebookEntries={...load(notebookKey,notebookEntries)};delete notebookEntries[item.id];save(notebookKey,notebookEntries);notebookDrafts={...load(draftKey,notebookDrafts)};delete notebookDrafts[draftId];delete notebookDrafts[category];save(draftKey,notebookDrafts);
        editor.replaceChildren();activeId=null;drawList();const notice=el('div','notebook-deleted','Item deleted. '),undo=el('button','notebook-secondary','Undo');undo.type='button';undo.onclick=()=>{if(removed){notebookEntries={...load(notebookKey,notebookEntries),[removed.id]:removed};save(notebookKey,notebookEntries);edit(removed);}};notice.append(undo);editor.append(notice);announce.textContent='Item deleted. Undo is available.';
      };actions.append(remove);}
      form.append(actions);editor.append(form);
      const draftState=form.querySelector('.draft-state');
      form.addEventListener('input',()=>{const values=Object.fromEntries(Object.entries(controls).map(([key,input])=>[key,input.value]));notebookDrafts={...load(draftKey,notebookDrafts),[draftId]:{itemId:activeId||'new',values}};try{localStorage.setItem(draftKey,JSON.stringify(notebookDrafts));draftState.textContent='Draft saved';}catch{draftState.textContent='Draft kept for this visit';}});
      form.onsubmit=event=>{
        event.preventDefault();title.value=title.value.trim();if(!title.value){title.setCustomValidity('Give this item a title.');title.reportValidity();return;}title.setCustomValidity('');
        if(link.value&&!externalURL(link.value)){link.setCustomValidity('Use an http:// or https:// link.');link.reportValidity();return;}
        const now=new Date().toISOString(),id=item.id||((typeof crypto.randomUUID==='function')?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));
        const entry={id,category,createdAt:item.createdAt||now,updatedAt:now,...Object.fromEntries(Object.entries(controls).map(([key,input])=>[key,input.value]))};
        if(Array.isArray(item.resourceTable))entry.resourceTable=item.resourceTable;
        if(entry.url)entry.url=externalURL(entry.url);
        notebookEntries={...load(notebookKey,notebookEntries),[id]:entry};let persisted=true;try{localStorage.setItem(notebookKey,JSON.stringify(notebookEntries));}catch{persisted=false;}
        notebookDrafts={...load(draftKey,notebookDrafts)};delete notebookDrafts[draftId];delete notebookDrafts[category];save(draftKey,notebookDrafts);history.replaceState({},'',url(category,{item:id,...(category==='resources'?{edit:'1'}:{})}));edit(entry);editor.querySelector('.draft-state').textContent=persisted?'Saved':'Saved for this visit · browser storage unavailable';announce.textContent=persisted?'Item and personal notes saved.':'Item saved for this visit. Browser storage is unavailable.';
      };
      title.addEventListener('input',()=>title.setCustomValidity(''));
      if(!isNew&&externalURL(value.url)){const open=el('a','notebook-source-link','Open source ↗');open.href=externalURL(value.url);open.target='_blank';open.rel='noopener noreferrer';form.querySelector('.notebook-editor-heading').append(open);}
    }
    const items=notebookItems(category),requested=items.find(item=>item.id===params.get('item'));
    if(params.has('new'))edit({},true);else if(requested)edit(requested);else if(notebookDrafts[category+':new']||notebookDrafts[category]?.itemId==='new')edit({},true);else if(items.length)edit(items[0]);else edit({},true);
    search.oninput=drawList;filter.onchange=drawList;typeFilter.onchange=drawList;
  }
  function resourcesPage(params){
    const config=notebookTypes.resources,items=notebookItems('resources'),selected=items.find(item=>item.id===params.get('item'))||(items.length===1?items[0]:null);
    main.classList.add('resources-table-page');
    const inList=selected&&items.length>1;const back=el('a','resources-back',inList?'← All saved resources':'← Back to overview');back.href=url(inList?'resources':'overview');main.append(back);
    const heading=el('div','resources-page-heading');heading.innerHTML=pageHeading(selected?selected.title:'Saved Resources',selected?[selected.source,selected.type,selected.status].filter(Boolean).join(' · '):'Articles, videos, and topics you saved to explore later.');
    const actions=el('div','resources-page-actions');const add=el('a','primary-button','+ Add resource');add.href=url('resources',{new:'1'});actions.append(add);
    if(selected){const edit=el('a','notebook-secondary','Edit item');edit.href=url('resources',{item:selected.id,edit:'1'});actions.append(edit);const notes=el('button','notebook-secondary','My notes');notes.type='button';notes.setAttribute('aria-expanded','false');notes.setAttribute('aria-controls','resource-personal-notes');notes.onclick=()=>{const panel=document.getElementById('resource-personal-notes');panel.hidden=!panel.hidden;notes.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden)panel.querySelector('textarea').focus();};actions.append(notes);}
    if(!selected&&items.length){const manage=el('a','notebook-secondary','Manage items');manage.href=url('resources',{edit:'1'});actions.append(manage);}
    heading.append(actions);main.append(heading);
    const entries=(selected?[selected]:items).flatMap(item=>Array.isArray(item.resourceTable)&&item.resourceTable.length?item.resourceTable.filter(row=>row&&typeof row.info==='string').map(row=>({...row,item})): [{group:item.source||item.type||'Saved resource',info:item.title,url:item.url,item}]);
    const toolbar=el('div','resources-toolbar');
    const search=el('input','resources-table-search');search.type='search';search.placeholder='Search resources or topics...';search.setAttribute('aria-label','Search resource table');
    toolbar.append(search);
    const makeSelect=(label,allLabel,values)=>{const s=el('select','resources-filter');s.setAttribute('aria-label',label);const all=el('option','',allLabel);all.value='';s.append(all);for(const v of values){const o=el('option','',v);o.value=v;s.append(o);}return s;};
    const typeValues=[...new Set([...config.types,...items.map(i=>i.type).filter(Boolean)])];
    const typeFilter=selected?null:makeSelect('Filter resources by type','All types',typeValues);
    const statusFilter=selected?null:makeSelect('Filter resources by status','All statuses',config.statuses);
    const groupValues=[...new Set(entries.map(r=>r.group).filter(Boolean))];
    const groupFilter=groupValues.length>1?makeSelect('Filter resources by topic or source',selected?'All topics':'All sources & topics',groupValues):null;
    if(typeFilter)toolbar.append(typeFilter);
    if(statusFilter)toolbar.append(statusFilter);
    if(groupFilter)toolbar.append(groupFilter);
    const clearBtn=el('button','notebook-secondary resources-filter-clear','Clear');clearBtn.type='button';clearBtn.hidden=true;
    toolbar.append(clearBtn);
    const detailOnly=selected&&!(Array.isArray(selected.resourceTable)&&selected.resourceTable.length);
    toolbar.hidden=!!detailOnly;main.append(toolbar);
    if(selected&&externalURL(selected.url)){const source=el('a','resources-original-source','Open original post / source ↗');source.href=externalURL(selected.url);source.target='_blank';source.rel='noopener noreferrer';main.append(source);}
    if(selected&&selected.content)main.append(el('div','resource-detail-content',selected.content));
    const wrap=el('div','resources-simple-table-wrap resources-list-wrap');wrap.hidden=!!detailOnly;wrap.innerHTML='<table class="resources-simple-table"><caption class="sr-only">Saved resources with main information and original links</caption><thead><tr><th scope="col">Resource</th><th scope="col">Link</th></tr></thead><tbody></tbody></table>';main.append(wrap);const count=el('p','resources-table-count');count.setAttribute('role','status');count.hidden=!!detailOnly;main.append(count);
    const draw=()=>{
      const terms=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const tVal=typeFilter?typeFilter.value:'',sVal=statusFilter?statusFilter.value:'',gVal=groupFilter?groupFilter.value:'';
      clearBtn.hidden=!(terms.length||tVal||sVal||gVal);
      const found=entries.filter(row=>(!tVal||(row.item.type||config.types[0])===tVal)&&(!sVal||(row.item.status||config.statuses[0])===sVal)&&(!gVal||row.group===gVal)&&terms.every(term=>[row.info,row.group,row.item.title,row.item.type,row.item.status,row.url].join(' ').toLowerCase().includes(term)));
      const body=wrap.querySelector('tbody');body.replaceChildren();
      for(const resource of found){const row=el('tr'),info=el('td'),linkCell=el('td');info.append(el('small','',resource.group||''),el('p','',resource.info));if(!Array.isArray(resource.item.resourceTable)){const view=el('a','resource-view-notes','View details & notes');view.href=url('resources',{item:resource.item.id});info.append(view);}if(externalURL(resource.url)){const a=el('a','resource-table-link',new URL(resource.url).hostname.replace(/^www\./,'')+' ↗');a.title=resource.url;a.href=externalURL(resource.url);a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','Open resource: '+resource.info);linkCell.append(a);}else linkCell.append(el('span','resources-no-link','No source link added'));row.append(info,linkCell);body.append(row);}
      if(!found.length){const row=el('tr'),cell=el('td','resources-empty',items.length?'No resources match your filters.':'No resources yet. Add your first resource to keep it here.');cell.colSpan=2;row.append(cell);body.append(row);}count.textContent=`${found.length} ${found.length===1?'resource':'resources'}`;
    };
    search.oninput=draw;
    if(typeFilter)typeFilter.onchange=draw;
    if(statusFilter)statusFilter.onchange=draw;
    if(groupFilter)groupFilter.onchange=draw;
    clearBtn.onclick=()=>{search.value='';if(typeFilter)typeFilter.value='';if(statusFilter)statusFilter.value='';if(groupFilter)groupFilter.value='';draw();};
    draw();
    if(selected){const panel=el('form','resource-personal-notes');panel.id='resource-personal-notes';panel.hidden=true;const label=el('label','','My notes'),textarea=el('textarea');textarea.id='resource-notes-text';textarea.rows=6;textarea.value=selected.notes||'';label.htmlFor=textarea.id;const saveButton=el('button','primary-button','Save notes');saveButton.type='submit';const state=el('p','resources-note-state');state.setAttribute('role','status');panel.append(label,textarea,saveButton,state);panel.onsubmit=e=>{e.preventDefault();notebookEntries={...load(notebookKey,notebookEntries)};const existing=notebookEntries[selected.id];if(!existing){state.textContent='This resource was deleted. Return to Saved Resources to choose another.';return;}notebookEntries[selected.id]={...existing,notes:textarea.value,updatedAt:new Date().toISOString()};try{localStorage.setItem(notebookKey,JSON.stringify(notebookEntries));state.textContent='Notes saved.';}catch{state.textContent='Notes kept for this visit. Browser storage is unavailable.';}};main.append(panel);}
  }
  function uxPage(){
    const config=notebookTypes.ux,items=notebookItems('ux');
    const back=el('a','resources-back','← Back to overview');back.href=url('overview');main.append(back);
    const heading=el('div','resources-page-heading');heading.innerHTML=pageHeading('19 UX & Motion Principles','Micro-interactions, motion design, interaction laws, and behavioural psychology for building intuitive products.');
    const actions=el('div','resources-page-actions');const add=el('a','primary-button','+ Add principle');add.href=url('ux',{new:'1'});const manage=el('a','notebook-secondary','Manage & notes');manage.href=url('ux',{edit:'1'});actions.append(add,manage);heading.append(actions);main.append(heading);
    const toolbar=el('div','resources-toolbar');
    const search=el('input','resources-table-search');search.type='search';search.placeholder='Search principles, examples, or laws...';search.setAttribute('aria-label','Search UX principles');
    const makeSelect=(label,allLabel,values)=>{const s=el('select','resources-filter');s.setAttribute('aria-label',label);const all=el('option','',allLabel);all.value='';s.append(all);for(const v of values){const o=el('option','',v);o.value=v;s.append(o);}return s;};
    const typeFilter=makeSelect('Filter by category','All categories',config.types);
    const statusFilter=makeSelect('Filter by status','All statuses',config.statuses);
    const clearBtn=el('button','notebook-secondary resources-filter-clear','Clear');clearBtn.type='button';clearBtn.hidden=true;
    toolbar.append(search,typeFilter,statusFilter,clearBtn);main.append(toolbar);
    const count=el('p','resources-table-count');count.setAttribute('role','status');main.append(count);
    const grid=el('div','ux-principles-grid');main.append(grid);
    const draw=()=>{
      const terms=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean),tVal=typeFilter.value,sVal=statusFilter.value;
      clearBtn.hidden=!(terms.length||tVal||sVal);
      const found=items.filter(item=>(!tVal||(item.type||config.types[0])===tVal)&&(!sVal||(item.status||config.statuses[0])===sVal)&&terms.every(t=>[item.title,item.content,item.notes,item.type,item.status].join(' ').toLowerCase().includes(t)));
      grid.replaceChildren();
      for(const item of found){
        const [desc,ex]=String(item.content||'').split(/\n\nExample:\s*/);
        const card=el('article','ux-principle-card');
        card.innerHTML=`<div class="ux-card-top"><span class="ux-card-cat">${esc(item.type||item.source||'Principle')}</span><span class="notebook-status">${esc(item.status||config.statuses[0])}</span></div><h3>${esc(item.title)}</h3><p>${esc(desc||'')}</p>${ex?`<p class="ux-card-example"><strong>Example:</strong> ${esc(ex)}</p>`:''}<div class="ux-card-footer"><a href="${url('ux',{item:item.id,edit:'1'})}">Edit / notes ↗</a></div>`;
        grid.append(card);
      }
      if(!found.length)grid.append(el('p','empty-state','No UX principles match your filters.'));
      count.textContent=`${found.length} ${found.length===1?'principle':'principles'}`;
    };
    search.oninput=draw;typeFilter.onchange=draw;statusFilter.onchange=draw;
    clearBtn.onclick=()=>{search.value='';typeFilter.value='';statusFilter.value='';draw();};draw();
    const ref=el('section','ux-reference-section');
    ref.innerHTML=`<h2>How These Principles Fit Into Product Development</h2><div class="resources-simple-table-wrap"><table class="resources-simple-table"><thead><tr><th scope="col">Product area</th><th scope="col">Principles to apply</th></tr></thead><tbody><tr><td><p>Visual experience</p></td><td>Exaggeration, Solid drawing, Von Restorff Effect</td></tr><tr><td><p>Interaction design</p></td><td>Fitts’s Law, Hick’s Law, Origin awareness</td></tr><tr><td><p>Motion design</p></td><td>Staggering, Squash and stretch, Arcs, Timing, Follow-through</td></tr><tr><td><p>User experience</p></td><td>Anticipation, Interruptible motion, Frequency of use, Peak-end rule</td></tr></tbody></table></div><h2>Practical Example: SaaS Dashboard (ATS / CRM)</h2><ul class="ux-saas-list"><li><strong>Candidate creation:</strong> Button compresses on click (Squash and stretch).</li><li><strong>Candidate profile:</strong> Profile expands from the selected candidate (Origin awareness).</li><li><strong>Dashboard loading:</strong> Cards appear sequentially (Staggering).</li><li><strong>Navigation:</strong> Frequently used modules are easier to access (Frequency of use).</li><li><strong>Candidate actions:</strong> Primary actions are large and accessible (Fitts’s Law).</li><li><strong>Pipeline management:</strong> Too many options are grouped into categories (Hick’s Law).</li><li><strong>Successful placement:</strong> A satisfying completion animation reinforces success (Peak-end rule).</li></ul>`;
    main.append(ref);
  }
  function roadmap(params){
    if(params.has('phase')){phasePage(params);return;}
    main.innerHTML=pageHeading('AI Engineering Roadmap','Your complete learning path, from first principles to production. Explore one phase at a time.')+`<p class="roadmap-meta">${data.phases.length-1} phases + Capstone <span>·</span> ${sheets.length} learning sheets <span>·</span> ${questions.length} questions</p>`;
    const list=el('div','full-roadmap');for(const p of data.phases)list.append(roadmapRow(p));main.append(list);
    const source=el('a','roadmap-source','Roadmap source · Ultimate AI Engineer Roadmap 2026 ↗');source.href=data.source;source.target='_blank';source.rel='noopener noreferrer';main.append(source);
  }
  function collection(view){
    const titles={questions:['Question Bank','Every question, in one place. Find a concept and keep learning.'],revision:['Revision','A little recall goes a long way. Revisit questions you haven’t reviewed.'],bookmarks:['Bookmarks','Your saved questions, ready whenever you need them.']};
    main.innerHTML=pageHeading(...titles[view]);
    const filters=el('form','collection-filters');filters.onsubmit=e=>e.preventDefault();
    const text=el('input');text.type='search';text.placeholder='Search these questions...';text.setAttribute('aria-label','Search these questions');
    const select=(label,options)=>{const wrap=el('label','filter-field',label),s=el('select');s.setAttribute('aria-label',label);for(const [value,title]of options){const o=el('option','',title);o.value=value;s.append(o);}wrap.append(s);filters.append(wrap);return s;};
    filters.append(text);
    const phase=select('Phase',[['','All phases'],...data.phases.filter(p=>questions.some(q=>q.phase===p.id)).map(p=>[p.id,phaseName(p)+' · '+p.title])]);
    const chapter=select('Chapter',[['','All chapters']]);const topic=select('Topic',[['','All topics']]);
    const review=select('Review state',[['','All questions'],['todo','Not reviewed'],['done','Reviewed']]);if(view==='revision')review.closest('label').hidden=true;
    let quickBookmarkedOnly=false;
    const metaBar=el('div','collection-meta-bar');
    const count=el('p','collection-count');count.setAttribute('role','status');
    const quickTabs=el('div','collection-quick-tabs');
    if(view!=='bookmarks'){
      const allBtn=el('button','','All');allBtn.type='button';allBtn.setAttribute('aria-pressed','true');
      const bmBtn=el('button','','Bookmarked only');bmBtn.type='button';bmBtn.setAttribute('aria-pressed','false');
      allBtn.onclick=()=>{quickBookmarkedOnly=false;allBtn.setAttribute('aria-pressed','true');bmBtn.setAttribute('aria-pressed','false');page=1;draw();};
      bmBtn.onclick=()=>{quickBookmarkedOnly=true;bmBtn.setAttribute('aria-pressed','true');allBtn.setAttribute('aria-pressed','false');page=1;draw();};
      quickTabs.append(allBtn,bmBtn);
    }
    metaBar.append(count,quickTabs);
    const list=el('div','question-list');
    const pager=el('nav','pagination-bar');pager.setAttribute('aria-label','Question pagination');
    let pageSize=20;try{const s=Number(localStorage.getItem('recall.page-size.v1'));if([10,20,50].includes(s))pageSize=s;}catch{}
    let page=1;
    const options=(select,values,label)=>{select.replaceChildren();for(const [v,title]of [['',label],...values]){const o=el('option','',title);o.value=v;select.append(o);}};
    function drawPager(total,totalPages){
      pager.replaceChildren();
      if(!total){pager.hidden=true;return;}
      pager.hidden=false;
      const start=(page-1)*pageSize+1,end=Math.min(total,page*pageSize);
      const info=el('div','pagination-info');
      const range=el('span','',`Showing ${start}–${end} of ${total}`);
      const sizeSel=el('select');sizeSel.setAttribute('aria-label','Questions per page');
      for(const n of [10,20,50]){const o=el('option','',`${n} / page`);o.value=String(n);if(n===pageSize)o.selected=true;sizeSel.append(o);}
      sizeSel.onchange=()=>{pageSize=Number(sizeSel.value);try{localStorage.setItem('recall.page-size.v1',String(pageSize));}catch{}page=1;draw();};
      info.append(range,sizeSel);
      const ctrls=el('div','pagination-controls');
      const mkBtn=(label,target,disabled,current=false)=>{const b=el('button','',label);b.type='button';b.disabled=disabled;if(current)b.setAttribute('aria-current','page');b.onclick=()=>{page=target;draw();window.scrollTo({top:0,behavior:'smooth'});};return b;};
      ctrls.append(mkBtn('First',1,page<=1),mkBtn('Prev',Math.max(1,page-1),page<=1));
      const nums=[];
      for(let i=1;i<=totalPages;i++){if(i===1||i===totalPages||Math.abs(i-page)<=1)nums.push(i);else if(nums.at(-1)!=='…')nums.push('…');}
      for(const n of nums){if(n==='…')ctrls.append(el('span','','…'));else ctrls.append(mkBtn(String(n),n,false,n===page));}
      ctrls.append(mkBtn('Next',Math.min(totalPages,page+1),page>=totalPages),mkBtn('Last',totalPages,page>=totalPages));
      const jump=el('div','pagination-jump');
      const jInput=el('input');jInput.type='number';jInput.min='1';jInput.max=String(totalPages);jInput.value=String(page);jInput.setAttribute('aria-label','Jump to page');
      jInput.onchange=()=>{const v=Math.max(1,Math.min(totalPages,Number(jInput.value)||1));page=v;draw();window.scrollTo({top:0,behavior:'smooth'});};
      jump.append(el('span','','Page'),jInput,el('span','',`of ${totalPages}`));
      pager.append(info,ctrls,jump);
    }
    function draw(){
      const terms=text.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      const found=questions.filter(q=>(view!=='revision'||reviewed[q.key]!==true)&&(view!=='bookmarks'||bookmarks[q.key])&&(!quickBookmarkedOnly||bookmarks[q.key])&&(!phase.value||String(q.phase)===phase.value)&&(!chapter.value||q.chapterId===chapter.value)&&(!topic.value||`${q.chapterId}:${q.sourceTopic}`===topic.value)&&(!review.value||(review.value==='done')===(reviewed[q.key]===true))&&terms.every(t=>(q.text+' '+q.sourceTopic).toLowerCase().includes(t)));
      const totalPages=Math.max(1,Math.ceil(found.length/pageSize));
      if(page>totalPages)page=totalPages;
      const slice=found.slice((page-1)*pageSize,page*pageSize);
      count.textContent=`${found.length} ${view==='revision'?'questions to review':'questions'}`;list.replaceChildren();
      if(!found.length){
        if(view==='revision'&&!questions.some(q=>reviewed[q.key]!==true)){
          const doneCard=el('div','revision-complete-card');
          doneCard.innerHTML=`<strong>You’re all caught up!</strong><p>Every question across the roadmap has been reviewed. Keep your streak going or explore new topics.</p><a class="primary-button" href="${url('overview')}">Back to Overview</a>`;
          list.append(doneCard);
        }else{
          list.append(el('p','empty-state',view==='bookmarks'?'No saved questions match. Bookmark a question while reading to keep it here.':'No questions match your filters. Try a broader search.'));
        }
      }
      for(const q of slice){
        const card=el('article','question-result');const link=el('a');link.href=questionURL(q);link.innerHTML=`<small>Phase ${q.phase} <span>·</span> ${esc(q.chapterId+' '+sheets.find(s=>s.id===q.chapterId).title)} <span>·</span> ${esc(q.sourceTopic)}</small><h2>${esc(q.text)}</h2>`;
        const controls=el('div','question-result-actions');const r=el('button','',reviewed[q.key]?'Reviewed':'Mark as reviewed');r.type='button';r.setAttribute('aria-pressed',String(reviewed[q.key]===true));r.onclick=()=>{const nowDone=!reviewed[q.key];if(reviewed[q.key])delete reviewed[q.key];else reviewed[q.key]=true;save('recall.reviewed.v1',reviewed);draw();if(nowDone)arcBurst(r,'✓');showToast(reviewed[q.key]?'Question marked as reviewed ✓':'Marked as not reviewed');};
        const b=el('button','',bookmarks[q.key]?'Remove bookmark':'Bookmark');b.type='button';b.setAttribute('aria-pressed',String(Boolean(bookmarks[q.key])));b.onclick=()=>{const nowBm=!bookmarks[q.key];if(bookmarks[q.key])delete bookmarks[q.key];else bookmarks[q.key]=true;save('recall.bookmarks.v1',bookmarks);syncBadges(true);draw();if(nowBm)arcBurst(b,'★');showToast(bookmarks[q.key]?'Question bookmarked ★':'Bookmark removed');};controls.append(r,b);card.append(link,controls);list.append(card);
      }
      drawPager(found.length,totalPages);
    }
    chapter.onchange=()=>{
      const qs=questions.filter(q=>(!chapter.value||q.chapterId===chapter.value)&&(!phase.value||String(q.phase)===phase.value));
      const groups=new Map(qs.map(q=>[`${q.chapterId}:${q.sourceTopic}`,q.sourceTopic]));
      options(topic,[...groups],'All topics');
      page=1;draw();
    };
    phase.onchange=()=>{
      options(chapter,sheets.filter(s=>!phase.value||String(s.phase)===phase.value).map(s=>[s.id,s.id+' '+s.title]),'All chapters');
      chapter.onchange();
    };
    phase.onchange();
    for(const control of [text,topic,review])control.addEventListener('input',()=>{page=1;draw();});main.append(filters,metaBar,list,pager);draw();
  }
  function projectPage(params){
    main.innerHTML=pageHeading('Build what you learn.','Practical projects from the roadmap. Start small, then work toward your production AI system.');
    for(const p of data.phases){if(!p.projects.length&&p.id!=='capstone')continue;
      const section=el('section','project-phase');section.innerHTML=`<h2>${esc(phaseName(p)+' — '+p.title)}</h2>`;
      const grid=el('div','project-grid');
      const items=p.id==='capstone'?[{id:'capstone',difficulty:'Capstone',title:p.chapters[0].title,lines:p.chapters[0].lines.concat(p.chapters[0].topics.flatMap(t=>[t.title,...t.lines]))}]:p.projects;
      for(const project of items){const card=el('article','project-card');card.id='project-'+project.id;
        card.innerHTML=`<span class="difficulty ${project.difficulty.toLowerCase()}">${esc(project.difficulty)}</span><h3>${esc(project.title)}</h3>`;
        const description=el('div','project-description');for(const line of project.lines.filter(l=>l.trim()&&l!=='---'))description.append(el('p','',line.replace(/^- /,'').replace(/\*\*/g,'').replace(/`/g,'')));card.append(description);
        const label=el('label','project-status','Project status');const s=el('select');s.setAttribute('aria-label','Status for '+project.title);for(const [v,t]of [['todo','Not started'],['active','In progress'],['done','Completed']]){const o=el('option','',t);o.value=v;s.append(o);}s.value=projects[project.id]||'todo';s.onchange=()=>{projects[project.id]=s.value;save('recall.projects.v1',projects);announce.textContent=project.title+': '+s.selectedOptions[0].textContent;};label.append(s);card.append(label);grid.append(card);
      }section.append(grid);main.append(section);
    }if(params.get('project'))document.getElementById('project-'+params.get('project'))?.scrollIntoView({block:'center'});
  }
  function checklistPage(){
    main.classList.add('checklist-page');
    const secs=checklistSections();
    const head=el('div','page-head');
    head.innerHTML='<div><h1>AI Engineer Checklist</h1><p>Track your progress across 9 core engineering pillars and concepts.</p></div>';
    const actions=el('div','head-actions');
    const expandAllBtn=el('button','outline-button','Expand all');expandAllBtn.type='button';
    const collapseAllBtn=el('button','outline-button','Collapse all');collapseAllBtn.type='button';
    const resetBtn=el('button','outline-button checklist-reset-btn','Reset all');resetBtn.type='button';
    actions.append(expandAllBtn,collapseAllBtn,resetBtn);
    head.append(actions);
    main.append(head);

    if(!secs.length){
      main.append(el('p','empty-state','Checklist data could not be loaded.'));
      return;
    }

    const summaryCard=el('section','checklist-summary');
    const summaryTop=el('div','checklist-summary-top');
    const summaryLabel=el('strong','checklist-summary-label','');
    const summaryPct=el('span','checklist-summary-pct','');
    summaryTop.append(summaryLabel,summaryPct);
    const barTrack=el('div','checklist-bar-track');
    const barFill=el('div','checklist-bar-fill');
    barTrack.append(barFill);
    summaryCard.append(summaryTop,barTrack);
    main.append(summaryCard);

    const controls=el('div','checklist-controls');
    const searchBox=el('input','checklist-search');
    searchBox.type='search';
    searchBox.placeholder='Filter concepts (e.g. FastAPI, LoRA, MCP)...';
    searchBox.setAttribute('aria-label','Filter checklist concepts');
    const statusGroup=el('div','checklist-status-filter');
    statusGroup.setAttribute('role','group');
    statusGroup.setAttribute('aria-label','Filter by completion status');
    let statusFilter='all';
    const statusButtons=[['all','All'],['todo','Remaining'],['done','Completed']].map(([val,label])=>{
      const btn=el('button','checklist-filter-btn',label);
      btn.type='button';
      btn.setAttribute('aria-pressed',String(val===statusFilter));
      btn.onclick=()=>{
        statusFilter=val;
        statusButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
        applyFilter();
      };
      statusGroup.append(btn);
      return btn;
    });
    const visibleCount=el('span','checklist-visible-count','');
    controls.append(searchBox,statusGroup,visibleCount);
    main.append(controls);

    const container=el('div','checklist-sections');
    const empty=el('p','empty-state','No matching concepts. Try another keyword or filter.');
    empty.hidden=true;
    const panel=el('dialog','topic-panel');
    panel.setAttribute('aria-labelledby','topic-panel-title');
    const header=el('header','topic-panel-header');
    const heading=el('div');
    const sectionName=el('p');
    const topicName=el('h2');
    topicName.id='topic-panel-title';
    heading.append(sectionName,topicName);
    const close=el('button','topic-panel-close','\u00d7');
    close.type='button';
    close.setAttribute('aria-label','Close topic');
    close.onclick=()=>panel.close();
    panel.onclick=e=>{
      if(e.target===panel && e.clientX<panel.getBoundingClientRect().left)panel.close();
    };
    const panelActions=el('div','topic-panel-actions');
    const resizePanel=el('button','topic-panel-expand');
    resizePanel.type='button';
    const setPanelExpanded=expanded=>{
      panel.classList.toggle('is-expanded',expanded);
      resizePanel.title=expanded?'Restore sidebar':'Expand sidebar';
      resizePanel.setAttribute('aria-label',resizePanel.title);
      const path=expanded?'M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6':'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6';
      resizePanel.innerHTML=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
    };
    resizePanel.onclick=()=>setPanelExpanded(!panel.classList.contains('is-expanded'));
    close.title='Close topic';
    panelActions.append(resizePanel,close);
    header.append(heading,panelActions);
    panel.append(header,el('div','topic-panel-answer'));
    main.append(container,empty,panel);

    const groupEntries=[];
    const syncSummary=()=>{
      const {done,total}=checklistTotals();
      const pct=total?Math.round((done/total)*100):0;
      summaryLabel.textContent=`${done} of ${total} concepts completed`;
      summaryPct.textContent=`${pct}%`;
      barFill.style.width=`${pct}%`;
      for(const g of groupEntries){
        const gDone=g.items.filter(it=>checklistDone[it.key]===true).length;
        const gTotal=g.items.length;
        const gPct=gTotal?Math.round((gDone/gTotal)*100):0;
        g.badge.textContent=`${gDone}/${gTotal}`;
        g.fill.style.width=`${gPct}%`;
        g.details.classList.toggle('is-complete',gDone===gTotal&&gTotal>0);
      }
      syncBadges(false);
    };

    secs.forEach((sec,secIdx)=>{
      const details=el('details','checklist-group');
      details.open=true;
      const summary=el('summary','checklist-group-head');
      const left=el('div','checklist-group-title');
      left.innerHTML=`<span class="checklist-num">${String(secIdx+1).padStart(2,'0')}</span><span>${esc(sec.title)}</span>`;
      const right=el('div','checklist-group-meta');
      const gBadge=el('span','checklist-group-badge','');
      const gTrack=el('span','checklist-mini-track');
      const gFill=el('span','checklist-mini-fill');
      gTrack.append(gFill);
      const chev=el('span','chevron');chev.innerHTML=icon('chevron');
      right.append(gBadge,gTrack,chev);
      summary.append(left,right);
      details.append(summary);

      const grid=el('div','checklist-grid');
      const itemEntries=[];
      sec.items.forEach((itemText,itemIdx)=>{
        const key=checklistKey(sec.id,itemText);
        const label=el('div','checklist-item checklist-topic');
        const cb=el('input');
        cb.type='checkbox';
        cb.checked=checklistDone[key]===true;
        label.classList.toggle('is-done',cb.checked);
        const num=el('span','checklist-item-num',`${itemIdx+1}.`);
        const txt=el('span','checklist-item-text',itemText);
        cb.onchange=()=>{
          if(cb.checked)checklistDone[key]=true;
          else delete checklistDone[key];
          label.classList.toggle('is-done',cb.checked);
          save('recall.checklist.v1',checklistDone);
          syncSummary();
          if(statusFilter!=='all')applyFilter();
          announce.textContent=`${itemText} marked ${cb.checked?'completed':'not completed'}.`;
          if(cb.checked)showToast('Concept completed');
        };
        cb.setAttribute('aria-label',itemText);
        const open=el('button','topic-trigger');
        open.type='button';
        open.setAttribute('aria-haspopup','dialog');
        open.append(num,txt);
        open.onclick=()=>{
          sectionName.textContent=sec.title;
          topicName.textContent=itemText;
          setPanelExpanded(false);
          panel.querySelector('.topic-panel-answer').innerHTML=window.RECALL_CHECKLIST_ANSWERS?.[key]||'<p class="cl-empty">Answer coming soon.</p>';
          panel.scrollTop=0;
          panel.showModal();
        };
        label.append(cb,open);
        grid.append(label);
        itemEntries.push({key,label,cb,text:itemText.toLowerCase(),secTitle:sec.title.toLowerCase()});
      });
      details.append(grid);
      if(Array.isArray(sec.readings)&&sec.readings.length){
        const rWrap=el('div','');
        rWrap.style.cssText='padding:12px 16px 16px;border-top:1px solid var(--border);background:var(--background-subtle);display:grid;gap:8px;';
        const rHead=el('strong','','Recommended Reading');
        rHead.style.cssText='font-size:12.5px;text-transform:uppercase;letter-spacing:0.04em;color:var(--muted-foreground);';
        rWrap.append(rHead);
        for(const r of sec.readings){
          const rCard=el('div','');
          rCard.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border-radius:8px;background:var(--card);border:1px solid var(--border);';
          rCard.innerHTML=`<div style="min-width:0;"><strong style="display:block;font-size:13.5px;color:var(--foreground);">${esc(r.title)}</strong><span style="font-size:12.5px;color:var(--muted-foreground);">${esc(r.note)}</span></div><a class="outline-button" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" style="flex-shrink:0;">Read ↗</a>`;
          rWrap.append(rCard);
        }
        details.append(rWrap);
      }
      container.append(details);
      groupEntries.push({details,badge:gBadge,fill:gFill,items:itemEntries});
    });

    const applyFilter=()=>{
      const terms=searchBox.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      let shown=0;
      for(const g of groupEntries){
        let gShown=0;
        for(const it of g.items){
          const isDone=checklistDone[it.key]===true;
          const matchesStatus=statusFilter==='all'||(statusFilter==='done'&&isDone)||(statusFilter==='todo'&&!isDone);
          const matchesSearch=!terms.length||terms.every(t=>it.text.includes(t)||it.secTitle.includes(t));
          const vis=matchesStatus&&matchesSearch;
          it.label.hidden=!vis;
          if(vis){gShown++;shown++;}
        }
        g.details.hidden=gShown===0;
        if(terms.length&&gShown>0)g.details.open=true;
      }
      visibleCount.textContent=`Showing ${shown} concepts`;
      empty.hidden=shown>0;
    };

    searchBox.addEventListener('input',applyFilter);
    expandAllBtn.onclick=()=>groupEntries.forEach(g=>{if(!g.details.hidden)g.details.open=true;});
    collapseAllBtn.onclick=()=>groupEntries.forEach(g=>{if(!g.details.hidden)g.details.open=false;});
    resetBtn.onclick=()=>{
      const {done}=checklistTotals();
      if(!done)return;
      if(!confirm(`Reset all ${done} checked concepts in your checklist?`))return;
      checklistDone={};
      save('recall.checklist.v1',checklistDone);
      for(const g of groupEntries)for(const it of g.items){it.cb.checked=false;it.label.classList.remove('is-done');}
      syncSummary();
      applyFilter();
      showToast('Checklist reset');
    };

    syncSummary();
    applyFilter();
  }
  const defaultJobWebsites=[
    {id:'remotejobsrightnow',name:'Remote Jobs Right Now',url:'https://remotejobsrightnow.com/',tag:'Remote Jobs',description:'Curated remote tech and engineering job listings.'},
    {id:'skillmeet',name:'SkillMeet',url:'https://skillmeet.ai/?tab=jobs',tag:'AI / Tech Jobs',description:'Live tech & AI/ML job openings matched with interview prep.'}
  ];
  const loadJobSites=()=>{
    try{
      const saved=JSON.parse(localStorage.getItem('recall.job-websites.v1'));
      if(Array.isArray(saved)&&saved.length)return saved;
    }catch{}
    return [...defaultJobWebsites];
  };
  let jobSites=loadJobSites();
  function inferencePage(){
    main.classList.add('checklist-page');
    const head=el('div','page-head');
    head.innerHTML='<div><h1>Build an Inference Engine</h1><p><strong>skyzh/tiny-llm</strong> — Build a tiny vLLM + Qwen3 inference &amp; serving engine from scratch (Apple Silicon / MLX).</p></div>';
    const actions=el('div','head-actions');
    const repoLink=el('a','primary-button','GitHub Repo ↗');repoLink.href='https://github.com/skyzh/tiny-llm';repoLink.target='_blank';repoLink.rel='noopener noreferrer';
    const bookLink=el('a','outline-button','Course Book ↗');bookLink.href='https://skyzh.github.io/tiny-llm/';bookLink.target='_blank';bookLink.rel='noopener noreferrer';
    const resetBtn=el('button','outline-button checklist-reset-btn','Reset all');resetBtn.type='button';
    actions.append(repoLink,bookLink,resetBtn);
    head.append(actions);
    main.append(head);

    const summaryCard=el('section','checklist-summary');
    const summaryTop=el('div','checklist-summary-top');
    const summaryLabel=el('strong','checklist-summary-label','');
    const summaryPct=el('span','checklist-summary-pct','');
    summaryTop.append(summaryLabel,summaryPct);
    const barTrack=el('div','checklist-bar-track');
    const barFill=el('div','checklist-bar-fill');
    barTrack.append(barFill);
    summaryCard.append(summaryTop,barTrack);
    main.append(summaryCard);

    const container=el('div','checklist-sections');
    main.append(container);

    const syncSummary=()=>{
      const {done,total}=inferenceTotals();
      const pct=total?Math.round((done/total)*100):0;
      summaryLabel.textContent=`${done} of ${total} milestones completed`;
      summaryPct.textContent=`${pct}%`;
      barFill.style.width=`${pct}%`;
    };

    const groupEntries=[];
    for(const w of inferenceWeeks){
      const group=el('details','checklist-group');
      group.open=true;
      const sum=el('summary','checklist-group-head');
      const countBadge=el('span','checklist-group-count','');
      sum.innerHTML=`<span class="chevron">${icon('chevron')}</span><div><strong>${esc(w.title)}</strong><small style="display:block;color:var(--muted-foreground);font-weight:400;margin-top:2px;">${esc(w.summary)}</small></div>`;
      sum.append(countBadge);
      const grid=el('div','checklist-grid');
      const updateGroupCount=()=>{
        let d=0;for(const it of w.items)if(inferenceDone[inferenceKey(w.id,it)]===true)d++;
        countBadge.textContent=`${d}/${w.items.length}`;
        countBadge.classList.toggle('is-complete',d===w.items.length);
      };
      for(const it of w.items){
        const k=inferenceKey(w.id,it);
        const label=el('label','checklist-item');
        const cb=el('input');cb.type='checkbox';cb.checked=inferenceDone[k]===true;
        label.classList.toggle('is-checked',cb.checked);
        const span=el('span','',it);
        cb.onchange=()=>{
          if(cb.checked)inferenceDone[k]=true;else delete inferenceDone[k];
          label.classList.toggle('is-checked',cb.checked);
          save('recall.inference.v1',inferenceDone);
          updateGroupCount();
          syncSummary();
          syncBadges(true);
        };
        label.append(cb,span);
        grid.append(label);
      }
      updateGroupCount();
      group.append(sum,grid);
      container.append(group);
      groupEntries.push({group,updateGroupCount});
    }

    resetBtn.onclick=()=>{
      if(!Object.keys(inferenceDone).length)return;
      inferenceDone={};
      save('recall.inference.v1',inferenceDone);
      container.querySelectorAll('input[type="checkbox"]').forEach(cb=>{cb.checked=false;cb.closest('.checklist-item')?.classList.remove('is-checked');});
      groupEntries.forEach(g=>g.updateGroupCount());
      syncSummary();
      syncBadges(true);
      showToast('Inference Engine progress reset');
    };

    syncSummary();
  }
  function inferenceMapPage(){
    main.classList.add('checklist-page');
    const head=el('div','page-head');
    head.innerHTML='<div><h1>LLM Inference Engineering — Problem &amp; Solution</h1><p>Core LLM serving optimizations + 53 real-world agent/inference harness failure modes (with examples &amp; fixes; see linked PRs in <code>iii-hq/workers</code>).</p></div>';
    const actions=el('div','head-actions');
    const gistLink=el('a','primary-button','GitHub Gist (iii-hq/workers) ↗');gistLink.href='https://gist.github.com/mfpiccolo/de46eaae0f62bc1513dbb8fe5b944516';gistLink.target='_blank';gistLink.rel='noopener noreferrer';
    const expandAllBtn=el('button','outline-button','Expand all');expandAllBtn.type='button';
    const collapseAllBtn=el('button','outline-button','Collapse all');collapseAllBtn.type='button';
    actions.append(gistLink,expandAllBtn,collapseAllBtn);
    head.append(actions);
    main.append(head);

    const pairs=[
      {problem:'LLMs are slow',solution:'KV Cache',detail:'Avoid recomputing previous tokens.'},
      {problem:'KV Cache consumes huge memory',solution:'PagedAttention',detail:'Manage KV memory efficiently.'},
      {problem:'GPU is underutilized',solution:'Continuous Batching',detail:'Dynamically add/remove requests.'},
      {problem:'Token generation is sequential',solution:'Speculative Decoding',detail:'Generate and verify multiple tokens together.'},
      {problem:'Attention requires large memory usage and expensive memory movement',solution:'FlashAttention',detail:'Reduce memory usage and memory movement during attention.'},
      {problem:'KV Cache is still large',solution:'MQA / GQA',detail:'Share K/V across multiple query heads.'},
      {problem:'Many optimizations need to work together',solution:'vLLM',detail:'Build an efficient inference engine.'},
      {problem:'Applications repeatedly process the same prefixes',solution:'RadixAttention / Prefix Caching',detail:'Reuse previously computed work.'},
      {problem:'Models are too large',solution:'Quantization',detail:'Reduce model memory and computation.'},
      {problem:'Large models are expensive',solution:'Distillation / SLMs / MoE',detail:'Make inference itself cheaper.'}
    ];
    const bugGroups=Array.isArray(window.RECALL_INFERENCE_BUGS)?window.RECALL_INFERENCE_BUGS:[];
    const totalBugs=bugGroups.reduce((sum,g)=>sum+g.items.length,0);
    const totalAll=pairs.length+totalBugs;

    const controls=el('div','checklist-controls');
    const filterInput=el('input','checklist-search');
    filterInput.type='search';
    filterInput.placeholder='Filter problems, bugs, or solutions (e.g. KV Cache, deadlock, #1175)...';
    filterInput.setAttribute('aria-label','Filter LLM inference problems, bugs, and solutions');
    const countEl=el('span','checklist-visible-count',`${totalAll} of ${totalAll} items`);
    controls.append(filterInput,countEl);
    main.append(controls);

    const list=el('div','checklist-sections');
    main.append(list);

    const renderPairs=()=>{
      const q=filterInput.value.toLowerCase().trim();
      const filteredPairs=q?pairs.filter(p=>`${p.problem} ${p.solution} ${p.detail}`.toLowerCase().includes(q)):pairs;
      const filteredGroups=bugGroups.map(g=>({
        group:g.group,
        items:q?g.items.filter(b=>`${g.group} ${b.title} ${b.ref} ${b.example} ${b.fix}`.toLowerCase().includes(q)):g.items
      })).filter(g=>g.items.length>0);

      const visibleCount=filteredPairs.length+filteredGroups.reduce((s,g)=>s+g.items.length,0);
      list.replaceChildren();
      countEl.textContent=`${visibleCount} of ${totalAll} items`;
      if(!visibleCount){
        list.append(el('p','empty-state','No matching problem, bug, or solution. Try another keyword.'));
        return;
      }

      if(filteredPairs.length){
        const secHead=el('h2','',`Core LLM Serving Optimizations (${filteredPairs.length})`);
        secHead.style.cssText='margin:8px 0 4px;font-size:15px;font-weight:700;color:var(--foreground);';
        list.append(secHead);
        filteredPairs.forEach((p,idx)=>{
          const row=el('details','checklist-group');
          const sum=el('summary','checklist-group-head');
          sum.innerHTML=`<span class="chevron">${icon('chevron')}</span><span class="job-site-tag">#${String(idx+1).padStart(2,'0')}</span><strong style="flex:1;">Problem: ${esc(p.problem)}</strong><span class="availability available">${esc(p.solution)}</span>`;
          const body=el('div','');
          body.style.cssText='padding:12px 16px 14px;border-top:1px solid var(--border);background:var(--background-subtle);';
          body.innerHTML=`<div style="padding:10px 12px;border-radius:8px;background:var(--success-soft);border:1px solid var(--success-border);"><strong style="color:var(--success);display:block;font-size:12.5px;text-transform:uppercase;letter-spacing:0.04em;margin-bottom:4px;">Solution: ${esc(p.solution)}</strong><span style="font-size:14px;color:var(--foreground);">${esc(p.detail)}</span></div>`;
          row.append(sum,body);
          list.append(row);
        });
      }

      for(const g of filteredGroups){
        const gHead=el('h2','',`${g.group} (${g.items.length})`);
        gHead.style.cssText='margin:18px 0 4px;font-size:15px;font-weight:700;color:var(--foreground);';
        list.append(gHead);
        for(const b of g.items){
          const row=el('details','checklist-group');
          const sum=el('summary','checklist-group-head');
          const refHtml=b.ref?`<span class="availability upcoming">${esc(b.ref)}</span>`:'';
          sum.innerHTML=`<span class="chevron">${icon('chevron')}</span><span class="job-site-tag">#${String(b.num).padStart(2,'0')}</span><strong style="flex:1;">${esc(b.title)}</strong>${refHtml}`;
          const body=el('div','');
          body.style.cssText='padding:12px 16px 14px;border-top:1px solid var(--border);background:var(--background-subtle);display:grid;gap:8px;';
          body.innerHTML=`<div style="padding:10px 12px;border-radius:8px;background:var(--warning-soft);border:1px solid var(--warning-border);"><strong style="color:var(--warning);display:block;font-size:12px;text-transform:uppercase;letter-spacing:0.04em;margin-bottom:3px;">Example</strong><span style="font-size:13.5px;color:var(--foreground);">${esc(b.example)}</span></div><div style="padding:10px 12px;border-radius:8px;background:var(--success-soft);border:1px solid var(--success-border);"><strong style="color:var(--success);display:block;font-size:12px;text-transform:uppercase;letter-spacing:0.04em;margin-bottom:3px;">Fix</strong><span style="font-size:13.5px;color:var(--foreground);">${esc(b.fix)}</span></div>`;
          row.append(sum,body);
          list.append(row);
        }
      }
    };

    expandAllBtn.onclick=()=>{list.querySelectorAll('details.checklist-group').forEach(d=>{d.open=true;});};
    collapseAllBtn.onclick=()=>{list.querySelectorAll('details.checklist-group').forEach(d=>{d.open=false;});};
    filterInput.addEventListener('input',renderPairs);
    renderPairs();
  }
  function jobsPage(){
    main.classList.add('jobs-page');
    const head=el('div','page-head');
    head.innerHTML='<div><h1>Job Websites</h1><p>Quick access to your curated AI/ML &amp; remote job boards.</p></div>';
    main.append(head);

    const form=el('form','job-add-form');
    form.innerHTML='<input type="text" name="name" placeholder="Website name (e.g. Wellfound)" required aria-label="Website name"><input type="url" name="url" placeholder="https://..." required aria-label="Website URL"><input type="text" name="tag" placeholder="Tag (e.g. Remote, AI/ML)" aria-label="Category tag"><button type="submit" class="primary-button">Add Website</button>';
    main.append(form);

    const grid=el('div','jobs-grid');
    main.append(grid);

    const saveJobs=()=>{
      try{localStorage.setItem('recall.job-websites.v1',JSON.stringify(jobSites));}catch{}
    };
    const renderJobs=()=>{
      grid.replaceChildren();
      if(!jobSites.length){
        grid.append(el('p','empty-state','No job websites saved yet. Add one above.'));
        return;
      }
      for(const site of jobSites){
        const card=el('article','job-site-card');
        let host='';
        try{host=new URL(site.url).hostname.replace(/^www\./,'');}catch{host=site.url;}
        const top=el('div','job-site-top');
        const tag=el('span','job-site-tag',site.tag||'Job Board');
        top.append(tag);
        const title=el('h3','',site.name);
        const domain=el('p','job-site-domain',host);
        const desc=el('p','job-site-desc',site.description||'Saved job website');
        const actions=el('div','job-site-actions');
        const openLink=el('a','primary-button','Open site ↗');
        openLink.href=site.url;
        openLink.target='_blank';
        openLink.rel='noopener noreferrer';
        const delBtn=el('button','outline-button job-del-btn','Remove');
        delBtn.type='button';
        delBtn.onclick=()=>{
          jobSites=jobSites.filter(s=>s.id!==site.id);
          saveJobs();
          renderJobs();
          showToast('Website removed');
        };
        actions.append(openLink,delBtn);
        card.append(top,title,domain,desc,actions);
        grid.append(card);
      }
    };
    form.onsubmit=e=>{
      e.preventDefault();
      const fd=new FormData(form);
      const name=String(fd.get('name')||'').trim();
      const rawUrl=String(fd.get('url')||'').trim();
      const tag=String(fd.get('tag')||'').trim()||'Job Board';
      if(!name||!rawUrl)return;
      jobSites.push({id:'job-'+Date.now(),name,url:rawUrl,tag,description:'Saved job board'});
      saveJobs();
      form.reset();
      renderJobs();
      showToast('Job website added');
    };
    renderJobs();
  }
  const defaultInterviewExp=[
    {id:'ie-1',name:'AI Engineer Interview Experience Playlist',url:'https://youtu.be/QqagUPASVQc',tag:'YouTube Playlist',description:'Real interview experiences and walkthroughs.'}
  ];
  let interviewExpItems=(()=>{try{const raw=JSON.parse(localStorage.getItem('recall.interview-experience.v1'));return Array.isArray(raw)&&raw.length?raw:defaultInterviewExp;}catch{return defaultInterviewExp;}})();
  function interviewExperiencePage(){
    main.classList.add('jobs-page');
    const head=el('div','page-head');
    head.innerHTML='<div><h1>Interview Experience</h1><p>Curated real interview experiences, playlists, and walkthroughs.</p></div>';
    main.append(head);

    const form=el('form','job-add-form');
    form.innerHTML='<input type="text" name="name" placeholder="Title (e.g. Google ML Interview Experience)" required aria-label="Title"><input type="url" name="url" placeholder="https://..." required aria-label="Link URL"><input type="text" name="tag" placeholder="Tag (e.g. YouTube, Blog)" aria-label="Tag"><button type="submit" class="primary-button">Add Link</button>';
    main.append(form);

    const grid=el('div','jobs-grid');
    main.append(grid);

    const saveExp=()=>{
      try{localStorage.setItem('recall.interview-experience.v1',JSON.stringify(interviewExpItems));}catch{}
    };
    const renderExp=()=>{
      grid.replaceChildren();
      if(!interviewExpItems.length){
        grid.append(el('p','empty-state','No interview experience links saved yet. Add one above.'));
        return;
      }
      for(const item of interviewExpItems){
        const card=el('article','job-site-card');
        let host='';
        try{host=new URL(item.url).hostname.replace(/^www\./,'');}catch{host=item.url;}
        const top=el('div','job-site-top');
        top.append(el('span','job-site-tag',item.tag||'Resource'));
        const title=el('h3','',item.name);
        const domain=el('p','job-site-domain',host);
        const desc=el('p','job-site-desc',item.description||'Saved interview experience');
        const actions=el('div','job-site-actions');
        const openLink=el('a','primary-button','Watch / Open ↗');
        openLink.href=item.url;
        openLink.target='_blank';
        openLink.rel='noopener noreferrer';
        const delBtn=el('button','outline-button job-del-btn','Remove');
        delBtn.type='button';
        delBtn.onclick=()=>{
          interviewExpItems=interviewExpItems.filter(s=>s.id!==item.id);
          saveExp();
          renderExp();
          showToast('Item removed');
        };
        actions.append(openLink,delBtn);
        card.append(top,title,domain,desc,actions);
        grid.append(card);
      }
    };
    form.onsubmit=e=>{
      e.preventDefault();
      const fd=new FormData(form);
      const name=String(fd.get('name')||'').trim();
      const rawUrl=String(fd.get('url')||'').trim();
      const tag=String(fd.get('tag')||'').trim()||'Resource';
      if(!name||!rawUrl)return;
      interviewExpItems.push({id:'ie-'+Date.now(),name,url:rawUrl,tag,description:'Saved interview experience'});
      saveExp();
      form.reset();
      renderExp();
      showToast('Interview experience added');
    };
    renderExp();
  }
  function digitalAvatarPage(){
    const pdfUrl=new URL('Nobody%20Documentation.pdf',root).href;
    const origUrl='https://lab.edizegemercan.com/posts/how-nobody-was-made/';
    const head=el('div','section-head');
    const titleWrap=el('div');
    titleWrap.append(el('p','eyebrow','Personal Space'),el('h1','','Digital Avatar'),el('p','lead','Nobody Documentation — architecture, process, and technical breakdown.'));
    const actions=el('div','');
    actions.style.cssText='display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px;';
    const openPdf=el('a','primary-button','Open PDF ↗');
    openPdf.href=pdfUrl;openPdf.target='_blank';openPdf.rel='noopener noreferrer';
    const dlPdf=el('a','outline-button','Download PDF');
    dlPdf.href=pdfUrl;dlPdf.setAttribute('download','Nobody Documentation.pdf');
    const origLink=el('a','outline-button','Original Documentation ↗');
    origLink.href=origUrl;origLink.target='_blank';origLink.rel='noopener noreferrer';
    actions.append(openPdf,dlPdf,origLink);
    titleWrap.append(actions);
    head.append(titleWrap);
    const frameWrap=el('section','');
    frameWrap.style.cssText='margin-top:16px;max-width:780px;border:1px solid var(--border,#e2e8f0);border-radius:12px;overflow:hidden;background:#ffffff;';
    const iframe=el('iframe');
    iframe.src=pdfUrl;
    iframe.title='Nobody Documentation PDF';
    iframe.style.cssText='width:100%;height:520px;min-height:400px;border:none;display:block;';
    frameWrap.append(iframe);
    const note=el('p','');
    note.style.cssText='margin-top:10px;font-size:13px;opacity:0.8;';
    note.innerHTML=`Source: <a href="${esc(origUrl)}" target="_blank" rel="noopener noreferrer">${esc(origUrl)}</a>`;
    main.append(head,frameWrap,note);
  }
  function render(){const params=new URL(location.href).searchParams;let view=params.get('page');if(!view)view=document.body.dataset.page||(document.body.dataset.phase?'roadmap':'overview');if(view!=='phase'&&!navItems.some(([k])=>k===view))view='overview';updateNav(view==='phase'?'roadmap':view);const sectionTitle=view==='phase'?'Roadmap Phase':navItems.find(([k])=>k===view)[1];topbarSection.innerHTML=`<span>Recall</span><small>/</small><span>${esc(sectionTitle)}</span>`;main.replaceChildren();main.classList.remove('resources-table-page','checklist-page','jobs-page','is-entering');void main.offsetWidth;main.classList.add('is-entering');document.title=sectionTitle+' | Recall';
    if(view==='phase')phasePage(params);else if(view==='overview')overview();else if(view==='roadmap'){if(!params.has('phase')&&document.body.dataset.phase)params.set('phase',document.body.dataset.phase);roadmap(params);}else if(view==='projects')projectPage(params);else if(view==='inference')inferencePage();else if(view==='inference-map')inferenceMapPage();else if(view==='checklist')checklistPage();else if(view==='jobs')jobsPage();else if(view==='interview-experience')interviewExperiencePage();else if(view==='digital-avatar')digitalAvatarPage();else if(view==='resources'&&!params.has('new')&&!params.has('edit'))resourcesPage(params);else if(view==='ux'&&!params.has('new')&&!params.has('edit'))uxPage();else if(notebookTypes[view])notebookPage(view,params);else collection(view);
  }
  document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const dest=new URL(a.href);if(dest.origin===home.origin&&dest.pathname===home.pathname&&dest.searchParams.has('page')&&(location.protocol!=='file:'||location.pathname===dest.pathname)){e.preventDefault();history.pushState({},'',dest);closeDrawer();results.hidden=true;render();if(!dest.searchParams.has('topic')&&!dest.searchParams.has('project'))window.scrollTo(0,0);main.focus({preventScroll:true});}});
  window.addEventListener('popstate',render);
  window.addEventListener('storage',e=>{if(e.key===notebookKey){notebookEntries=load(notebookKey,{});if(!Object.keys(notebookTypes).includes(new URL(location.href).searchParams.get('page')))render();return;}if(e.key===null||['recall.reviewed.v1','recall.bookmarks.v1','recall.projects.v1','recall.checklist.v1'].includes(e.key)){reviewed=loadProgress('recall.reviewed.v1');bookmarks=loadProgress('recall.bookmarks.v1');projects=load('recall.projects.v1',{});checklistDone=load('recall.checklist.v1',{});if(e.key===null){notebookEntries=load(notebookKey,{});notebookDrafts=load(draftKey,{});}syncBadges(false);render();}});
  render();
})();
