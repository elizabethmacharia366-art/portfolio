import { ArrowDown, Code2, Menu, X } from "lucide-react";
import { useState } from "react";

const navigation = ["About", "Skills", "Projects", "Experience", "Education", "Contact"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7FCF9] text-[#14251D]">
      <header className="sticky top-0 z-50 border-b border-[#E2EEE7] bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-2xl font-bold tracking-tight">
            W<span className="text-[#35B889]">.</span>
          </a>
          
          <div className="hidden items-center gap-7 md:flex">
            {navigation.map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-[#718078] transition hover:text-[#35B889]"
              >
                {item}
              </a>
            ))}
          </div>
          
          <a 
            href="#contact" 
            className="hidden rounded-full bg-[#071B14] px-5 py-3 text-sm font-semibold text-white hover:bg-[#35B889] md:block"
          >
            Let's Talk
          </a>
          
          <button 
            onClick={() => setMenuOpen(!menuOpen)} 
            className="md:hidden" 
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
        
        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-[#E2EEE7] bg-white px-6 py-6 md:hidden">
            {navigation.map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </header>
      
      <main>
        <section id="home" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-36">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#D9F5E8] px-4 py-2 text-sm font-semibold text-[#071B14]">
              <span className="h-2 w-2 rounded-full bg-[#35B889]" />
              Computer Science Graduate
            </span>
            
            <h1 className="mt-8 text-6xl font-bold leading-tight tracking-tight md:text-8xl">
              Hello, I'm <span className="text-[#35B889]">Wairimu.</span>
            </h1>
            
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#718078]">
              I build thoughtful digital experiences through clean code,
              creative ideas and modern web technologies.
            </p>
            
            <div className="mt-9 flex flex-wrap gap-4">
              <a 
                href="#projects" 
                className="flex items-center gap-2 rounded-full bg-[#071B14] px-7 py-4 font-semibold text-white hover:bg-[#35B889]"
              >
                Explore my work <ArrowDown size={18} />
              </a>
              <a 
                href="#contact" 
                className="rounded-full border border-[#E2EEE7] px-7 py-4 font-semibold hover:border-[#35B889]"
              >
                Get in touch
              </a>
            </div>
            
            <div className="mt-12 flex gap-5">
              <a href="#projects" aria-label="GitHub projects" className="text-[#718078] hover:text-[#35B889]">
                GitHub
              </a>
              <a href="#contact" aria-label="LinkedIn contact" className="text-[#718078] hover:text-[#35B889]">
                LinkedIn
              </a>
              <a href="#contact" aria-label="Email contact" className="text-[#718078] hover:text-[#35B889]">
                Email
              </a>
            </div>
          </div>
          
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rotate-6 rounded-[3rem] bg-[#D9F5E8]" />
            <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-[3rem] bg-[#071B14] p-9 text-white">
              <Code2 size={48} className="text-[#35B889]" />
              <div>
                <p className="text-sm text-[#D9F5E8]">DESIGN. DEVELOP. CREATE.</p>
                <p className="mt-3 text-4xl font-bold">Turning ideas into digital experiences.</p>
              </div>
              <span className="self-end text-7xl font-bold text-[#35B889]">W.</span>
            </div>
          </div>
        </section>
        
        {navigation.slice(0, 5).map((item) => (
          <section id={item.toLowerCase()} key={item} className="border-t border-[#E2EEE7] px-6 py-24">
            <div className="mx-auto max-w-7xl">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#35B889]">
                Explore
              </p>
              <h2 className="text-4xl font-bold">{item}</h2>
              <p className="mt-4 text-[#718078]">
                This section is ready for its content and next development milestone.
              </p>
            </div>
          </section>
        ))}
        
        <section id="contact" className="bg-[#071B14] px-6 py-24 text-white">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-widest text-[#35B889]">
              Get in touch
            </p>
            <h2 className="mt-4 text-5xl font-bold">Let's build something meaningful.</h2>
            <p className="mt-5 text-[#D9F5E8]">
              Have a project or opportunity in mind? Let's connect.
            </p>
          </div>
        </section>
      </main>
      
      <footer className="bg-[#071B14] px-6 pb-8 text-center text-sm text-[#D9F5E8]">
        © {new Date().getFullYear()} Wairimu. Built with purpose.
      </footer>
    </div>
  );
}

export default App;