import {useState,useRef} from 'react'
import {ArrowRight,ArrowDown,Menu,X,Rocket,Salad,CodeXml} from 'lucide-react'

const year=new Date().getFullYear()
const github='https://github.com/elizabethmacharia366-art'
const projects=[
 ['Civic Watch','Report local issues and track responses from authorities.','civic-watch-pearl','CIVIC-WATCH'],
 ['MediTrack','A hospital management demo for patients and staff.','meditrack-blush','meditrack'],
 ['NutriPath','Track nutrition, plan meals and review weekly trends.','nutri-path-seven','NutriPath']
]
const skills=['React','Node.js','JavaScript','PostgreSQL','MySQL','Git','Tailwind CSS','Prisma']
const details={
 About:'I’m Wairimu, a Computer Science graduate. I build web applications with React and Node.js, from civic reporting tools to nutrition trackers.',
 Experience:'My experience includes a professional attachment at YohPal.',
 Education:'I hold a degree in Computer Science and a Diploma in ICT.',
 Contact:'Visit my GitHub profile for my public contact information and repositories.'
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
 <a className="brand" href="#Home" aria-label="Wairimu home" onClick={()=>go('Home')}/>
 <nav className={open?'open':''}>{['Home','About','Skills','Projects','Experience','Education','Contact'].map(n=><button key={n} aria-current={active===n?'location':undefined} onClick={()=>go(n)}>{n}</button>)}</nav>
 <button className="pill" onClick={contact}>Let’s Talk <ArrowRight/></button>
 <button className="mobile" aria-expanded={open} aria-label="Toggle navigation" onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button>
 </header>
 <main>
 <section className="hero">
 <div className="art" aria-hidden="true"/>
 <div className="intro"><span className="pill"><CodeXml/>Software Developer</span>
 <h1>Hi, I’m <em>Wairimu</em><small>Software Developer</small></h1>
 <p>I build web applications that help people report local issues, manage care and plan healthier meals.</p>
 <div className="actions"><button className="pill fill" onClick={()=>go('Projects')}>Explore My Work <ArrowDown/></button><button className="pill" onClick={contact}>Contact Me <ArrowRight/></button></div>
 <a className="profile" href={github}>GitHub ↗</a></div>
 </section>
 <div className="grid">
 <section className="about"><b>About Me</b><h2>Turning Ideas<br/>Into Reality</h2><p>I’m a Computer Science graduate who enjoys making everyday tasks easier with software.</p><button className="pill" onClick={()=>go('About')}>Learn More <ArrowRight/></button></section>
 <section id="Skills"><b>My Skills</b><h2>Technologies I Work With</h2><div className="skills">{skills.map((s,i)=><div key={s}>{i===2?<strong>JS</strong>:<i style={{'--x':[632,722,822,925,622,720,822,925][i],'--y':i<4?626:716}}/>}{s}</div>)}</div></section>
 <section id="Projects"><b>My Projects</b><h2>Selected Projects</h2><div className="cards">{projects.map(([name,desc,site,repo],i)=><article key={name}><div className={'photo p'+i}>{i===2&&<Salad/>}</div><h3>{name}</h3><p>{desc}</p><div><a href={'https://'+site+'.vercel.app/'}>View Project ↗</a> <a href={github+'/'+repo}>Code</a></div></article>)}</div></section>
 </div></main>
 <footer><span>© {year} Wairimu</span><div className="banner"><Rocket/><div>Let’s Build Something Together<small>Have a project or opportunity in mind?</small></div><button className="pill fill" onClick={contact}>Get In Touch <ArrowRight/></button></div><a href={github}>GitHub ↗</a></footer>
 <dialog ref={dialog} aria-labelledby="title" onClose={()=>select('Home')}><button aria-label="Close" onClick={()=>dialog.current.close()}><X/></button><h2 id="title">{panel}</h2><p>{details[panel]}</p>{panel==='Contact'&&<a href={github}>Open GitHub profile ↗</a>}</dialog>
 </div>
}
export default App
