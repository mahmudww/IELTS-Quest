import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Home, Map, Headphones, BookOpen, PenLine, Mic2, Library, Trophy,
  ChartNoAxesColumnIncreasing, Flame, Star, Zap, Check, LockKeyhole,
  ChevronRight, Menu, X, Volume2, RotateCcw, Target, Clock3, Sparkles,
  ArrowLeft, CircleHelp, Play, Award, CalendarDays, BookMarked
} from "lucide-react";
import "./styles.css";

const SKILLS = [
  { id:"listening", name:"Listening", icon:Headphones, color:"mint", tagline:"Train your ears", description:"Catch the details, understand the context, and follow the conversation.", band:"5.0–7.0" },
  { id:"reading", name:"Reading", icon:BookOpen, color:"peach", tagline:"Explore every text", description:"Build speed, spot paraphrases, and understand what the writer means.", band:"5.0–7.0" },
  { id:"writing", name:"Writing", icon:PenLine, color:"lavender", tagline:"Make your ideas clear", description:"Plan letters and essays with structure, purpose, and strong language.", band:"5.0–7.0" },
  { id:"speaking", name:"Speaking", icon:Mic2, color:"yellow", tagline:"Speak with confidence", description:"Practise natural answers, longer turns, and thoughtful discussion.", band:"5.0–7.0" },
];

const LESSONS = {
  listening: [
    {title:"Listen for names and numbers",level:"Foundation",duration:"8 min",xp:20,tip:"Names, dates, phone numbers and prices are easy to miss. Read the question first and predict the kind of answer you need."},
    {title:"Spotting paraphrases",level:"Developing",duration:"10 min",xp:25,tip:"The speaker may not use the exact words in the question. Listen for meaning, synonyms and rephrased ideas."},
    {title:"Following a conversation",level:"Competent",duration:"12 min",xp:30,tip:"Notice signposting language such as 'first', 'however', 'the main reason' and 'finally'."},
    {title:"Maps and directions",level:"Confident",duration:"12 min",xp:30,tip:"Track the starting point and listen for spatial language: opposite, beyond, next to, at the end of."},
  ],
  reading: [
    {title:"Skimming for the main idea",level:"Foundation",duration:"8 min",xp:20,tip:"Read the title, headings and first sentences to understand the overall topic before reading closely."},
    {title:"Scanning for details",level:"Developing",duration:"10 min",xp:25,tip:"Search for names, dates, numbers and distinctive words. You do not need to read every sentence at the same speed."},
    {title:"True, False, Not Given",level:"Competent",duration:"12 min",xp:30,tip:"False means the text contradicts the statement. Not Given means the text does not provide enough information to decide."},
    {title:"Matching information",level:"Confident",duration:"12 min",xp:30,tip:"Look for the same idea expressed in different words. A matching paragraph may not repeat the question vocabulary."},
  ],
  writing: [
    {title:"Understanding letter purpose",level:"Foundation",duration:"10 min",xp:20,tip:"Identify who you are writing to and why. Your purpose determines whether the tone should be formal, semi-formal or informal."},
    {title:"Planning a clear letter",level:"Developing",duration:"12 min",xp:25,tip:"Cover every bullet point in the task. Give each point enough detail and use a suitable opening and closing."},
    {title:"Building an essay paragraph",level:"Competent",duration:"15 min",xp:30,tip:"A useful paragraph has one clear main idea, an explanation, and a relevant example or consequence."},
    {title:"Developing your argument",level:"Confident",duration:"15 min",xp:30,tip:"Make your position clear and maintain it throughout. Develop ideas rather than listing several unsupported points."},
  ],
  speaking: [
    {title:"Part 1: Everyday topics",level:"Foundation",duration:"8 min",xp:20,tip:"Answer directly, then add a reason or a small detail. Avoid memorised speeches; aim for natural conversation."},
    {title:"Part 2: The long turn",level:"Developing",duration:"10 min",xp:25,tip:"Use the one-minute preparation time to note keywords. Organise your talk around the prompts, not a memorised script."},
    {title:"Part 3: Extending ideas",level:"Competent",duration:"12 min",xp:30,tip:"Explore reasons, examples, comparisons and possible consequences. Show that you can discuss ideas beyond personal experience."},
    {title:"Fluency and coherence",level:"Confident",duration:"12 min",xp:30,tip:"Group ideas logically and use linking expressions naturally. A short pause to think is better than rushing or repeating yourself."},
  ],
};

const READING_QUIZ = [
  {q:"A community centre notice says: “The photography workshop has been moved from Room 2 to Room 5.” Which statement is correct?",options:["The workshop has been cancelled.","The workshop will take place in a different room.","The workshop starts later than planned."],answer:1,why:"“Moved from Room 2 to Room 5” tells us the location has changed. It does not say the workshop is cancelled or delayed."},
  {q:"A library notice says: “Members may borrow up to six items for three weeks.” How many items can a member borrow at most?",options:["Three","Six","Twenty-one"],answer:1,why:"The maximum is six items. Three refers to the number of weeks, not the number of items."},
];
const LISTENING_QUIZ = [
  {q:"In a booking conversation, you hear: “That’s Thursday the fifteenth, not Tuesday the thirteenth.” Which date is confirmed?",options:["Tuesday the 13th","Thursday the 15th","Thursday the 13th"],answer:1,why:"The speaker corrects the earlier date. Listen for correction signals such as “not…”, “sorry”, and “I mean…”."},
  {q:"You hear: “The fee is fifteen pounds, including materials.” What is included in the fee?",options:["Transport","Lunch","Materials"],answer:2,why:"The speaker explicitly says the fee includes materials."},
];

const VOCAB = [
  ["accommodation","a place where someone lives or stays","We found affordable accommodation near the station."],
  ["enquiry","a question asking for information","I am writing to make an enquiry about the course."],
  ["convenient","easy or suitable for a particular purpose","The evening class is more convenient for me."],
  ["requirement","something that is needed or demanded","Previous experience is not a requirement for this role."],
  ["approximately","close to a particular number or amount","The journey takes approximately forty minutes."],
  ["facilities","equipment or services provided for a particular purpose","The sports centre has excellent facilities."],
  ["reliable","able to be trusted or depended on","Public transport is generally reliable in this area."],
  ["postpone","to arrange for something to happen at a later time","They had to postpone the meeting until Friday."],
];

const BAND_STEPS = [
  {band:"5.0",label:"The Starter",xp:0,desc:"Build your foundations"},
  {band:"5.5",label:"The Builder",xp:250,desc:"Grow your consistency"},
  {band:"6.0",label:"The Explorer",xp:650,desc:"Strengthen your accuracy"},
  {band:"6.5",label:"The Challenger",xp:1200,desc:"Develop confident communication"},
  {band:"7.0",label:"The Achiever",xp:2000,desc:"Refine your skills"},
];

function readProgress() {
  try { return JSON.parse(localStorage.getItem("ieltsQuestProgress")) || {}; }
  catch { return {}; }
}
function App() {
  const [page,setPage] = useState("dashboard");
  const [activeSkill,setActiveSkill] = useState("reading");
  const [progress,setProgress] = useState(() => ({xp:0,streak:0,completed:[],vocabSeen:[],dailyDone:[],...readProgress()}));
  const [mobileOpen,setMobileOpen] = useState(false);
  const [toast,setToast] = useState("");
  useEffect(()=>{localStorage.setItem("ieltsQuestProgress",JSON.stringify(progress));},[progress]);
  useEffect(()=>{if(toast){const t=setTimeout(()=>setToast(""),2600);return()=>clearTimeout(t);}},[toast]);
  const complete = (key,xp=20) => {
    if(progress.completed.includes(key)){setToast("You've already completed this quest!");return;}
    setProgress(p=>({...p,xp:p.xp+xp,completed:[...p.completed,key]}));
    setToast(`Quest complete! +${xp} XP earned ✨`);
  };
  const nav = [
    {label:"Your world",items:[["dashboard","Dashboard",Home],["path","Learning path",Map]]},
    {label:"Practice zones",items:[["listening","Listening",Headphones],["reading","Reading",BookOpen],["writing","Writing",PenLine],["speaking","Speaking",Mic2]]},
    {label:"Your progress",items:[["vocabulary","Vocabulary",Library],["mock","Mock test",Target],["achievements","Achievements",Trophy],["progress","Progress report",ChartNoAxesColumnIncreasing]]}
  ];
  const go = (p) => {setPage(p);setMobileOpen(false);};
  const currentBand = [...BAND_STEPS].reverse().find(s=>progress.xp>=s.xp) || BAND_STEPS[0];
  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen?"open":""}`}>
      <div className="brand"><div className="brand-mark">✦</div><div><b>IELTS QUEST</b><small>LEARN • PLAY • GROW</small></div><button className="close-menu" onClick={()=>setMobileOpen(false)}><X size={19}/></button></div>
      <div className="profile-mini"><div className="avatar">🧑‍🚀</div><div><b>Quest explorer</b><small>{currentBand.band} · {currentBand.label}</small></div><span className="streak"><Flame size={15} fill="currentColor"/> {progress.streak}</span></div>
      {nav.map(group=><div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(([id,label,Icon])=><button key={id} className={`nav-item ${page===id?"active":""}`} onClick={()=>go(id)}><Icon size={19}/><span>{label}</span>{id==="path"&&<span className="nav-dot"/>}</button>)}</div>)}
      <div className="sidebar-bottom"><div className="side-tip"><Sparkles size={17}/><b>Little steps add up.</b><p>Consistency beats cramming. Come back for a little practice every day.</p></div><small>IELTS QUEST · GENERAL TRAINING</small></div>
    </aside>
    {mobileOpen&&<div className="scrim" onClick={()=>setMobileOpen(false)}/>}
    <main className="main-area">
      <header className="topbar"><button className="menu-toggle" onClick={()=>setMobileOpen(true)}><Menu/></button><div className="breadcrumb">Your learning space <ChevronRight size={15}/> <b>{pageLabel(page)}</b></div><div className="top-stats"><span><Flame size={17} fill="#f39b43"/> {progress.streak} day streak</span><span><Zap size={17} fill="#f3c84d"/> {progress.xp} XP</span></div></header>
      <div className="page-wrap">
        {page==="dashboard"&&<Dashboard progress={progress} band={currentBand} go={go}/>}
        {page==="path"&&<LearningPath progress={progress} go={go}/>}
        {SKILLS.some(s=>s.id===page)&&<SkillPage skill={SKILLS.find(s=>s.id===page)} progress={progress} complete={complete}/>}
        {page==="vocabulary"&&<Vocabulary progress={progress} setProgress={setProgress} toast={setToast}/>}
        {page==="mock"&&<MockTest complete={complete}/>}
        {page==="achievements"&&<Achievements progress={progress}/>}
        {page==="progress"&&<ProgressReport progress={progress} band={currentBand}/>}
      </div>
      <footer className="footer">Made for curious minds. Keep going, one quest at a time. <span>✦</span></footer>
    </main>
    {toast&&<div className="toast"><Sparkles size={17}/>{toast}</div>}
  </div>;
}
function pageLabel(p){return ({dashboard:"Dashboard",path:"Learning path",listening:"Listening",reading:"Reading",writing:"Writing",speaking:"Speaking",vocabulary:"Vocabulary",mock:"Mock test",achievements:"Achievements",progress:"Progress report"})[p]||p;}
function ProgressBar({value,max=100,color="green"}){return <div className="progress-track"><div className={`progress-fill ${color}`} style={{width:`${Math.min(100,value/max*100)}%`}}/></div>}
function Dashboard({progress,band,go}){
  const done=progress.completed.length;
  return <div className="stack">
    <section className="welcome-row"><div><div className="eyebrow">THURSDAY, YOUR NEXT CHAPTER ✨</div><h1>Ready for your next <em>quest?</em></h1><p className="muted">A little practice today brings you closer to your IELTS goal.</p></div><div className="mascot">🚀</div></section>
    <section className="hero-card"><div className="hero-copy"><div className="hero-tag">YOUR JOURNEY STARTS HERE</div><h2>Small steps.<br/>Big progress.</h2><p>Build your English skills with bite-sized lessons, fun challenges and a clear path to your target band.</p><button className="button button-light" onClick={()=>go("path")}>Explore learning path <ChevronRight size={17}/></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="planet">🌍</div><div className="float-star s1">✦</div><div className="float-star s2">✧</div><div className="float-star s3">★</div></div></section>
    <section className="stat-grid">
      <Stat icon={Zap} label="Total XP" value={progress.xp} color="gold" note="Keep earning!"/>
      <Stat icon={Flame} label="Day streak" value={progress.streak} color="orange" note="Show up today"/>
      <Stat icon={Trophy} label="Quests done" value={done} color="purple" note="Every win counts"/>
      <Stat icon={Target} label="Current goal" value={band.band} color="green" note={band.label}/>
    </section>
    <div className="section-heading"><div><div className="eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>Your practice zones</h2></div><button className="text-button" onClick={()=>go("path")}>View learning path <ChevronRight size={16}/></button></div>
    <section className="skill-grid">{SKILLS.map(s=><SkillCard key={s.id} skill={s} onClick={()=>go(s.id)} progress={progress}/>)}</section>
    <div className="two-col">
      <section className="panel daily-panel"><div className="panel-head"><div><div className="eyebrow">YOUR DAILY QUESTS</div><h3>Today's little wins</h3></div><span className="pill">+60 XP</span></div><DailyQuest progress={progress}/></section>
      <section className="panel band-panel"><div className="eyebrow">YOUR BAND JOURNEY</div><h3>On your way to Band 7.0</h3><p className="muted small">Your XP unlocks learning milestones. It is not an official IELTS score.</p><div className="band-line">{BAND_STEPS.map((b,i)=><div className={`band-step ${progress.xp>=b.xp?"unlocked":""}`} key={b.band}><div className="band-circle">{progress.xp>=b.xp?<Check size={15}/>:b.band}</div><small>{b.band}</small></div>)}</div><ProgressBar value={progress.xp} max={2000}/><div className="between small"><span>{progress.xp} XP</span><b>{Math.max(0,2000-progress.xp)} XP to Band 7 milestone</b></div></section>
    </div>
    <section className="quote-card"><span>“</span><div><b>Progress, not perfection.</b><p>Every exercise is a chance to notice something new about your English.</p></div><span className="quote-spark">✦</span></section>
  </div>;
}
function Stat({icon:Icon,label,value,color,note}){return <div className="stat-card"><div className={`stat-icon ${color}`}><Icon size={19}/></div><div><small>{label}</small><strong>{value}</strong><span>{note}</span></div></div>}
function SkillCard({skill,onClick,progress}){const Icon=skill.icon;const count=progress.completed.filter(x=>x.startsWith(skill.id)).length;return <button className={`skill-card ${skill.color}`} onClick={onClick}><div className="skill-icon"><Icon size={24}/></div><div className="skill-card-text"><b>{skill.name}</b><small>{skill.tagline}</small><div className="skill-mini-progress"><ProgressBar value={count} max={4}/><small>{count}/4 lessons</small></div></div><ChevronRight className="skill-arrow" size={20}/></button>}
function DailyQuest({progress}){const tasks=[["Complete a skill lesson","20 XP"],["Review 3 vocabulary words","15 XP"],["Try a mini challenge","25 XP"]];const [done,setDone]=[progress.dailyDone||[],()=>{}];return <div className="quest-list">{tasks.map(([name,xp],i)=><div className="quest-row" key={name}><div className={`quest-check ${done.includes(i)?"checked":""}`}>{done.includes(i)&&<Check size={14}/>}</div><div className="quest-name">{name}<small>{xp}</small></div><span className="quest-state">{done.includes(i)?"Done":"To do"}</span></div>)}</div>}
function LearningPath({progress,go}){return <div className="stack"><PageIntro eyebrow="YOUR ROADMAP" title="The learning path" text="Build your skills one step at a time. Start with the foundations, then unlock more challenging practice."/><div className="path-banner"><div><span className="hero-tag">YOUR DESTINATION</span><h2>Band 5.0 → 7.0</h2><p>Five milestones. Four skills. One learning journey.</p></div><div className="path-emoji">🗺️</div></div><div className="milestone-list">{BAND_STEPS.map((b,i)=><div className={`milestone ${progress.xp>=b.xp?"reached":""}`} key={b.band}><div className="milestone-marker">{progress.xp>=b.xp?<Check/>:i+1}</div><div className="milestone-content"><div className="between"><div><span className="eyebrow">MILESTONE {i+1}</span><h3>Band {b.band} · {b.label}</h3></div><span className="pill">{b.xp} XP</span></div><p>{b.desc}</p><div className="milestone-skills">{SKILLS.map(s=><button key={s.id} onClick={()=>go(s.id)}>{s.name} <ChevronRight size={13}/></button>)}</div></div></div>)}</div></div>}
function PageIntro({eyebrow,title,text}){return <div className="page-intro"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p className="muted">{text}</p></div>}
function SkillPage({skill,progress,complete}){const [lesson,setLesson]=useState(null);const [showQuiz,setShowQuiz]=useState(false);const [answers,setAnswers]=useState({});const [checked,setChecked]=useState(false);const [letter,setLetter]=useState("");const [speaking,setSpeaking]=useState(false);const Icon=skill.icon;const lessons=LESSONS[skill.id];const quiz=skill.id==="reading"?READING_QUIZ:LISTENING_QUIZ;const doneCount=progress.completed.filter(x=>x.startsWith(skill.id)).length;
  const openLesson=(i)=>{setLesson(i);setShowQuiz(false);setChecked(false);setAnswers({});};
  if(lesson!==null){const l=lessons[lesson];return <div className="stack"><button className="back-button" onClick={()=>setLesson(null)}><ArrowLeft size={17}/> Back to {skill.name}</button><div className="lesson-header"><div className={`skill-icon large ${skill.color}`}><Icon size={28}/></div><div><div className="eyebrow">{skill.name.toUpperCase()} · {l.level.toUpperCase()}</div><h1>{l.title}</h1><p className="muted"><Clock3 size={14}/> {l.duration} <span>·</span> <Zap size={14}/> {l.xp} XP</p></div></div>
    <div className="panel lesson-panel"><div className="eyebrow">LEARN THE STRATEGY</div><h2>Here's a helpful approach</h2><p>{l.tip}</p><div className="example-box"><Sparkles size={19}/><div><b>Quest tip</b><p>Before you answer, ask yourself: what exactly is the question testing? Focus on meaning, not just matching words.</p></div></div>
    {skill.id==="writing"&&<div className="practice-box"><div className="eyebrow">WRITING STUDIO</div><h3>Try a short writing task</h3><p>You recently attended a local event. Write to a friend describing what happened and inviting them to the next event.</p><textarea value={letter} onChange={e=>setLetter(e.target.value)} placeholder="Dear Sam,..." rows="7"/><div className="between small"><span>{letter.trim()?letter.trim().split(/\s+/).length:0} words</span><span>Suggested: 80–120 words for this practice</span></div></div>}
    {skill.id==="speaking"&&<div className="practice-box"><div className="eyebrow">SPEAKING ROOM</div><h3>Talk about your hometown</h3><p>Where is your hometown? What do you like most about living there? Has it changed much in recent years?</p><div className="speaking-prompt"><Mic2 size={25}/><div><b>Try speaking for 45–60 seconds</b><small>Record yourself using your device, or practise aloud.</small></div></div><button className="button button-outline" onClick={()=>setSpeaking(!speaking)}>{speaking?"Hide self-check":"Show speaking self-check"}</button>{speaking&&<ul className="check-list"><li>Did I answer each question?</li><li>Did I explain at least one idea?</li><li>Was my speech easy to follow?</li><li>Did I speak naturally rather than memorising?</li></ul>}</div>}
    {(skill.id==="reading"||skill.id==="listening")&&<><div className="eyebrow quiz-eyebrow">QUICK PRACTICE</div><div className="quiz-card"><div className="between"><b>{skill.id==="reading"?"Reading mini challenge":"Listening mini challenge"}</b><span className="pill">2 questions</span></div>{quiz.map((q,i)=><div className="question" key={i}><b>{i+1}. {q.q}</b><div className="options">{q.options.map((o,j)=><button key={j} disabled={checked} className={`option ${answers[i]===j?"selected":""} ${checked&&j===q.answer?"correct":checked&&answers[i]===j?"wrong":""}`} onClick={()=>setAnswers(a=>({...a,[i]:j}))}><span>{String.fromCharCode(65+j)}</span>{o}{checked&&j===q.answer&&<Check size={16}/>}</button>)}</div>{checked&&<div className="explanation">{q.why}</div>}</div>)}{!checked?<button className="button button-primary" disabled={Object.keys(answers).length!==quiz.length} onClick={()=>setChecked(true)}>Check answers</button>:<div className="result-line"><b>{quiz.filter((q,i)=>answers[i]===q.answer).length} / {quiz.length} correct</b><button className="text-button" onClick={()=>{setAnswers({});setChecked(false);}}>Try again <RotateCcw size={14}/></button></div>}</div></>}
    <button className="button button-primary full" onClick={()=>{complete(`${skill.id}-lesson-${lesson}`,l.xp);setLesson(null);}}>Mark lesson complete <Check size={17}/></button></div></div>}
  return <div className="stack"><PageIntro eyebrow={`${skill.name.toUpperCase()} PRACTICE ZONE`} title={`${skill.name}, one quest at a time.`} text={skill.description}/><div className={`skill-hero ${skill.color}`}><div className="skill-icon large"><Icon size={30}/></div><div><span className="eyebrow">YOUR PRACTICE PROGRESS</span><h2>{skill.tagline}</h2><p>{doneCount} of {lessons.length} lessons completed</p><ProgressBar value={doneCount} max={lessons.length}/></div><div className="skill-hero-emoji">{skill.id==="listening"?"🎧":skill.id==="reading"?"📚":skill.id==="writing"?"✍️":"🎤"}</div></div><div className="section-heading"><div><div className="eyebrow">YOUR LESSONS</div><h2>Choose your next quest</h2></div><span className="pill">{lessons.length} lessons</span></div><div className="lesson-list">{lessons.map((l,i)=>{const isDone=progress.completed.includes(`${skill.id}-lesson-${i}`);return <button className={`lesson-row ${isDone?"is-done":""}`} key={l.title} onClick={()=>openLesson(i)}><div className="lesson-number">{isDone?<Check size={19}/>:String(i+1).padStart(2,"0")}</div><div className="lesson-info"><b>{l.title}</b><small>{l.level} <span>·</span> {l.duration}</small></div><span className="lesson-xp"><Zap size={14}/>{l.xp} XP</span><ChevronRight size={18}/></button>})}</div><div className="note-card"><CircleHelp size={19}/><p><b>Remember:</b> These lessons are skill-building practice, not official IELTS test materials. Use them to build your strategies before trying a full mock test.</p></div></div>;
}
function Vocabulary({progress,setProgress,toast}){const [index,setIndex]=useState(0);const [flipped,setFlipped]=useState(false);const [filter,setFilter]=useState("all");const word=VOCAB[index];const seen=progress.vocabSeen||[];const mark=()=>{if(!seen.includes(index)){setProgress(p=>({...p,xp:p.xp+5,vocabSeen:[...(p.vocabSeen||[]),index]}));toast("Word reviewed! +5 XP ✨");}setFlipped(true);};return <div className="stack"><PageIntro eyebrow="YOUR WORD BANK" title="Words open worlds." text="Grow your vocabulary with useful words for everyday, workplace and community contexts."/><div className="vocab-summary"><div><span className="eyebrow">WORDS REVIEWED</span><h2>{seen.length} <small>/ {VOCAB.length}</small></h2></div><div className="vocab-icon">📖</div><div className="vocab-progress"><ProgressBar value={seen.length} max={VOCAB.length}/><small>Keep collecting words and phrases.</small></div></div><div className="flashcard-wrap"><div className="flashcard" onClick={()=>setFlipped(!flipped)} role="button" tabIndex="0" onKeyDown={e=>e.key==="Enter"&&setFlipped(!flipped)}><span className="eyebrow">{flipped?"MEANING & EXAMPLE":"WORD OF THE QUEST"}</span>{!flipped?<><h2>{word[0]}</h2><p>Tap to reveal meaning</p><div className="card-decoration">✦</div></>:<><h2 className="definition">{word[1]}</h2><p className="example">“{word[2]}”</p></>}<span className="flip-hint"><RotateCcw size={14}/> Flip card</span></div><div className="flash-actions"><button className="button button-outline" onClick={()=>{setIndex((index+VOCAB.length-1)%VOCAB.length);setFlipped(false);}}>Previous</button><button className="button button-primary" onClick={()=>flipped? (setIndex((index+1)%VOCAB.length),setFlipped(false)):mark()}>{flipped?"Next word":"Reveal & review"} <ChevronRight size={16}/></button></div><div className="vocab-dots">{VOCAB.map((_,i)=><button aria-label={`Word ${i+1}`} className={index===i?"current":seen.includes(i)?"seen":""} onClick={()=>{setIndex(i);setFlipped(false);}} key={i}/>)}</div></div><div className="note-card"><Sparkles size={18}/><p>Tip: Try writing your own sentence with each new word. Using vocabulary in context helps you remember it.</p></div></div>}
function MockTest({complete}){const [started,setStarted]=useState(false);const [section,setSection]=useState("reading");const [answers,setAnswers]=useState({});const [submitted,setSubmitted]=useState(false);const questions=section==="reading"?READING_QUIZ:LISTENING_QUIZ;return <div className="stack"><PageIntro eyebrow="TEST YOUR SKILLS" title="Ready for a challenge?" text="Try a short practice set inspired by IELTS question styles. This is a mini practice, not a full official mock examination."/><div className="mock-overview"><div className="mock-big-icon">🏁</div><div><h2>Quest checkpoint</h2><p>Choose a skill and answer a couple of questions. Review your answers and learn from each one.</p><div className="mock-meta"><span><Clock3 size={15}/> 5–8 minutes</span><span><BookMarked size={15}/> 2 questions</span><span><Zap size={15}/> +30 XP</span></div></div></div>{!started?<div className="panel"><h3>Choose your checkpoint</h3><div className="choice-grid">{["reading","listening"].map(s=><button className={`choice-card ${section===s?"chosen":""}`} onClick={()=>setSection(s)} key={s}>{s==="reading"?<BookOpen/>:<Headphones/>}<b>{s[0].toUpperCase()+s.slice(1)}</b><small>2 questions · practice</small></button>)}</div><button className="button button-primary full" onClick={()=>{setStarted(true);setAnswers({});setSubmitted(false);}}>Start checkpoint <Play size={16}/></button></div>:<div className="quiz-card"><div className="between"><b>{section.toUpperCase()} CHECKPOINT</b><span className="pill">Question set 1</span></div>{questions.map((q,i)=><div className="question" key={i}><b>{i+1}. {q.q}</b><div className="options">{q.options.map((o,j)=><button disabled={submitted} className={`option ${answers[i]===j?"selected":""} ${submitted&&j===q.answer?"correct":""}`} onClick={()=>setAnswers(a=>({...a,[i]:j}))} key={j}><span>{String.fromCharCode(65+j)}</span>{o}</button>)}</div>{submitted&&<div className="explanation">{q.why}</div>}</div>)}{!submitted?<button className="button button-primary full" disabled={Object.keys(answers).length!==2} onClick={()=>setSubmitted(true)}>Submit checkpoint</button>:<div className="panel result-panel"><h3>You scored {questions.filter((q,i)=>answers[i]===q.answer).length}/2</h3><p>Review the explanations above, then keep practising.</p><button className="button button-primary" onClick={()=>{complete(`mock-${section}`,30);setStarted(false);}}>Finish checkpoint <Check size={16}/></button></div>}</div>}</div>}
function Achievements({progress}){const badges=[["First Steps","Complete your first lesson","🌱",progress.completed.length>=1],["Getting the Hang of It","Complete 5 lessons","⭐",progress.completed.length>=5],["Word Collector","Review 5 vocabulary words","📚",(progress.vocabSeen||[]).length>=5],["XP Explorer","Earn 250 XP","⚡",progress.xp>=250],["Halfway Hero","Earn 1,000 XP","🏅",progress.xp>=1000],["Quest Champion","Earn 2,000 XP","🏆",progress.xp>=2000]];return <div className="stack"><PageIntro eyebrow="CELEBRATE YOUR WINS" title="Every effort deserves a badge." text="Achievements celebrate the habits and milestones you build along the way."/><div className="achievement-summary"><Trophy size={25}/><div><b>{badges.filter(b=>b[3]).length} / {badges.length} badges unlocked</b><small>Keep learning to collect them all.</small></div></div><div className="badge-grid">{badges.map(b=><div className={`badge-card ${b[3]?"earned":""}`} key={b[0]}><div className="badge-art">{b[3]?b[2]:<LockKeyhole size={25}/>}</div><b>{b[0]}</b><small>{b[1]}</small><span className={b[3]?"earned-label":"locked-label"}>{b[3]?"UNLOCKED":"LOCKED"}</span></div>)}</div></div>}
function ProgressReport({progress,band}){const counts=SKILLS.map(s=>({name:s.name,count:progress.completed.filter(x=>x.startsWith(s.id)).length}));return <div className="stack"><PageIntro eyebrow="LOOK HOW FAR YOU'VE COME" title="Your progress, at a glance." text="Use this page to notice your practice habits and decide what to work on next."/><div className="report-hero"><div><span className="hero-tag">CURRENT LEARNING MILESTONE</span><h2>Band {band.band}</h2><p>{band.label} · {band.desc}</p></div><div className="report-medal">🏆</div></div><div className="stat-grid"><Stat icon={Zap} label="Total XP" value={progress.xp} color="gold" note="Learning points"/><Stat icon={BookOpen} label="Lessons" value={progress.completed.length} color="purple" note="Completed quests"/><Stat icon={Library} label="Vocabulary" value={(progress.vocabSeen||[]).length} color="green" note="Words reviewed"/><Stat icon={Flame} label="Streak" value={progress.streak} color="orange" note="Consecutive days"/></div><section className="panel"><div className="eyebrow">SKILL-BY-SKILL PRACTICE</div><h3>Your learning activity</h3><div className="report-skills">{counts.map(s=><div className="report-skill" key={s.name}><div className="between"><b>{s.name}</b><small>{s.count}/4 lessons</small></div><ProgressBar value={s.count} max={4}/></div>)}</div></section><div className="note-card"><CircleHelp size={19}/><p><b>A note about band scores:</b> Your XP and completed lessons measure activity inside IELTS Quest. They do not predict or certify an official IELTS band score. A reliable estimate requires assessment against IELTS criteria and test-like tasks.</p></div><button className="button button-outline" onClick={()=>{if(confirm("Reset all IELTS Quest progress on this browser?")){localStorage.removeItem("ieltsQuestProgress");location.reload();}}}><RotateCcw size={16}/> Reset local progress</button></div>}
createRoot(document.getElementById("root")).render(<App/>);
