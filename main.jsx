import {startMotion} from './motion'
import {QRCodeSVG} from 'qrcode.react'
import {FiPhone,FiCopy,FiLinkedin,FiInstagram,FiGithub,FiSun,FiMoon,FiMenu,FiX,FiLayers,FiDatabase,FiCode,FiTool,FiMapPin} from 'react-icons/fi'
import React,{useState,useRef,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import '@fontsource-variable/manrope'
import './style.css'
import {SiGmail,SiWhatsapp,SiGit,SiGithub,SiHtml5,SiCss,SiReact,SiNodedotjs,SiExpress,SiMongodb,SiJavascript,SiTailwindcss} from 'react-icons/si'
const phone = '+917318027355'
const dial = 'tel:' + phone
function PhoneActions(){
 const [help,show]=useState(false)
 const [message,report]=useState('')
 async function copy(){
   try {await navigator.clipboard.writeText(phone); report('Number copied')}
   catch {show(true); report('Select the number below to copy it manually.')}
 }
 return <>
 <div className="phoneActions">
   <a href={dial} onClick={()=>show(true)}><FiPhone/> Direct Call</a>
   <button onClick={copy}><FiCopy/> Copy number</button>
 </div>
 {message && <small role="status" className="copyStatus">{message}</small>}
 <details open={help} onToggle={e=>show(e.currentTarget.open)}>
   <summary>Call from your phone using QR</summary>
   <p>If the dialer didn’t open, scan this code with your phone camera or dial the number below.</p>
   <QRCodeSVG value={dial} size={156} marginSize={4} title="Dial Mukesh Gupta"/>
   <div className="selectPhone">{phone}</div>
 </details>
 </>
}
const whatsapp="https://wa.me/917318027355"
const instagram = 'https://www.instagram.com/sharif_banda_98?dmpr=MTZoZnFjMmtzNmMwNQ=='
const channels = [
 ['LinkedIn', FiLinkedin, 'https://www.linkedin.com/in/mukesh-gupta-3b7290372'],
 ['Instagram', FiInstagram, instagram],
 ['GitHub', FiGithub, 'https://github.com/Mukesh19370'],
 ['Gmail', SiGmail, 'https://mail.google.com/mail/?view=cm&fs=1&to=mukeshgupta19370%40gmail.com']
]
function Social({compact=false}){
 return <div className={compact?'social compact':'social'}>{channels.map(([name,Icon,url])=>{
 const title=name
 return <a key={name} aria-label={title} title={title} href={url} target="_blank" rel="noopener noreferrer"><Icon/>{!compact&&<div>{name}</div>}</a>
 })}</div>
}
const schools = [
 ['12th','Intermediate','Shri Singheshwari Inter College, Terari Bazar, Siddharthnagar, Uttar Pradesh'],
 ['10th','High School','Bal Shiksha S U M V, Parsa Chauraha, Siddharthnagar, Uttar Pradesh']
]
const college="Babu Sundar Singh Institute of Management, Uttar Pradesh"
const skills=[
 ['Git',SiGit,'#ff977e'],['HTML5',SiHtml5,'#ffbb86'],['GitHub',SiGithub,'#ebeaff'],['CSS',SiCss,'#baa2ff'],
 ['React',SiReact,'#70eaff'],['Node.js',SiNodedotjs,'#aaf6a1'],
 ['JavaScript',SiJavascript,'#ffdb69'],['MongoDB',SiMongodb,'#75efc1'],
 ['Express',SiExpress,'#ffaada'],['Tailwind CSS',SiTailwindcss,'#95cfff']
]
function Orbit(){
 return <div className="orbit" aria-label="Technical skills">
 <div className="portrait"><img src="/mukesh-blazer.webp" alt="Mukesh Gupta in a white blazer" fetchPriority="high"/></div>
  {[0,1].map(r=><div key={r} className={'wheel ring'+r}>{skills.filter((_,idx)=>idx%2===r).map(([name,Icon,color],i)=>
 <div key={name} className="spoke" style={{'--angle':(i*72+r*36)+'deg','--color':color}}>
 <div className="pin"><div className="token"><Icon aria-label={name}/><span>{name}</span></div></div></div>)}</div>)}
 </div>
}
const work=[
['CareerHub','React · Bootstrap','A job portal for exploring roles and managing applications.','I built reusable dashboard views, search and forms for managing records. The main challenge was keeping navigation and saved changes consistent across views.'],
['Student Management','MongoDB · Express · React · Node.js','One place for student records, courses and fees.','A React form connects to an Express API. Users can add, edit and delete student records, update fee details and change enrollment status. MongoDB stores the records.'],
['Crop Disease Detection','Python · Flask · Deep Learning','A leaf image classifier with a simple upload flow.','The Flask interface passes uploaded leaf images to a classification model trained on PlantVillage data. The result shows the predicted class for supported crops.'],
['Pokémon Explorer','React · REST API','A searchable collection powered by PokéAPI.','I mapped nested API data into responsive cards with names, types and stats. Search filters the collection as you type.']]
function Art({i}){
return <div className={'art a'+i} aria-hidden="true">{i===0?<div className="screen">CareerHub <small>Jobs　　 Companies　　 Saved</small><strong>Find your<br/>next job<span>✦</span></strong><div>⌕　 Job title or keyword　　 →</div></div>:i===1?<div className="screen">Students　 <small>＋ Add student</small>{['Ananya Sharma','Rohan Singh','Priya Verma'].map(n=><div key={n}>●　{n} <small>Active</small></div>)}</div>:i===2?<div className="leaf"/>:<div className="ball"/>}</div>}
const resumeUrl = '/Mukesh_Gupta_Resume.pdf'
import preview from './cv.png?inline'
function App(){
const cv = useRef(null)
const [zoom, setZoom] = useState(false)
function viewResume(){
 setZoom(false)
 cv.current.showModal()
 cv.current.querySelector('.cvPage').scrollTop=0
 cv.current.querySelector('.cvPage').scrollLeft=0
}
const [item,set]=useState(0),[light,toggle]=useState(()=>localStorage.getItem('theme')==='light'),[menu,open]=useState(false)
useEffect(()=>{document.documentElement.classList.toggle('light',light);localStorage.setItem('theme',light?'light':'dark')},[light])
const dialog=useRef(),hero=useRef()
useEffect(startMotion,[])
function show(i){set(i);dialog.current.showModal()}
return <main id="top">
<div aria-hidden="true" className="ambient"/>
<div aria-hidden="true" className="reading"/>
<a hidden className="toTop" href="#top" aria-label="Back to top" title="Back to top" onClick={()=>open(false)}>↑</a>
<header><a className="logo" href="#top" onClick={()=>open(false)}><img src="/mg-crest.svg" width="48" height="48" alt="Mukesh Gupta — Home"/></a>
<nav className={menu?'open':''}>{['About','Skills','Work','Experience','Education','Contact'].map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>open(false)}>{n}</a>)}</nav>
<div className="controls"><button title={light?'Dark mode':'Light mode'} aria-label={light?'Dark mode':'Light mode'} onClick={()=>toggle(!light)}>{light?<FiMoon/>:<FiSun/>}</button><button className="menu" aria-label="Menu" aria-expanded={menu} onClick={()=>open(!menu)}>{menu?<FiX/>:<FiMenu/>}</button></div></header>
<div className="hero" onPointerMove={e=>{if(e.pointerType==='mouse')hero.current.style.transform='translate('+(e.clientX/innerWidth-.5)*36+'px,'+(e.clientY/innerHeight-.5)*26+'px)'}}>
<div className="copy"><label><i/> Open to opportunities</label><h1>Mukesh <br/>Gupta<span>.</span></h1><h3>MERN Stack Developer</h3><p className="intro">I build responsive interfaces and the APIs behind them, from job portals to student dashboards.</p><div className="actions"><a className="cta" href="#work">View projects　↘</a><button className="resumeLink" onClick={viewResume} aria-haspopup="dialog">Résumé</button></div></div>
<div className="visual" ref={hero}><Orbit/></div></div>

<section id="about"><label>01　/　ABOUT ME</label><h2>Behind the code<span>.</span></h2>
<div className="grid"><div><h3>Hi, I’m Mukesh.</h3><p>My first web projects started with HTML, CSS and JavaScript. Today I work across the MERN stack, connecting React interfaces to Express APIs and MongoDB.</p><p>I also explore machine learning. My crop disease project brings a leaf classifier into a web app that anyone can try with a photo.</p><b><FiMapPin/> Uttar Pradesh, India</b></div>
<div className="panel"><label>WHAT I BUILD</label>{['Responsive React websites','Full-stack dashboards','REST APIs & database integrations'].map((x,i)=><div className="row" key={x}><span>0{i+1}　</span>{x}</div>)}</div></div></section>
<section id="skills"><label>02　/　SKILLS</label><h2>My toolkit<span>.</span></h2>
<div className="tools">{[[FiLayers,'Frontend','React,JavaScript,HTML,CSS,Tailwind CSS,Bootstrap'],[FiCode,'Backend','Node.js,Express,RESTful APIs'],[FiDatabase,'Databases','MongoDB'],[FiTool,'Workflow','Git,GitHub,Postman,VS Code,Netlify']].map(([Icon,title,list])=><article key={title} className="panel"><Icon/><h3>{title}</h3>{list.split(',').map(t=><b className="chip" key={t}>{skills.filter(([n])=>n===t||(t==='HTML'&&n==='HTML5')).map(([n,I])=><I key={n}/>)}{t}</b>)}</article>)}</div></section>
<section id="work"><label>03　/　PORTFOLIO</label><h2>Selected work<span>.</span></h2><div className="grid">{work.map(([name,tech,desc],i)=><article key={name}><Art i={i}/><div className="body"><button onClick={()=>show(i)}>{name} <em>↗</em></button><p>{desc}</p><label>{tech}</label>{i===3&&<a className="demoLink" href="https://pokemone-website.netlify.app/" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>}</div></article>)}</div></section>

<section id="experience"><label>04　/　EXPERIENCE</label><h2>Internship & training<span>.</span></h2>
<div className="timeline"><div><label>SKILLMANTHAN TECHNOLOGIES</label><h3>Web Development Intern</h3><p>Building web interfaces with React and JavaScript, with a focus on reusable components and responsive layouts.</p></div><div><label>DIGICODERS TECHNOLOGIES　 ·　45 DAYS</label><h3>Web Development Trainee</h3><p>Practiced HTML, CSS and JavaScript and combined them in a mini project.</p></div></div></section>
<section id="education"><label>05　/　EDUCATION</label><h2>Education<span>.</span></h2><div className="degrees"><div className="panel"><label><i/> CURRENTLY PURSUING</label><h3>B.Tech in Computer Science & Engineering</h3><p>{college}</p></div><div className="panel"><label>2026　/　DIPLOMA</label><h3>Information Technology</h3><p>Government Polytechnic Aurai, Bhadohi, Uttar Pradesh</p></div>
{schools.map(([grade,title,school])=><div className="panel" key={grade}><label>CLASS {grade}</label><h3>{title}</h3><p>{school}</p></div>)}
</div><div className="resumeActions"><button className="cta" onClick={viewResume} aria-haspopup="dialog">View résumé</button><a className="resumeLink" href={resumeUrl} download="Mukesh_Gupta_Resume.pdf">Download PDF ↓</a></div></section>
<section id="contact"><div><label>06　/　CONTACT</label><h2>Let’s work<br/>together<span>.</span></h2><p>Have a project idea or a developer role in mind? Reach me by Gmail or WhatsApp.</p><Social/></div>
<div className="reach"><label><i/> OPEN TO OPPORTUNITIES</label><a className="number" href={whatsapp} target="_blank" rel="noopener noreferrer">+91 73180 27355</a>
<a className="chat" href={whatsapp+'?text='+encodeURIComponent("Hi Mukesh, I saw your portfolio and would like to connect.")} target="_blank" rel="noopener noreferrer"><SiWhatsapp/> Chat on WhatsApp <strong>↗</strong></a><PhoneActions/></div></section>
<footer>© Mukesh Gupta <Social compact/> <a href="/Mukesh-React.zip" download>React source ↓</a></footer>
<dialog ref={dialog} onClick={e=>{if(e.target===dialog.current)e.target.close()}}><div className="body"><button className="close" aria-label="Close" onClick={()=>dialog.current.close()}>×</button>
<label>{work[item][1]}</label><h3>{work[item][0]}</h3><p>{work[item][3]}</p>{item===3&&<a className="cta" target="_blank" rel="noreferrer" href="https://pokemone-website.netlify.app/">Live Demo ↗</a>}</div></dialog>
<dialog className="cvDialog" ref={cv} aria-label="Résumé preview" onClick={e=>{if(e.target===cv.current)cv.current.close()}}>
<div className="cvBar"><strong>Résumé</strong><button onClick={()=>setZoom(z=>!z)}>{zoom?'Fit width':'Zoom +'}</button><a download="Mukesh_Gupta_Resume.pdf" href={resumeUrl}>Download PDF ↓</a><button aria-label="Close résumé" onClick={()=>cv.current.close()}>×</button></div>
<div className="cvPage" tabIndex={0}><img src={preview} alt="Mukesh Gupta’s résumé, page 1 of 1" style={{width:zoom?'190%':'100%'}}/></div>
</dialog></main>}
createRoot(document.querySelector('#root')).render(<App/>)