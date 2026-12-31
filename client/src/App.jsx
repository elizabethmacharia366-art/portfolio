import {useState,useRef} from 'react'
import {ArrowRight,ArrowDown,Menu,X,Rocket,CodeXml,Mail,Phone,MapPin} from 'lucide-react'

const year=new Date().getFullYear()
const github='https://github.com/ElizabethMacharia366'
const projects=[
 ['Civic Watch','A civic reporting and information-sharing application for communities.', 'Civic-Watch'],
 ['MediTrack','A patient information and appointment management application.', 'MediTrack']
]
const skills=['React','Next.js','Node.js','JavaScript','TypeScript','PostgreSQL','MySQL','MongoDB','Express','Prisma','Git','Linux']
const details={
 About:'Elizabeth is a Computer Science graduate and Senior Developer at YohPal International Limited. She builds full-stack applications and works across API integrations, database management, Linux hosting and technical troubleshooting.',
 Contact:'Email elizabethmacharia366@gmail.com or call +254 113 034 117.'
}
function App(){
 const [active,select]=useState('Home')
 const [open,toggle]=useState(false)
 const [panel,setPanel]=useState('')
 const dialog=useRef(null)
 function go(name){
  toggle(false)
  select(name)
  if(details[name]){
   setPanel(name)
   dialog.current.showModal()
  }else document.getElementById(name).scrollIntoView({block:'nearest'})
 }
 const contact=()=>go('Contact')
 return <div id="Home">
 <header>
 <a className="brand" href="#Home" aria-label="Elizabeth Macharia home" onClick={()=>go('Home')}/>
 <nav className={open?'open':''}>{['Home','About','Skills','Projects','Experience','Education','Contact'].map(n=><button key={n} aria-current={active===n?'location':undefined} onClick={()=>go(n)}>{n}</button>)}</nav>
 <button className="pill" onClick={contact}>Let’s Talk <ArrowRight/></button>
 <button className="mobile" aria-expanded={open} aria-label="Toggle navigation" onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button>
 </header>
 <main>
 <section className="hero">
 <div className="art" aria-hidden="true"/>
 <div className="intro"><span className="pill"><CodeXml/>Software Developer</span>
 <h1>Hi, I’m <em>Elizabeth</em><small>Senior Full-Stack Developer</small></h1>
 <p>I build reliable, secure and user-friendly web applications across frontend, backend and database systems.</p>
 <div className="actions"><button className="pill fill" onClick={()=>go('Projects')}>Explore My Work <ArrowDown/></button><button className="pill" onClick={contact}>Contact Me <ArrowRight/></button></div>
 <a className="profile" href={github}>GitHub ↗</a></div>
 </section>
 <div className="grid">
 <section className="about"><b>About Me</b><h2>Turning Ideas<br/>Into Reliable Systems</h2><p>Computer Science graduate and Senior Developer focused on full-stack development, databases, Linux hosting and technical support.</p><button className="pill" onClick={()=>go('About')}>Learn More <ArrowRight/></button></section>
 <section id="Skills"><b>My Skills</b><h2>Technologies I Work With</h2><div className="skills">{skills.map((s,i)=><div key={s}>{i===4?<strong>TS</strong>:<i style={{'--x':[632,722,822,925,622,720,822,925][i%8],'--y':i<8?626:716}}/>}{s}</div>)}</div></section>
 <section id="Projects"><b>My Projects</b><h2>Selected Projects</h2><div className="cards">{projects.map(([name,desc,repo],i)=><article key={name}><div className={'photo p'+i}/><h3>{name}</h3><p>{desc}</p><div><a href={github+'/'+repo}>View Repository ↗</a></div></article>)}</div></section>
 <section id="Experience"><b>Professional Experience</b><h2>Senior Developer</h2><h3>YohPal International Limited</h3><p className="role">September 2026 – Present</p><ul><li>Frontend and backend development, API integrations and database tasks</li><li>Testing and troubleshooting for YohPal Wallet, Creator Studio and Ads</li><li>PostgreSQL support, debugging, QA and technical documentation</li><li>Git and GitHub source-code collaboration</li></ul></section>
 <section id="Education"><b>Education</b><h2>Academic Background</h2><h3>Bachelor of Science in Computer Science</h3><p>Completed October 2026</p><h3>Diploma in ICT</h3><p>Information Communication Technology</p></section>
 </div></main>
 <footer><span>© {year} Elizabeth Macharia</span><div className="banner"><Rocket/><div>Let’s Build Something Together<small>Have a project or opportunity in mind?</small></div><button className="pill fill" onClick={contact}>Get In Touch <ArrowRight/></button></div><a href={github}>GitHub ↗</a></footer>
 <dialog ref={dialog} aria-labelledby="title" onClose={()=>select('Home')}><button aria-label="Close" onClick={()=>dialog.current.close()}><X/></button><h2 id="title">{panel}</h2><p>{details[panel]}</p>{panel==='Contact'&&<div className="contact-links"><a href="mailto:elizabethmacharia366@gmail.com"><Mail/>Email</a><a href="tel:+254113034117"><Phone/>+254 113 034 117</a><span><MapPin/>Kenya</span><a href={github}>GitHub ↗</a></div>}</dialog>
 </div>
}
export default App
